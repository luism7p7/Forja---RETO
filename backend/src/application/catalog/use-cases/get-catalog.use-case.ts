import { Catalog } from '../../../domain/catalog/catalog.entity';
import { CatalogRepository } from '../../../domain/catalog/catalog.repository';
import { Result } from '../../../domain/common/result';

export interface GetCatalogRequest {
  id: string;
}

export interface GetCatalogResponse {
  catalog: Catalog;
}

/**
 * Caso de uso encargado de obtener un ítem de Catálogo por su identificador.
 * La lógica de negocio y persistencia se implementarán en un WO posterior.
 */
export class GetCatalogUseCase {
  constructor(private readonly catalogRepository: CatalogRepository) {}

  public async execute(
    request: GetCatalogRequest,
  ): Promise<Result<GetCatalogResponse, string>> {
    void request;
    return Promise.resolve(
      Result.fail<GetCatalogResponse, string>(
        'GetCatalogUseCase.execute no está implementado todavía.',
      ),
    );
  }
}
