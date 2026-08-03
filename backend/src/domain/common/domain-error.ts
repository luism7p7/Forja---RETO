/**
 * Clase base para todos los errores del dominio.
 * Los errores específicos de negocio deberán extenderla en módulos futuros.
 */
export abstract class DomainError extends Error {
  public readonly code: string;

  protected constructor(code: string, message: string) {
    super(message);
    this.code = code;
    this.name = this.constructor.name;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
