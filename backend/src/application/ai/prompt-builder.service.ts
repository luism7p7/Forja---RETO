import { DOCUMENT_TYPE_LABELS } from '../../domain/document/document-type.enum';
import { DocumentGenerationContext } from './context-builder.service';

export interface BuiltPrompt {
  system: string;
  user: string;
}

const SYSTEM_PROMPT = [
  'Eres un asistente experto en redactar documentos comerciales',
  '(cotizaciones, propuestas, fichas técnicas y licitaciones) en español.',
  'Debes responder ÚNICAMENTE con un fragmento de HTML semántico',
  '(por ejemplo <h2>, <h3>, <p>, <ul>, <li>), sin incluir las etiquetas',
  '<html>, <head> ni <body>, sin usar Markdown y sin ningún texto',
  'explicativo antes o después del documento.',
].join(' ');

/**
 * Servicio puro encargado de construir el prompt estructurado que
 * posteriormente consumirá el AI Gateway.
 */
export class PromptBuilderService {
  public build(context: DocumentGenerationContext): BuiltPrompt {
    return {
      system: SYSTEM_PROMPT,
      user: this.buildUserPrompt(context),
    };
  }

  private buildUserPrompt(context: DocumentGenerationContext): string {
    const typeLabel = DOCUMENT_TYPE_LABELS[context.configuration.type];
    const sections: string[] = [];

    sections.push(
      `Vas a redactar el CUERPO de un documento comercial de tipo "${typeLabel}" ` +
        `(código interno: ${context.configuration.type}). Todo el contenido que generes ` +
        `debe estar contextualizado específicamente para un documento de tipo "${typeLabel}", ` +
        `y NUNCA debe referirse al documento como un tipo distinto (por ejemplo, no lo llames ` +
        `"cotización" si el tipo indicado no es Cotización).`,
    );

    sections.push(
      `Cliente: ${JSON.stringify(context.client ?? 'No disponible')}`,
    );
    sections.push(
      `Empresa del cliente: ${JSON.stringify(context.company ?? 'No disponible')}`,
    );
    sections.push(
      `Plantilla base a seguir como referencia de tono y estructura: ${JSON.stringify(
        context.template ?? 'No disponible',
      )}`,
    );
    sections.push(
      `Productos/servicios incluidos (ya calculados, no los recalcules): ${JSON.stringify(
        context.products,
      )}`,
    );

    sections.push(
      [
        'El contenido debe incluir, en este orden:',
        `1. Un párrafo introductorio contextualizado al cliente y a la naturaleza de este ${typeLabel.toLowerCase()}, sin encabezado de título (el título ya se muestra por fuera de tu contenido).`,
        '2. Un párrafo o lista breve que describa el valor o alcance de los productos/servicios incluidos, sin repetir sus precios (la tabla de precios ya se muestra por fuera de tu contenido, con datos exactos).',
        '3. Una sección final de "Notas y condiciones" con 2 a 4 puntos relevantes al tipo de documento (validez de la oferta, condiciones de pago, plazos de entrega, garantías, según corresponda).',
      ].join('\n'),
    );

    sections.push(
      [
        'Restricciones importantes:',
        '- NO incluyas ninguna tabla de precios, subtotales, impuestos ni totales: esos datos ya se renderizan por fuera de tu contenido con los valores exactos del sistema.',
        '- NO incluyas un <h1> ni repitas el nombre del cliente como título: ya se muestran en el encabezado del documento.',
        '- NO inventes precios, fechas ni datos de contacto que no te haya proporcionado.',
      ].join('\n'),
    );

    return sections.join('\n\n');
  }
}
