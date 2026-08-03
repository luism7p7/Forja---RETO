import { Catalog } from '../../../domain/catalog/catalog.entity';
import { CatalogRepository } from '../../../domain/catalog/catalog.repository';
import { Result } from '../../../domain/common/result';
import { Money } from '../../../domain/shared/money.vo';

export interface CreateCatalogRequest {
  name: string;
  description: string;
  price: number;
  currency?: string;
  isActive?: boolean;
}

export interface CreateCatalogResponse {
  catalog: Catalog;
}

/**
 * Caso de uso encargado de crear un nuevo ítem de Catálogo.
 */
export class CreateCatalogUseCase {
  constructor(private readonly catalogRepository: CatalogRepository) {}

  public async execute(
    request: CreateCatalogRequest,
  ): Promise<Result<CreateCatalogResponse, string>> {
    const priceResult = Money.create(request.price, request.currency);
    if (priceResult.isFailure) {
      return Result.fail<CreateCatalogResponse, string>(priceResult.getError());
    }

    const catalogResult = Catalog.create({
      name: request.name,
      description: request.description,
      price: priceResult.getValue(),
      isActive: request.isActive,
    });
    if (catalogResult.isFailure) {
      return Result.fail<CreateCatalogResponse, string>(
        catalogResult.getError(),
      );
    }

    const catalog = catalogResult.getValue();
    await this.catalogRepository.save(catalog);

    return Result.ok<CreateCatalogResponse, string>({ catalog });
  }
}
