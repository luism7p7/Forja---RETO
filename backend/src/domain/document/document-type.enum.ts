/**
 * Tipos de documento comercial que puede generar Forja AI Studio.
 */
export enum DocumentType {
  QUOTE = 'QUOTE',
  PROPOSAL = 'PROPOSAL',
  DATASHEET = 'DATASHEET',
  TENDER = 'TENDER',
}

/**
 * Etiquetas en español de cada tipo de documento, compartidas por el
 * Prompt Builder y el HTML Renderer para que ambos se refieran al
 * documento de forma consistente.
 */
export const DOCUMENT_TYPE_LABELS: Record<DocumentType, string> = {
  [DocumentType.QUOTE]: 'Cotización',
  [DocumentType.PROPOSAL]: 'Propuesta',
  [DocumentType.DATASHEET]: 'Ficha técnica',
  [DocumentType.TENDER]: 'Licitación',
};
