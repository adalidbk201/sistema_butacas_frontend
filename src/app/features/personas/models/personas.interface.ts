
/**
 * Representa una persona registrada en el sistema.
 * Se utiliza para consultar y seleccionar personas
 * en el formulario de registro de titulados.
 */
export interface Persona {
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
