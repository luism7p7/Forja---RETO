import { CatalogRepository } from '../../../domain/catalog/catalog.repository';
import { Result } from '../../../domain/common/result';

export interface DeleteCatalogRequest {
  id: string;
}

/**
 * Caso de uso encargado de eliminar un ítem de Catálogo existente.
 * La lógica de negocio y persistencia se implementarán en un WO posterior.
 */
export class DeleteCatalogUseCase {
  constructor(private readonly catalogRepository: CatalogRepository) {}

  public async execute(
    request: DeleteCatalogRequest,
  ): Promise<Result<void, string>> {
    void request;
    return Promise.resolve(
      Result.fail<void, string>(
        'DeleteCatalogUseCase.execute no está implementado todavía.',
      ),
    );
  }
}
