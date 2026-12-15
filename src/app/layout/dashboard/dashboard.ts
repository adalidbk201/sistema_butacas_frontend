import { Component, signal, inject, computed } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Router } from '@angular/router';
import { KeycloakService } from 'keycloak-angular';
import { ThemeService } from '../../core/services/theme.service';
import { ToastGlobal} from '../../components/toast-global/toast-global'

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
  imports: [RouterLink, RouterLinkActive, RouterOutlet, ToastGlobal],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  readonly themeService = inject(ThemeService);
  private readonly keycloak = inject(KeycloakService);
  private readonly router = inject(Router);

  // =========================
  // TEMA
  // =========================
  toggleTheme(): void {
    this.themeService.toggle();
  }

  // =========================
  // ROLES (SEGURO - no explota si Keycloak no está listo)
  // =========================
  readonly esAdministrador = computed(() => {
    try {
      // Verificamos primero si hay token disponible
      if (!this.keycloak.getKeycloakInstance().tokenParsed) {
        return false; // Keycloak aún no cargó el token
      }
      const roles = this.keycloak.getUserRoles(true); // true = incluir realm roles
      return roles.some(r => 
        r.toLowerCase() === 'administrador' || 
        r.toLowerCase() === 'admin'
      );
    } catch {
      return false; // Si falla, no es administrador (seguro)
    }
  });

  readonly menuAbierto = signal(false);

  // =========================
  // MENÚ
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
  // MÉTODOS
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

  cerrarSesion(): void {
    this.keycloak.logout(window.location.origin);
  }
}