
import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environment/environment';
import { Persona } from '../models/personas.interface';

@Injectable({
  providedIn: 'root'
})
export class PersonasService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl =
    `${environment.API}/academico/personas/`;

  /**
   * Obtiene todas las personas registradas.
   */
  listar(): Observable<Persona[]> {
    return this.http.get<Persona[]>(this.apiUrl);
  }
}
