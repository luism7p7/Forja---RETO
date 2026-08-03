import { Catalog } from '../../../domain/catalog/catalog.entity';
import { CatalogRepository } from '../../../domain/catalog/catalog.repository';
import { Result } from '../../../domain/common/result';

export interface ListCatalogResponse {
  catalogs: Catalog[];
}

/**
 * Caso de uso encargado de listar todos los ítems del Catálogo.
 * La lógica de negocio y persistencia se implementarán en un WO posterior.
 */
export class ListCatalogUseCase {
  constructor(private readonly catalogRepository: CatalogRepository) {}

  public async execute(): Promise<Result<ListCatalogResponse, string>> {
    return Promise.resolve(
      Result.fail<ListCatalogResponse, string>(
        'ListCatalogUseCase.execute no está implementado todavía.',
      ),
    );
  }
}
