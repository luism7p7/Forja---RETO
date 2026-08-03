export interface RenderedHtml {
  html: string;
}

/**
 * Servicio puro encargado de transformar el contenido generado por la IA
 * en HTML. En esta Work Order no realiza ningún renderizado real:
 * únicamente deja definida su interfaz pública.
 */
export class HtmlRendererService {
  public render(content: string): RenderedHtml {
    void content;

    return {
      html: '',
    };
  }
}
