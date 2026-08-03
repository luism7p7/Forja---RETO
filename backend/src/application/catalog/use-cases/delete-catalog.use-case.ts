import { CatalogRepository } from '../../../domain/catalog/catalog.repository';
import { Result } from '../../../domain/common/result';
import { UniqueEntityID } from '../../../domain/common/unique-entity-id';

export interface DeleteCatalogRequest {
  id: string;
}

/**
 * Caso de uso encargado de eliminar un ítem de Catálogo existente.
 */
export class DeleteCatalogUseCase {
  constructor(private readonly catalogRepository: CatalogRepository) {}

  public async execute(
    request: DeleteCatalogRequest,
  ): Promise<Result<void, string>> {
    const id = new UniqueEntityID(request.id);
    const existing = await this.catalogRepository.findById(id);

    if (!existing) {
      return Result.fail<void, string>('Ítem de catálogo no encontrado.');
    }

    await this.catalogRepository.delete(id);

    return Result.ok<void, string>();
  }
}
