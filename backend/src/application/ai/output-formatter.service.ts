export interface FormattedOutput {
  content: string;
}

/**
 * Servicio puro encargado de transformar el contenido validado producido
 * por la IA al formato que consumirá posteriormente el HTML Renderer. En
 * esta Work Order no realiza ninguna operación: únicamente deja definida
 * su interfaz pública.
 */
export class OutputFormatterService {
  public format(content: string): FormattedOutput {
    void content;

    return {
      content: '',
    };
  }
}
