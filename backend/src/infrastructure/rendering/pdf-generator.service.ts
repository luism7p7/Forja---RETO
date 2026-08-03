export interface GeneratedPdf {
  pdf: Uint8Array;
}

/**
 * Servicio puro encargado de transformar el HTML renderizado en un
 * documento PDF. En esta Work Order no realiza ninguna generación real:
 * únicamente deja definida su interfaz pública.
 */
export class PdfGeneratorService {
  public generate(html: string): GeneratedPdf {
    void html;

    return {
      pdf: new Uint8Array(),
    };
  }
}
