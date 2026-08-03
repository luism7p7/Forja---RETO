import { UniqueEntityID } from '../common/unique-entity-id';
import { Prompt } from './prompt.entity';

/**
 * Contrato de persistencia del Aggregate Root Prompt.
 * La implementación concreta (ej. con Prisma) vivirá en la capa de infraestructura.
 */
export interface PromptRepository {
  findById(id: UniqueEntityID): Promise<Prompt | null>;
  findAll(): Promise<Prompt[]>;
  save(prompt: Prompt): Promise<void>;
  delete(id: UniqueEntityID): Promise<void>;
}
