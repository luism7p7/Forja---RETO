import { Injectable } from '@nestjs/common';
import { Template } from '../../../../domain/template/template.entity';
import { TemplateRepository } from '../../../../domain/template/template.repository';
import { UniqueEntityID } from '../../../../domain/common/unique-entity-id';
import { PrismaService } from '../../../prisma/prisma.service';
import { TemplateMapper } from './template.mapper';

/**
 * Implementación de TemplateRepository sobre Prisma.
 * Se limita a persistencia; no contiene reglas de negocio.
 */
@Injectable()
export class PrismaTemplateRepository implements TemplateRepository {
  constructor(private readonly prisma: PrismaService) {}

  public async findById(id: UniqueEntityID): Promise<Template | null> {
    const raw = await this.prisma.template.findUnique({
      where: { id: id.toValue() },
    });

    if (!raw) {
      return null;
    }

    const result = TemplateMapper.toDomain(raw);
    return result.isSuccess ? result.getValue() : null;
  }

  public async findAll(): Promise<Template[]> {
    const rows = await this.prisma.template.findMany();

    return rows
      .map((raw) => TemplateMapper.toDomain(raw))
      .filter((result) => result.isSuccess)
      .map((result) => result.getValue());
  }

  public async save(template: Template): Promise<void> {
    const data = TemplateMapper.toPersistence(template);

    await this.prisma.template.upsert({
      where: { id: data.id },
      create: data,
      update: data,
    });
  }

  public async delete(id: UniqueEntityID): Promise<void> {
    await this.prisma.template.delete({
      where: { id: id.toValue() },
    });
  }
}
