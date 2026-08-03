import { UniqueEntityID } from '../common/unique-entity-id';
import { Client } from './client.entity';

/**
 * Contrato de persistencia del Aggregate Root Client.
 * La implementación concreta (ej. con Prisma) vivirá en la capa de infraestructura.
 */
export interface ClientRepository {
  findById(id: UniqueEntityID): Promise<Client | null>;
  findAll(): Promise<Client[]>;
  save(client: Client): Promise<void>;
  delete(id: UniqueEntityID): Promise<void>;
}
