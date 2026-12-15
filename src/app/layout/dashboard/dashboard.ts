import { Component, signal, inject, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet, Router } from '@angular/router';
import { KeycloakService } from 'keycloak-angular';
import { ThemeService } from '../../core/services/theme.service';
import { ToastGlobal } from '../../components/toast-global/toast-global';

interface ItemMenu { label: string; ruta: string; icono: string; }
interface CategoriaMenu { id: string; titulo: string; items: ItemMenu[]; collapse: string; }

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet, ToastGlobal],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  readonly themeService = inject(ThemeService);
  private readonly router = inject(Router);
  private readonly keycloak = inject(KeycloakService);

  toggleTheme(): void {
    this.themeService.toggle();
  }

  readonly menuAbierto = signal(false);
  readonly esAdministrador = signal(false);

  ngOnInit(): void {
    this.cargarRoles();
  }

  private async cargarRoles(): Promise<void> {
    try {
      // getToken() devuelve una PROMESA con el string del JWT.
      // Esto SÍ existe en versiones modernas y ESPERA a que el token esté listo.
      const token = await this.keycloak.getToken();
      console.log('🔑 Token recibido:', token ? 'sí' : 'no');

      if (!token) {
        console.warn('⚠️ Token vacío, reintentando en 1s...');
        setTimeout(() => this.cargarRoles(), 1000);
        return;
      }

      const payload = this.decodificarJWT(token);
      if (!payload) {
        console.warn('⚠️ No se pudo decodificar el token');
        return;
      }

      console.log('🔑 Payload:', payload);

      const realmRoles: string[] = payload.realm_access?.roles ?? [];
      const clientRoles: string[] = payload.resource_access?.['butacas']?.roles ?? [];
      const todos = [...realmRoles, ...clientRoles];

      console.log('🔑 ROLES DETECTADOS:', todos);

      const esAdmin = todos.some(r =>
        ['administrador', 'admin', 'rol_admin', 'ADMINISTRADOR', 'ADMIN']
          .includes(r.toLowerCase())
      );

      this.esAdministrador.set(esAdmin);
      console.log('👑 ¿Es Administrador?', esAdmin);
    } catch (error) {
      console.error('❌ Error cargando roles:', error);
    }
  }

  /** Decodifica un JWT (base64url) sin librerías externas. */
  private decodificarJWT(token: string): any {
    try {
      const parts = token.split('.');
      if (parts.length < 2) return null;
      // Convertir base64url a base64 estándar
      let base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      while (base64.length % 4) base64 += '=';
      // Decodificar UTF-8 correctamente
      const json = decodeURIComponent(
        atob(base64)
          .split('')
          .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(json);
    } catch (e) {
      console.error('❌ Error decodificando JWT:', e);
      return null;
    }
  }

  // =========================
  // MENÚ
  // =========================
  readonly categorias = signal<CategoriaMenu[]>([
    { id: 'administracion', titulo: 'Administración', collapse: '', items: [
      { label: 'Personas', ruta: '/dashboard/personas', icono: '👤' },
      { label: 'Grados Académicos', ruta: '/dashboard/grados', icono: '🎓' },
      { label: 'Programas', ruta: '/dashboard/programas', icono: '📘' },
      { label: 'Planificación', ruta: '/dashboard/planificacion', icono: '📅' },
      { label: 'Títulos Intermedios', ruta: '/dashboard/titulos-intermedios', icono: '📜' },
    ]},
    { id: 'salas', titulo: 'Configuración de Salas', collapse: '', items: [
      { label: 'Salas', ruta: '/dashboard/salas', icono: '🏛' },
      { label: 'Niveles', ruta: '/dashboard/niveles', icono: '▤' },
      { label: 'Sectores', ruta: '/dashboard/sectores', icono: '🧩' },
      { label: 'Butacas', ruta: '/dashboard/butacas', icono: '💺' },
    ]},
    { id: 'eventos', titulo: 'Gestión de Eventos', collapse: '', items: [
      { label: 'Tipos de Evento', ruta: '/dashboard/tipos-evento', icono: '🏷️' },
      { label: 'Eventos', ruta: '/dashboard/eventos', icono: '🎉' },
      { label: 'Horarios', ruta: '/dashboard/horarios', icono: '⏰' },
    ]},
    { id: 'titulados', titulo: 'Titulados y Asignación', collapse: '', items: [
      { label: 'Titulados', ruta: '/dashboard/titulados', icono: '👨‍🎓' },
      { label: 'Asignación de Butacas', ruta: '/dashboard/asignaciones', icono: '▦' },
      { label: 'Control de Asistencia', ruta: '/dashboard/asistencia', icono: '✓' },
    ]},
  ]);

  abrirCerrarMenu(): void { this.menuAbierto.update(e => !e); }
  cerrarMenu(): void { this.menuAbierto.set(false); }
  toggleCategoria(id: string): void {
    this.categorias.update(cats => cats.map(c => ({
      ...c, collapse: c.id === id ? (c.collapse === 'show' ? '' : 'show') : c.collapse
    })));
  }

  // =========================
  // CERRAR SESIÓN (redirección directa, NO depende del servicio)
  // =========================
  cerrarSesion(): void {
    const url = 'https://dev-keycloak.posgradoupea.edu.bo/realms/team-psg/protocol/openid-connect/logout';
    const redirect = encodeURIComponent(window.location.origin);
    window.location.href = `${url}?client_id=butacas&post_logout_redirect_uri=${redirect}`;
  }
}