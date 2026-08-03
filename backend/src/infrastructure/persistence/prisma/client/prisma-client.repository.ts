import { Injectable } from '@nestjs/common';
import { Client } from '../../../../domain/client/client.entity';
import { ClientRepository } from '../../../../domain/client/client.repository';
import { UniqueEntityID } from '../../../../domain/common/unique-entity-id';
import { PrismaService } from '../../../prisma/prisma.service';
import { ClientMapper } from './client.mapper';

/**
 * Implementación de ClientRepository sobre Prisma.
 * Se limita a persistencia; no contiene reglas de negocio.
 */
@Injectable()
export class PrismaClientRepository implements ClientRepository {
  constructor(private readonly prisma: PrismaService) {}

  public async findById(id: UniqueEntityID): Promise<Client | null> {
    const raw = await this.prisma.client.findUnique({
      where: { id: id.toValue() },
    });

    if (!raw) {
      return null;
    }

    const result = ClientMapper.toDomain(raw);
    return result.isSuccess ? result.getValue() : null;
  }

  public async findAll(): Promise<Client[]> {
    const rows = await this.prisma.client.findMany();

    return rows
      .map((raw) => ClientMapper.toDomain(raw))
      .filter((result) => result.isSuccess)
      .map((result) => result.getValue());
  }

  public async save(client: Client): Promise<void> {
    const data = ClientMapper.toPersistence(client);

    await this.prisma.client.upsert({
      where: { id: data.id },
      create: data,
      update: data,
    });
  }

  public async delete(id: UniqueEntityID): Promise<void> {
    await this.prisma.client.delete({
      where: { id: id.toValue() },
    });
  }
}
