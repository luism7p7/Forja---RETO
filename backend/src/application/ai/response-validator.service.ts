export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

/**
 * Servicio puro encargado de validar la respuesta generada por la IA
 * antes de que sea utilizada por el resto del pipeline. En esta Work
 * Order no realiza ninguna validación real: únicamente deja definida
 * su interfaz pública.
 */
export class ResponseValidatorService {
  public validate(content: string): ValidationResult {
    void content;

    return {
      isValid: true,
      errors: [],
    };
  }
}
