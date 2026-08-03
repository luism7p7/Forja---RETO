import { Entity } from './entity';
import { UniqueEntityID } from './unique-entity-id';

/**
 * Contrato mínimo de un evento de dominio emitido por un AggregateRoot.
 */
export interface IDomainEvent {
  readonly occurredAt: Date;
}

/**
 * Clase base para todo Aggregate Root del dominio.
 * Es el único punto de entrada para modificar el estado de un agregado
 * y acumula los eventos de dominio que produce durante su ciclo de vida.
 */
export abstract class AggregateRoot<T> extends Entity<T> {
  private _domainEvents: IDomainEvent[] = [];

  protected constructor(props: T, id?: UniqueEntityID) {
    super(props, id);
  }

  get domainEvents(): ReadonlyArray<IDomainEvent> {
    return this._domainEvents;
  }

  protected addDomainEvent(event: IDomainEvent): void {
    this._domainEvents.push(event);
  }

  public clearEvents(): void {
    this._domainEvents = [];
  }
}
