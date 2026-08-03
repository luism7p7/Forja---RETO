/**
 * Estados posibles del ciclo de vida de un Documento.
 * El flujo avanza en un único sentido: DRAFT → GENERATED → EXPORTED → SENT → ARCHIVED.
 */
export enum DocumentStatus {
  DRAFT = 'DRAFT',
  GENERATED = 'GENERATED',
  EXPORTED = 'EXPORTED',
  SENT = 'SENT',
  ARCHIVED = 'ARCHIVED',
}
