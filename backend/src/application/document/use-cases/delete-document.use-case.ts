import { DocumentRepository } from '../../../domain/document/document.repository';
import { Result } from '../../../domain/common/result';
import { UniqueEntityID } from '../../../domain/common/unique-entity-id';

export interface DeleteDocumentRequest {
  id: string;
}

/**
 * Caso de uso encargado de eliminar un Documento existente.
 */
export class DeleteDocumentUseCase {
  constructor(private readonly documentRepository: DocumentRepository) {}

  public async execute(
    request: DeleteDocumentRequest,
  ): Promise<Result<void, string>> {
    const id = new UniqueEntityID(request.id);
    const document = await this.documentRepository.findById(id);

    if (!document) {
      return Result.fail<void, string>('Documento no encontrado.');
    }

    await this.documentRepository.delete(id);

    return Result.ok<void, string>(undefined);
  }
}
