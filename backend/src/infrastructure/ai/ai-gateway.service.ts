import { BuiltPrompt } from '../../application/ai/prompt-builder.service';

export interface GeneratedContent {
  content: string;
}

/**
 * Único componente autorizado para comunicarse con el proveedor de IA
 * (Claude mediante Proxy). En esta Work Order no realiza llamadas HTTP,
 * no lee variables de entorno y no integra ningún proveedor: únicamente
 * deja definida su interfaz pública.
 */
export class AIGatewayService {
  public generate(prompt: BuiltPrompt): GeneratedContent {
    void prompt;

    return {
      content: '',
    };
  }
}
