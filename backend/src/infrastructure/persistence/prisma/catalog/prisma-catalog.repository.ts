import { Injectable } from '@nestjs/common';
import { Catalog } from '../../../../domain/catalog/catalog.entity';
import { CatalogRepository } from '../../../../domain/catalog/catalog.repository';
import { UniqueEntityID } from '../../../../domain/common/unique-entity-id';
import { PrismaService } from '../../../prisma/prisma.service';
import { CatalogMapper } from './catalog.mapper';

/**
 * Implementación de CatalogRepository sobre Prisma.
 * Se limita a persistencia; no contiene reglas de negocio.
 */
@Injectable()
export class PrismaCatalogRepository implements CatalogRepository {
  constructor(private readonly prisma: PrismaService) {}

  public async findById(id: UniqueEntityID): Promise<Catalog | null> {
    const raw = await this.prisma.catalog.findUnique({
      where: { id: id.toValue() },
    });

    if (!raw) {
      return null;
    }

    const result = CatalogMapper.toDomain(raw);
    return result.isSuccess ? result.getValue() : null;
  }

  public async findAll(): Promise<Catalog[]> {
    const rows = await this.prisma.catalog.findMany();

    return rows
      .map((raw) => CatalogMapper.toDomain(raw))
      .filter((result) => result.isSuccess)
      .map((result) => result.getValue());
  }

  public async save(catalog: Catalog): Promise<void> {
    const data = CatalogMapper.toPersistence(catalog);

    await this.prisma.catalog.upsert({
      where: { id: data.id },
      create: data,
      update: data,
    });
  }

  public async delete(id: UniqueEntityID): Promise<void> {
    await this.prisma.catalog.delete({
      where: { id: id.toValue() },
    });
  }
}
