import { Component, signal, inject, computed } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Router } from '@angular/router';
import { KeycloakService } from 'keycloak-angular'; // <-- IMPORTANTE: Servicio de Keycloak
import { ToastGlobal } from '../../components/toast-global/toast-global';// Asegúrate que el nombre coincida
import { ThemeService } from '../../core/services/theme.service';

interface ItemMenu {
  label: string;
  ruta: string;
  icono: string;
}

interface CategoriaMenu {
  id: string;
  titulo: string;
  items: ItemMenu[];
  collapse: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet, ToastGlobal], // Ajusta el nombre si tu componente se llama diferente
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  readonly themeService = inject(ThemeService);
  private readonly router = inject(Router);
  
  // Inyectamos el servicio de Keycloak en lugar del AuthService antiguo
  private readonly keycloak = inject(KeycloakService);

  // =========================
  // TEMA
  // =========================
  toggleTheme(): void {
    this.themeService.toggle();
  }

  // =========================
  // ROLES Y PERMISOS (LEÍDOS DESDE KEYCLOAK)
  // =========================
  readonly esAdministrador = computed(() => {
    // Keycloak devuelve los roles del usuario. 
    // IMPORTANTE: Asegúrate de que 'ADMINISTRADOR' coincida EXACTAMENTE (mayúsculas/minúsculas) 
    // con el nombre del rol que creaste en Keycloak (Client Roles o Realm Roles).
    const roles = this.keycloak.getUserRoles();
    return roles.includes('ADMINISTRADOR') || roles.includes('administrador') || roles.includes('admin');
  });

  readonly menuAbierto = signal(false);

  // =========================
  // MENÚ ACTUALIZADO
  // =========================
  readonly categorias = signal<CategoriaMenu[]>([
    {
      id: 'administracion',
      titulo: 'Administración',
      items: [
        { label: 'Personas', ruta: '/dashboard/personas', icono: '👤' },
        { label: 'Grados Académicos', ruta: '/dashboard/grados', icono: '🎓' },
        { label: 'Programas', ruta: '/dashboard/programas', icono: '📘' },
        { label: 'Planificación', ruta: '/dashboard/planificacion', icono: '📅' },
        { label: 'Títulos Intermedios', ruta: '/dashboard/titulos-intermedios', icono: '📜' },
      ],
      collapse: '',
    },
    {
      id: 'salas',
      titulo: 'Configuración de Salas',
      items: [
        { label: 'Salas', ruta: '/dashboard/salas', icono: '🏛' },
        { label: 'Niveles', ruta: '/dashboard/niveles', icono: '▤' },
        { label: 'Sectores', ruta: '/dashboard/sectores', icono: '🧩' },
        { label: 'Butacas', ruta: '/dashboard/butacas', icono: '💺' },
      ],
      collapse: '',
    },
    {
      id: 'eventos',
      titulo: 'Gestión de Eventos',
      items: [
        { label: 'Tipos de Evento', ruta: '/dashboard/tipos-evento', icono: '🏷️' },
        { label: 'Eventos', ruta: '/dashboard/eventos', icono: '🎉' },
        { label: 'Horarios', ruta: '/dashboard/horarios', icono: '⏰' },
      ],
      collapse: '',
    },
    {
      id: 'titulados',
      titulo: 'Titulados y Asignación',
      items: [
        { label: 'Titulados', ruta: '/dashboard/titulados', icono: '👨‍🎓' },
        { label: 'Asignación de Butacas', ruta: '/dashboard/asignaciones', icono: '▦' },
        { label: 'Control de Asistencia', ruta: '/dashboard/asistencia', icono: '✓' },
      ],
      collapse: '',
    },
  ]);

  // =========================
  // MÉTODOS DEL MENÚ
  // =========================
  abrirCerrarMenu(): void {
    this.menuAbierto.update((estado) => !estado);
  }

  cerrarMenu(): void {
    this.menuAbierto.set(false);
  }

  toggleCategoria(id: string): void {
    this.categorias.update(categorias => 
      categorias.map(cat => ({
        ...cat,
        collapse: cat.id === id 
          ? (cat.collapse === 'show' ? '' : 'show')
          : cat.collapse
      }))
    );
  }

  // =========================
  // CERRAR SESIÓN CON KEYCLOAK
  // =========================
  cerrarSesion(): void {
    // El método logout de Keycloak limpia la sesión en el servidor y redirige
    // window.location.origin asegura que vuelva a la raíz de tu app (que redirigirá al login de Keycloak)
    this.keycloak.logout(window.location.origin);
  }
}