/**
 * Clase base para todo Value Object del dominio.
 * Un Value Object se distingue por sus atributos, no por identidad,
 * y es inmutable una vez creado.
 */
export abstract class ValueObject<T> {
  protected readonly props: Readonly<T>;

  protected constructor(props: T) {
    this.props = Object.freeze(props);
  }

  /**
   * Dos value objects son iguales si su estructura de atributos es idéntica.
   */
  public equals(vo?: ValueObject<T>): boolean {
    if (vo === null || vo === undefined) {
      return false;
    }
    if (vo.props === undefined) {
      return false;
    }
    return JSON.stringify(this.props) === JSON.stringify(vo.props);
  }
}
