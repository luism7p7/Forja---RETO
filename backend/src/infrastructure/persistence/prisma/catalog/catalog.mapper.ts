import { Catalog as PrismaCatalogRecord } from '@prisma/client';
import { Catalog } from '../../../../domain/catalog/catalog.entity';
import { Result } from '../../../../domain/common/result';
import { UniqueEntityID } from '../../../../domain/common/unique-entity-id';
import { Money } from '../../../../domain/shared/money.vo';

export interface CatalogPersistenceModel {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Convierte entre la Entity de dominio Catalog y su representación
 * persistida en Prisma. No contiene reglas de negocio.
 */
export class CatalogMapper {
  private constructor() {}

  public static toDomain(raw: PrismaCatalogRecord): Result<Catalog, string> {
    const priceResult = Money.create(raw.price, raw.currency);
    if (priceResult.isFailure) {
      return Result.fail<Catalog, string>(priceResult.getError());
    }

    return Catalog.create(
      {
        name: raw.name,
        description: raw.description,
        price: priceResult.getValue(),
        isActive: raw.isActive,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
      },
      new UniqueEntityID(raw.id),
    );
  }

  public static toPersistence(catalog: Catalog): CatalogPersistenceModel {
    return {
      id: catalog.id.toValue(),
      name: catalog.name,
      description: catalog.description,
      price: catalog.price.amount,
      currency: catalog.price.currency,
      isActive: catalog.isActive,
      createdAt: catalog.createdAt,
      updatedAt: catalog.updatedAt,
    };
  }
}
