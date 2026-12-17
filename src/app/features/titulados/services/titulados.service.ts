
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environment/environment';

import {
  Titulado,
  TituladoCrear,
  TituladoActualizar,
  TituladoActualizarParcial
} from '../models/titulados.interface';

@Injectable({
  providedIn: 'root'
})
export class TituladosService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl =
    `${environment.API}/academico/titulados/`;

  // Listar todos los titulados
  listar(): Observable<Titulado[]> {
    return this.http.get<Titulado[]>(this.apiUrl);
  }

  // Obtener un titulado por su ID
  obtenerPorId(id: number): Observable<Titulado> {
    return this.http.get<Titulado>(`${this.apiUrl}${id}/`);
  }

  // Registrar un titulado
  crear(datos: TituladoCrear): Observable<Titulado> {
    return this.http.post<Titulado>(this.apiUrl, datos);
  }

  // Actualizar completamente un titulado
  actualizar(
    id: number,
    datos: TituladoActualizar
  ): Observable<Titulado> {
    return this.http.put<Titulado>(
      `${this.apiUrl}${id}/`,
      datos
    );
  }

  // Actualizar parcialmente un titulado
  actualizarParcial(
    id: number,
    datos: TituladoActualizarParcial
  ): Observable<Titulado> {
    return this.http.patch<Titulado>(
      `${this.apiUrl}${id}/`,
      datos
    );
  }

  // Eliminar un titulado
  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}${id}/`);
  }
}
