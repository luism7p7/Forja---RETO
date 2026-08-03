import { Catalog } from '../../../domain/catalog/catalog.entity';
import { CatalogRepository } from '../../../domain/catalog/catalog.repository';
import { Result } from '../../../domain/common/result';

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
 * La lógica de negocio y persistencia se implementarán en un WO posterior.
 */
export class UpdateCatalogUseCase {
  constructor(private readonly catalogRepository: CatalogRepository) {}

  public async execute(
    request: UpdateCatalogRequest,
  ): Promise<Result<UpdateCatalogResponse, string>> {
    void request;
    return Promise.resolve(
      Result.fail<UpdateCatalogResponse, string>(
        'UpdateCatalogUseCase.execute no está implementado todavía.',
      ),
    );
  }
}
