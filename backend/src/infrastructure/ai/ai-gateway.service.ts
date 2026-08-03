import { BuiltPrompt } from '../../application/ai/prompt-builder.service';

export interface GeneratedContent {
  content: string;
}

interface OpenRouterRequestBody {
  model: string;
  messages: { role: 'system' | 'user'; content: string }[];
}

interface OpenRouterResponseBody {
  choices?: {
    message?: {
      content?: string;
    };
  }[];
}

const REQUEST_TIMEOUT_MS = 30000;

/**
 * Único componente autorizado para comunicarse con el proveedor de IA
 * (OpenRouter). Traduce el prompt construido en la capa de aplicación en
 * una petición HTTP real y mapea la respuesta al contrato público
 * GeneratedContent.
 */
export class AIGatewayService {
  private readonly apiKey: string;
  private readonly baseUrl: string;
  private readonly model: string;

  constructor() {
    this.apiKey = process.env.OPENROUTER_API_KEY ?? '';
    this.baseUrl = process.env.OPENROUTER_BASE_URL ?? '';
    this.model = process.env.OPENROUTER_MODEL ?? '';
  }

  public async generate(prompt: BuiltPrompt): Promise<GeneratedContent> {
    const requestBody: OpenRouterRequestBody = {
      model: this.model,
      messages: [
        { role: 'system', content: prompt.system },
        { role: 'user', content: prompt.user },
      ],
    };

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    let response: Response;

    try {
      response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
        signal: controller.signal,
      });
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        throw new Error(
          'Tiempo de espera agotado al comunicarse con OpenRouter.',
        );
      }

      throw new Error('Error de red al comunicarse con OpenRouter.');
    } finally {
      clearTimeout(timeout);
    }

    if (!response.ok) {
      throw new Error(
        `OpenRouter respondió con un error HTTP ${response.status}.`,
      );
    }

    let body: OpenRouterResponseBody;

    try {
      body = (await response.json()) as OpenRouterResponseBody;
    } catch {
      throw new Error('OpenRouter devolvió una respuesta inválida.');
    }

    const content = body.choices?.[0]?.message?.content;

    if (typeof content !== 'string') {
      throw new Error('OpenRouter devolvió una respuesta inválida.');
    }

    if (content.trim().length === 0) {
      throw new Error('OpenRouter devolvió un contenido vacío.');
    }

    return { content };
  }
}
