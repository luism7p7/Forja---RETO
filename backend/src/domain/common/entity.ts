import { UniqueEntityID } from './unique-entity-id';

function isEntity(value: unknown): value is Entity<unknown> {
  return value instanceof Entity;
}

/**
 * Clase base para toda Entity del dominio.
 * Una Entity se distingue por su identidad (id), no por el estado de sus atributos.
 */
export abstract class Entity<T> {
  protected readonly _id: UniqueEntityID;
  protected readonly props: T;

  protected constructor(props: T, id?: UniqueEntityID) {
    this._id = id ?? new UniqueEntityID();
    this.props = props;
  }

  get id(): UniqueEntityID {
    return this._id;
  }

  /**
   * Dos entidades son iguales si comparten la misma identidad,
   * sin importar el estado de sus atributos.
   */
  public equals(entity?: Entity<T>): boolean {
    if (entity === null || entity === undefined) {
      return false;
    }
    if (this === entity) {
      return true;
    }
    if (!isEntity(entity)) {
      return false;
    }
    return this._id.equals(entity._id);
  }
}
