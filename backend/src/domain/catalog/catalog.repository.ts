import { UniqueEntityID } from '../common/unique-entity-id';
import { Catalog } from './catalog.entity';

/**
 * Contrato de persistencia del Aggregate Root Catalog.
 * La implementación concreta (ej. con Prisma) vivirá en la capa de infraestructura.
 */
export interface CatalogRepository {
  findById(id: UniqueEntityID): Promise<Catalog | null>;
  findAll(): Promise<Catalog[]>;
  save(catalog: Catalog): Promise<void>;
  delete(id: UniqueEntityID): Promise<void>;
}
