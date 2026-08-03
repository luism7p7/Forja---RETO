import { randomUUID } from 'node:crypto';

/**
 * Identificador único e inmutable para una Entity o AggregateRoot.
 * Evita el uso de primitivos sueltos (primitive obsession) para representar identidad.
 */
export class UniqueEntityID {
  private readonly value: string;

  constructor(id?: string) {
    this.value = id ?? randomUUID();
  }

  toString(): string {
    return this.value;
  }

  toValue(): string {
    return this.value;
  }

  equals(id?: UniqueEntityID): boolean {
    if (id === null || id === undefined) {
      return false;
    }
    if (!(id instanceof UniqueEntityID)) {
      return false;
    }
    return id.toValue() === this.value;
  }
}
