import { Injectable } from '@nestjs/common';
import { Prompt } from '../../../../domain/prompt/prompt.entity';
import { PromptRepository } from '../../../../domain/prompt/prompt.repository';
import { UniqueEntityID } from '../../../../domain/common/unique-entity-id';
import { PrismaService } from '../../../prisma/prisma.service';
import { PromptMapper } from './prompt.mapper';

/**
 * Implementación de PromptRepository sobre Prisma.
 * Se limita a persistencia; no contiene reglas de negocio.
 */
@Injectable()
export class PrismaPromptRepository implements PromptRepository {
  constructor(private readonly prisma: PrismaService) {}

  public async findById(id: UniqueEntityID): Promise<Prompt | null> {
    const raw = await this.prisma.prompt.findUnique({
      where: { id: id.toValue() },
    });

    if (!raw) {
      return null;
    }

    const result = PromptMapper.toDomain(raw);
    return result.isSuccess ? result.getValue() : null;
  }

  public async findAll(): Promise<Prompt[]> {
    const rows = await this.prisma.prompt.findMany();

    return rows
      .map((raw) => PromptMapper.toDomain(raw))
      .filter((result) => result.isSuccess)
      .map((result) => result.getValue());
  }

  public async save(prompt: Prompt): Promise<void> {
    const data = PromptMapper.toPersistence(prompt);

    await this.prisma.prompt.upsert({
      where: { id: data.id },
      create: data,
      update: data,
    });
  }

  public async delete(id: UniqueEntityID): Promise<void> {
    await this.prisma.prompt.delete({
      where: { id: id.toValue() },
    });
  }
}
