import { Catalog } from '../../../domain/catalog/catalog.entity';
import { CatalogRepository } from '../../../domain/catalog/catalog.repository';
import { Result } from '../../../domain/common/result';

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
 * La lógica de negocio y persistencia se implementarán en un WO posterior.
 */
export class CreateCatalogUseCase {
  constructor(private readonly catalogRepository: CatalogRepository) {}

  public async execute(
    request: CreateCatalogRequest,
  ): Promise<Result<CreateCatalogResponse, string>> {
    void request;
    return Promise.resolve(
      Result.fail<CreateCatalogResponse, string>(
        'CreateCatalogUseCase.execute no está implementado todavía.',
      ),
    );
  }
}
