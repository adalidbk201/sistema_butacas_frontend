
import { inject } from '@angular/core';
import {
  HttpInterceptorFn
} from '@angular/common/http';
import { from, switchMap } from 'rxjs';
import Keycloak from 'keycloak-js';
import { environment } from '../../../environment/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const keycloak = inject(Keycloak);

  const apiUrl = environment.API.replace(/\/+$/, '');

  // Comprobar que la petición pertenece a nuestro backend
  const esPeticionApi =
    req.url === apiUrl ||
    req.url.startsWith(`${apiUrl}/`) ||
    req.url.startsWith(`${apiUrl}?`);

  // No modificar peticiones externas
  if (!esPeticionApi) {
    return next(req);
  }

  // Actualizar el token si está próximo a expirar
  return from(keycloak.updateToken(30)).pipe(

    switchMap(() => {

      const token = keycloak.token;

      // Si no existe token, enviar la petición sin modificarla.
      // Django deberá rechazarla si requiere autenticación.
      if (!token) {
        return next(req);
      }

      // Agregar el token Bearer
      const requestAutenticada = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });

      return next(requestAutenticada);
    })
  );
};
