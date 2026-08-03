import { Catalog } from '../../../domain/catalog/catalog.entity';
import { CatalogRepository } from '../../../domain/catalog/catalog.repository';
import { Result } from '../../../domain/common/result';
import { UniqueEntityID } from '../../../domain/common/unique-entity-id';
import { Money } from '../../../domain/shared/money.vo';

export interface UpdateCatalogRequest {
  id: string;
  name?: string;
  description?: string;
  price?: number;
  currency?: string;
  isActive?: boolean;
}

export interface UpdateCatalogResponse {
  catalog: Catalog;
}

/**
 * Caso de uso encargado de actualizar un ítem de Catálogo existente.
 */
export class UpdateCatalogUseCase {
  constructor(private readonly catalogRepository: CatalogRepository) {}

  public async execute(
    request: UpdateCatalogRequest,
  ): Promise<Result<UpdateCatalogResponse, string>> {
    const existing = await this.catalogRepository.findById(
      new UniqueEntityID(request.id),
    );

    if (!existing) {
      return Result.fail<UpdateCatalogResponse, string>(
        'Ítem de catálogo no encontrado.',
      );
    }

    const priceResult = Money.create(
      request.price ?? existing.price.amount,
      request.currency ?? existing.price.currency,
    );
    if (priceResult.isFailure) {
      return Result.fail<UpdateCatalogResponse, string>(priceResult.getError());
    }

    const catalogResult = Catalog.create(
      {
        name: request.name ?? existing.name,
        description: request.description ?? existing.description,
        price: priceResult.getValue(),
        isActive: request.isActive ?? existing.isActive,
        createdAt: existing.createdAt,
      },
      existing.id,
    );
    if (catalogResult.isFailure) {
      return Result.fail<UpdateCatalogResponse, string>(
        catalogResult.getError(),
      );
    }

    const catalog = catalogResult.getValue();
    await this.catalogRepository.save(catalog);

    return Result.ok<UpdateCatalogResponse, string>({ catalog });
  }
}
