import { Prompt as PrismaPromptRecord } from '@prisma/client';
import { Prompt } from '../../../../domain/prompt/prompt.entity';
import { Result } from '../../../../domain/common/result';
import { UniqueEntityID } from '../../../../domain/common/unique-entity-id';

export interface PromptPersistenceModel {
  id: string;
  name: string;
  version: number;
  category: string;
  content: string;
  isActive: boolean;
  createdAt: Date;
}

/**
 * Convierte entre la Entity de dominio Prompt y su representación
 * persistida en Prisma. No contiene reglas de negocio.
 */
export class PromptMapper {
  private constructor() {}

  public static toDomain(raw: PrismaPromptRecord): Result<Prompt, string> {
    return Prompt.create(
      {
        name: raw.name,
        version: raw.version,
        category: raw.category,
        content: raw.content,
        isActive: raw.isActive,
        createdAt: raw.createdAt,
      },
      new UniqueEntityID(raw.id),
    );
  }

  public static toPersistence(prompt: Prompt): PromptPersistenceModel {
    return {
      id: prompt.id.toValue(),
      name: prompt.name,
      version: prompt.version,
      category: prompt.category,
      content: prompt.content,
      isActive: prompt.isActive,
      createdAt: prompt.createdAt,
    };
  }
}
