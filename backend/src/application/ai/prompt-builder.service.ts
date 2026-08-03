import { DocumentGenerationContext } from './context-builder.service';

export interface BuiltPrompt {
  system: string;
  user: string;
}

/**
 * Servicio puro encargado de construir el prompt estructurado que
 * posteriormente consumirá el AI Gateway. No lee archivos de
 * resources/prompts, no consulta PromptRegistry y no llama a IA.
 */
export class PromptBuilderService {
  public build(context: DocumentGenerationContext): BuiltPrompt {
    void context;

    return {
      system: '',
      user: '',
    };
  }
}
