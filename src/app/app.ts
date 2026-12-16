
import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';

import { AuthService } from './core/services/auth.service';
import { environment } from '../environment/environment';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {

  private readonly http = inject(HttpClient);
  private readonly authService = inject(AuthService);

  ngOnInit(): void {

    console.log(
      '¿Usuario autenticado?',
      this.authService.estaAutenticado()
    );

    if (!this.authService.estaAutenticado()) {
      return;
    }

    // Datos del usuario
    console.log(
      'ID USUARIO:',
      this.authService.obtenerIdUsuario()
    );

    console.log(
      'NOMBRE DE USUARIO:',
      this.authService.obtenerNombreUsuario()
    );

    console.log(
      'NOMBRE COMPLETO:',
      this.authService.obtenerNombreCompleto()
    );


    const token = this.authService.obtenerToken();

    if (token) {
      const payload = token.split('.')[1]
        .replace(/-/g, '+')
        .replace(/_/g, '/');

      const datos = JSON.parse(
        atob(payload.padEnd(Math.ceil(payload.length / 4) * 4, '='))
      );

      console.log('DATOS DEL TOKEN:', {
        iss: datos.iss,
        aud: datos.aud,
        azp: datos.azp,
        sub: datos.sub,
        exp: datos.exp
      });
    }

    // Prueba de comunicación con Django
      const tokenActualizado = this.authService.obtenerToken();

      if (tokenActualizado) {
        this.http.get(
          `${environment.API}/academico/titulados/`,
          {
            headers: {
              Authorization: `Bearer ${tokenActualizado}`
            }
          }
        ).subscribe({
          next: respuesta => {
            console.log('RESPUESTA TITULADOS:', respuesta);
          },
          error: error => {
            console.error('ERROR TITULADOS:', error.status, error.error);
          }
        });
      }
  }
}
