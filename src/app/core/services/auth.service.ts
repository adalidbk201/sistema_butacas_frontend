
import { Injectable, inject } from '@angular/core';
import Keycloak from 'keycloak-js';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly keycloak = inject(Keycloak);

  // Estado de autenticación
  estaAutenticado(): boolean {
    return this.keycloak.authenticated ?? false;
  }

  // Obtener ID numérico del usuario
  obtenerIdUsuario(): number | null {

    const sub = this.keycloak.tokenParsed?.sub;

    if (!sub) {
      return null;
    }

    const identificador = sub.split(':').at(-1);

    if (!identificador || !/^\d+$/.test(identificador)) {
      return null;
    }

    const idUsuario = Number(identificador);

    return Number.isSafeInteger(idUsuario)
      ? idUsuario
      : null;
  }

 // Obtener nombre de usuario
    obtenerNombreUsuario(): string | null {
    return this.keycloak.tokenParsed?.['preferred_username'] ?? null;
    }

    // Obtener nombre completo
    obtenerNombreCompleto(): string | null {
    return this.keycloak.tokenParsed?.['name'] ?? null;
    }

  // Obtener token de acceso
  obtenerToken(): string | undefined {
    return this.keycloak.token;
  }
}
