import { Catalog } from '../../../domain/catalog/catalog.entity';
import { CatalogRepository } from '../../../domain/catalog/catalog.repository';
import { Result } from '../../../domain/common/result';

export interface ListCatalogResponse {
  catalogs: Catalog[];
}

/**
 * Caso de uso encargado de listar todos los ítems del Catálogo.
 */
export class ListCatalogUseCase {
  constructor(private readonly catalogRepository: CatalogRepository) {}

  public async execute(): Promise<Result<ListCatalogResponse, string>> {
    const catalogs = await this.catalogRepository.findAll();

    return Result.ok<ListCatalogResponse, string>({ catalogs });
  }
}
