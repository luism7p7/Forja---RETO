export interface BuildContextRequest {
  documentId: string;
}

export interface DocumentGenerationContext {
  client: Record<string, unknown> | null;
  company: Record<string, unknown> | null;
  products: Record<string, unknown>[];
  template: Record<string, unknown> | null;
  configuration: Record<string, unknown> | null;
}

/**
 * Servicio puro encargado de construir el contexto estructurado que
 * posteriormente consumirá el Prompt Builder. No consulta repositorios,
 * no ensambla datos reales y no depende de Infrastructure.
 */
export class ContextBuilderService {
  public build(request: BuildContextRequest): DocumentGenerationContext {
    void request;

    return {
      client: null,
      company: null,
      products: [],
      template: null,
      configuration: null,
    };
  }
}
