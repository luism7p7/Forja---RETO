export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

const MIN_CONTENT_LENGTH = 20;
const FORBIDDEN_PLACEHOLDERS = ['[TODO]', '[PLACEHOLDER]', 'lorem ipsum'];

/**
 * Servicio puro encargado de validar la respuesta generada por la IA
 * antes de que sea utilizada por el resto del pipeline.
 */
export class ResponseValidatorService {
  public validate(content: string): ValidationResult {
    const errors: string[] = [];
    const trimmed = content.trim();

    if (trimmed.length === 0) {
      errors.push('El contenido generado está vacío.');
    } else if (trimmed.length < MIN_CONTENT_LENGTH) {
      errors.push(
        `El contenido generado es demasiado corto (mínimo ${MIN_CONTENT_LENGTH} caracteres).`,
      );
    }

    const lowerCaseContent = trimmed.toLowerCase();
    for (const placeholder of FORBIDDEN_PLACEHOLDERS) {
      if (lowerCaseContent.includes(placeholder.toLowerCase())) {
        errors.push(
          `El contenido generado contiene un marcador no permitido: "${placeholder}".`,
        );
      }
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }
}
