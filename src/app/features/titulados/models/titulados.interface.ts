
/**
 * Persona relacionada con un Titulado.
 */
export interface PersonaTitulado {
  id_persona: number;
  nro_documento: string;
  nombres: string;
  apellido_paterno: string;
  apellido_materno: string;
  fecha_nacimiento: string;
  celular: string;
  correo: string;
  estado: string;
}

/**
 * Grado académico relacionado con un Titulado.
 */
export interface GradoAcademicoTitulado {
  id_grado_academico: number;
  nombre_grado: string;
  jerarquia: number;
  estado: string | null;
}

/**
 * Programa relacionado con una planificación.
 */
export interface ProgramaTitulado {
  id_programa: number;
  nombre: string;
  descripcion: string | null;
  estado: string;
}

/**
 * Planificación del programa relacionada con un Titulado.
 */
export interface PlanificacionProgramaTitulado {
  id_planificacion_programa: number;
  programa: ProgramaTitulado;
  gestion: number;
  fecha_inicio: string;
  fecha_fin: string;
  estado: string;
}

/**
 * Título intermedio relacionado con un Titulado.
 */
export interface TituloIntermedioTitulado {
  id_titulo_intermedio: number;
  nombre_titulo: string;
  descripcion: string;
  estado: string;
}

/**
 * Estructura completa que devuelve Django.
 */
export interface Titulado {
  id_titulado: number;
  persona: PersonaTitulado;
  grado_academico: GradoAcademicoTitulado;
  planificacion_programa: PlanificacionProgramaTitulado;
  titulo_intermedio: TituloIntermedioTitulado | null;
  nro_titulo: string;
  fecha_emision: string;
  fecha_creacion: string | null;
  id_usuario_registro: number;
}

/**
 * Datos que Angular enviará al registrar un Titulado.
 */
export interface TituladoCrear {
  id_persona: number;
  id_grado_academico: number;
  id_planificacion_programa: number;
  id_titulo_intermedio?: number | null;
  nro_titulo: string;
  fecha_emision: string;
}

/**
 * Datos que Angular enviará al actualizar un Titulado.
 */
export interface TituladoActualizar {
  id_persona: number;
  id_grado_academico: number;
  id_planificacion_programa: number;
  id_titulo_intermedio?: number | null;
  nro_titulo: string;
  fecha_emision: string;
}

/**
 * Datos para actualización parcial.
 */
export type TituladoActualizarParcial =
  Partial<TituladoActualizar>;
