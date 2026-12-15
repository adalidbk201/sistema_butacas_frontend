import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { KeycloakService } from 'keycloak-angular';

export const authGuard: CanActivateFn = async () => {
  const keycloak = inject(KeycloakService);
  const router = inject(Router);

  try {
    // isLoggedIn() ESPERA a que Keycloak esté listo y devuelve un boolean
    const isLoggedIn = await keycloak.isLoggedIn();
    console.log('🛡️ Guard: ¿logueado?', isLoggedIn);

    if (isLoggedIn) {
      return true;
    }

    // Si no hay sesión, NO redirigir a /login (Keycloak con login-required
    // ya se encarga). Simplemente bloqueamos el acceso.
    return false;
  } catch (error) {
    console.error('❌ Error en auth guard:', error);
    return false;
  }
};