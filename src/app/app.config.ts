import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners
} from '@angular/core';

import {
  provideHttpClient,
  withInterceptors
} from '@angular/common/http';

import { provideRouter } from '@angular/router';
import { provideKeycloak, KeycloakService } from 'keycloak-angular'; // <-- AGREGAR KeycloakService aquí

import { routes } from './app.routes';
import { authInterceptor } from './core/interceptors/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),

    // 👇 AGREGAR ESTA LÍNEA (esto es lo que faltaba)
    KeycloakService,

    provideKeycloak({
      config: {
        url: 'https://dev-keycloak.posgradoupea.edu.bo/',
        realm: 'team-psg',
        clientId: 'butacas'
      },
      initOptions: {
        onLoad: 'login-required',
        pkceMethod: 'S256',
        redirectUri: window.location.origin
      }
    }),

    provideHttpClient(
      withInterceptors([authInterceptor])
    ),

    provideRouter(routes)
  ]
};