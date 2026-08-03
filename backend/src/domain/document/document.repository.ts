import { UniqueEntityID } from '../common/unique-entity-id';
import { Document } from './document.entity';

/**
 * Contrato de persistencia del Aggregate Root Document.
 * La implementación concreta (ej. con Prisma) vivirá en la capa de infraestructura.
 */
export interface DocumentRepository {
  findById(id: UniqueEntityID): Promise<Document | null>;
  findAll(): Promise<Document[]>;
  save(document: Document): Promise<void>;
  delete(id: UniqueEntityID): Promise<void>;
}
