import { UniqueEntityID } from '../common/unique-entity-id';
import { Template } from './template.entity';

/**
 * Contrato de persistencia del Aggregate Root Template.
 * La implementación concreta (ej. con Prisma) vivirá en la capa de infraestructura.
 */
export interface TemplateRepository {
  findById(id: UniqueEntityID): Promise<Template | null>;
  findAll(): Promise<Template[]>;
  save(template: Template): Promise<void>;
  delete(id: UniqueEntityID): Promise<void>;
}
