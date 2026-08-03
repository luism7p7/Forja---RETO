import { Template as PrismaTemplateRecord } from '@prisma/client';
import { Template } from '../../../../domain/template/template.entity';
import { Result } from '../../../../domain/common/result';
import { UniqueEntityID } from '../../../../domain/common/unique-entity-id';

export interface TemplatePersistenceModel {
  id: string;
  name: string;
  description: string;
  content: string;
  version: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Convierte entre la Entity de dominio Template y su representación
 * persistida en Prisma. No contiene reglas de negocio.
 */
export class TemplateMapper {
  private constructor() {}

  public static toDomain(raw: PrismaTemplateRecord): Result<Template, string> {
    return Template.create(
      {
        name: raw.name,
        description: raw.description,
        content: raw.content,
        version: raw.version,
        isActive: raw.isActive,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
      },
      new UniqueEntityID(raw.id),
    );
  }

  public static toPersistence(template: Template): TemplatePersistenceModel {
    return {
      id: template.id.toValue(),
      name: template.name,
      description: template.description,
      content: template.content,
      version: template.version,
      isActive: template.isActive,
      createdAt: template.createdAt,
      updatedAt: template.updatedAt,
    };
  }
}
