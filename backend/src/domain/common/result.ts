/**
 * Encapsula el resultado de una operación que puede fallar,
 * evitando el uso de excepciones para el control de flujo del dominio.
 */
export class Result<T, E = string> {
  public readonly isSuccess: boolean;
  public readonly isFailure: boolean;

  private readonly _value?: T;
  private readonly _error?: E;

  private constructor(isSuccess: boolean, value?: T, error?: E) {
    if (isSuccess && error !== undefined) {
      throw new Error('No se puede crear un Result exitoso con un error.');
    }
    if (!isSuccess && error === undefined) {
      throw new Error('No se puede crear un Result fallido sin un error.');
    }

    this.isSuccess = isSuccess;
    this.isFailure = !isSuccess;
    this._value = value;
    this._error = error;

    Object.freeze(this);
  }

  public getValue(): T {
    if (!this.isSuccess) {
      throw new Error(
        'No se puede obtener el valor de un Result fallido. Usa getError() en su lugar.',
      );
    }
    return this._value as T;
  }

  public getError(): E {
    if (this.isSuccess) {
      throw new Error('No se puede obtener el error de un Result exitoso.');
    }
    return this._error as E;
  }

  public static ok<U, F = string>(value?: U): Result<U, F> {
    return new Result<U, F>(true, value, undefined);
  }

  public static fail<U, F = string>(error: F): Result<U, F> {
    return new Result<U, F>(false, undefined, error);
  }

  /**
   * Combina múltiples resultados: retorna el primer fallo encontrado,
   * o un Result exitoso si todos lo son.
   */
  public static combine<F = string>(
    results: Array<Result<unknown, F>>,
  ): Result<void, F> {
    for (const result of results) {
      if (result.isFailure) {
        return Result.fail<void, F>(result.getError());
      }
    }
    return Result.ok<void, F>();
  }
}
