import { Result } from './result';

export interface GuardArgument {
  argument: unknown;
  argumentName: string;
}

/**
 * Conjunto de validaciones genéricas y reutilizables (Guard Clauses)
 * para proteger invariantes del dominio, independientes de cualquier
 * regla de negocio específica.
 */
export class Guard {
  public static againstNullOrUndefined(
    argument: unknown,
    argumentName: string,
  ): Result<void, string> {
    if (argument === null || argument === undefined) {
      return Result.fail<void, string>(`${argumentName} es requerido.`);
    }
    return Result.ok<void, string>();
  }

  public static againstNullOrUndefinedBulk(
    args: GuardArgument[],
  ): Result<void, string> {
    for (const arg of args) {
      const result = Guard.againstNullOrUndefined(
        arg.argument,
        arg.argumentName,
      );
      if (result.isFailure) {
        return result;
      }
    }
    return Result.ok<void, string>();
  }

  public static isEmpty(
    argument: string,
    argumentName: string,
  ): Result<void, string> {
    if (argument.trim().length === 0) {
      return Result.fail<void, string>(`${argumentName} no puede estar vacío.`);
    }
    return Result.ok<void, string>();
  }

  public static inRange(
    value: number,
    min: number,
    max: number,
    argumentName: string,
  ): Result<void, string> {
    if (value < min || value > max) {
      return Result.fail<void, string>(
        `${argumentName} debe estar entre ${min} y ${max}.`,
      );
    }
    return Result.ok<void, string>();
  }

  public static greaterThan(
    value: number,
    minValue: number,
    argumentName: string,
  ): Result<void, string> {
    if (value <= minValue) {
      return Result.fail<void, string>(
        `${argumentName} debe ser mayor que ${minValue}.`,
      );
    }
    return Result.ok<void, string>();
  }
}
