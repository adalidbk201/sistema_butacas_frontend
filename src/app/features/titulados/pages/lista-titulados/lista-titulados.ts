
import {
  Component,
  DestroyRef,
  computed,
  inject,
  signal
} from '@angular/core';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { EMPTY, Subject, catchError, switchMap, timer } from 'rxjs';

import { TituladosService } from '../../services/titulados.service';
import { Titulado } from '../../models/titulados.interface';

@Component({
  selector: 'app-lista-titulados',
  imports: [],
  templateUrl: './lista-titulados.html',
  styleUrl: './lista-titulados.scss',
})
export class ListaTitulados {

  private readonly tituladosService = inject(TituladosService);
  private readonly destroyRef = inject(DestroyRef);

  // =========================
  // ESTADO DE LA LISTA
  // =========================

  readonly titulados = signal<Titulado[]>([]);

  readonly paginaActual = signal(1);

  readonly registrosPorPagina = signal(10);

  readonly cargando = signal(false);

  readonly errorCarga = signal<string | null>(null);

  readonly terminoBuscar = signal('');

  // =========================
  // BÚSQUEDA Y FILTRADO
  // =========================

  readonly tituladosFiltrados = computed(() => {

    const termino = this.terminoBuscar().trim().toLowerCase();

    if (!termino) {
      return this.titulados();
    }

    return this.titulados().filter(titulado => {

      const persona = titulado.persona;

      const nombreCompleto = [
        persona.nombres,
        persona.apellido_paterno,
        persona.apellido_materno
      ].join(' ').toLowerCase();

      return (
        nombreCompleto.includes(termino) ||
        persona.nro_documento.toLowerCase().includes(termino) ||
        titulado.nro_titulo.toLowerCase().includes(termino) ||
        titulado.grado_academico.nombre_grado.toLowerCase().includes(termino) ||
        titulado.planificacion_programa.programa.nombre.toLowerCase().includes(termino)
      );

    });

  });

  // =========================
  // PAGINACIÓN
  // =========================

  readonly totalTitulados = computed(() =>
    this.tituladosFiltrados().length
  );

  readonly totalPaginas = computed(() =>
    Math.ceil(this.totalTitulados() / this.registrosPorPagina())
  );

  readonly paginas = computed(() =>
    Array.from(
      { length: this.totalPaginas() },
      (_, i) => i + 1
    )
  );

  readonly listTitulados = computed(() => {

    const inicio =
      (this.paginaActual() - 1) * this.registrosPorPagina();

    const fin = inicio + this.registrosPorPagina();

    return this.tituladosFiltrados().slice(inicio, fin);

  });

  readonly Math = Math;

  // =========================
  // CONTROL DE SOLICITUDES
  // =========================

  private readonly solicitudesTitulados = new Subject<void>();

  constructor() {

    this.solicitudesTitulados.pipe(

      switchMap(() =>
        timer(0).pipe(

          switchMap(() => this.tituladosService.listar()),

          catchError(error => {

            console.error('Error al cargar titulados:', error);

            this.errorCarga.set(
              'No fue posible cargar los titulados. Intenta nuevamente.'
            );

            this.cargando.set(false);

            return EMPTY;
          })

        )
      ),

      takeUntilDestroyed(this.destroyRef)

    ).subscribe(respuesta => {

      this.titulados.set(respuesta);

      this.errorCarga.set(null);

      this.cargando.set(false);

    });

    // Primera carga.
    this.cargarTitulados();

  }

  // =========================
  // CARGAR TITULADOS
  // =========================

  cargarTitulados(): void {

    this.cargando.set(true);

    this.errorCarga.set(null);

    this.solicitudesTitulados.next();

  }

  // =========================
  // BÚSQUEDA
  // =========================

  ejecutarBusqueda(termino: string): void {

    this.terminoBuscar.set(termino);

    this.paginaActual.set(1);

  }

  limpiarBusqueda(): void {

    this.terminoBuscar.set('');

    this.paginaActual.set(1);

  }

  // =========================
  // CAMBIAR PÁGINA
  // =========================

  irPagina(pagina: number): void {

    if (
      pagina < 1 ||
      pagina > this.totalPaginas() ||
      pagina === this.paginaActual()
    ) {
      return;
    }

    this.paginaActual.set(pagina);

  }

  paginaAnterior(): void {

    this.irPagina(this.paginaActual() - 1);

  }

  paginaSiguiente(): void {

    this.irPagina(this.paginaActual() + 1);

  }

  cambiarLimite(limite: number): void {

    this.registrosPorPagina.set(limite);

    this.paginaActual.set(1);

  }

  // =========================
  // INICIALES DEL AVATAR
  // =========================

  getInitials(nombres: string, apellido: string): string {

    const nombre = nombres?.charAt(0)?.toUpperCase() || '';

    const apell = apellido?.charAt(0)?.toUpperCase() || '';

    return `${nombre}${apell}`;

  }

}
