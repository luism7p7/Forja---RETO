import { Catalog } from '../../../domain/catalog/catalog.entity';
import { CatalogRepository } from '../../../domain/catalog/catalog.repository';
import { Result } from '../../../domain/common/result';
import { UniqueEntityID } from '../../../domain/common/unique-entity-id';

export interface GetCatalogRequest {
  id: string;
}

export interface GetCatalogResponse {
  catalog: Catalog;
}

/**
 * Caso de uso encargado de obtener un ítem de Catálogo por su identificador.
 */
export class GetCatalogUseCase {
  constructor(private readonly catalogRepository: CatalogRepository) {}

  public async execute(
    request: GetCatalogRequest,
  ): Promise<Result<GetCatalogResponse, string>> {
    const catalog = await this.catalogRepository.findById(
      new UniqueEntityID(request.id),
    );

    if (!catalog) {
      return Result.fail<GetCatalogResponse, string>(
        'Ítem de catálogo no encontrado.',
      );
    }

    return Result.ok<GetCatalogResponse, string>({ catalog });
  }
}
