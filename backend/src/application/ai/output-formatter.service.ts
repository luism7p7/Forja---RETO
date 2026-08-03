export interface FormattedOutput {
  content: string;
}

const CODE_FENCE_REGEX = /^```(?:html)?\s*([\s\S]*?)\s*```$/;

/**
 * Servicio puro encargado de transformar el contenido validado producido
 * por la IA al formato que consumirá posteriormente el HTML Renderer.
 */
export class OutputFormatterService {
  public format(content: string): FormattedOutput {
    const trimmed = content.trim();
    const fenceMatch = CODE_FENCE_REGEX.exec(trimmed);
    const unwrapped = fenceMatch ? (fenceMatch[1] ?? '').trim() : trimmed;

    return {
      content: unwrapped,
    };
  }
}
