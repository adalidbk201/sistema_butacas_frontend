import { Component, signal, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet, Router } from '@angular/router';
import { ThemeService } from '../../core/services/theme.service';
import { ToastGlobal } from '../../components/toast-global/toast-global';
import { AuthService } from '../../core/services/auth.service';

interface ItemMenu { label: string; ruta: string; icono: string; }
interface CategoriaMenu { id: string; titulo: string; items: ItemMenu[]; collapse: string; }

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet, ToastGlobal],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  readonly themeService = inject(ThemeService);
  private readonly router = inject(Router);

  private readonly authService = inject(AuthService);

  readonly nombreCompleto =
    this.authService.obtenerNombreCompleto() ?? 'Usuario';

  readonly nombreUsuario =
    this.authService.obtenerNombreUsuario() ?? '';

  toggleTheme(): void {
    this.themeService.toggle();
  }

  readonly menuAbierto = signal(false);
  
  // ✅ Mostrar menú completo por defecto (sin verificar roles)
  readonly esAdministrador = true;

  // =========================
  // MENÚ COMPLETO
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
      // { label: 'Control de Asistencia', ruta: '/dashboard/asistencia', icono: '✓' },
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
  // CERRAR SESIÓN (redirección directa)
  // =========================
  cerrarSesion(): void {
    const url = 'https://dev-keycloak.posgradoupea.edu.bo/realms/team-psg/protocol/openid-connect/logout';
    const redirect = encodeURIComponent(window.location.origin);
    window.location.href = `${url}?client_id=butacas&post_logout_redirect_uri=${redirect}`;
  }
}