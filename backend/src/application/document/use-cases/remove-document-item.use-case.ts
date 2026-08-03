import { Document } from '../../../domain/document/document.entity';
import { DocumentRepository } from '../../../domain/document/document.repository';
import { Result } from '../../../domain/common/result';
import { UniqueEntityID } from '../../../domain/common/unique-entity-id';

export interface RemoveDocumentItemRequest {
  documentId: string;
  itemId: string;
}

export interface RemoveDocumentItemResponse {
  document: Document;
}

/**
 * Caso de uso encargado de eliminar un ítem de un Documento existente.
 */
export class RemoveDocumentItemUseCase {
  constructor(private readonly documentRepository: DocumentRepository) {}

  public async execute(
    request: RemoveDocumentItemRequest,
  ): Promise<Result<RemoveDocumentItemResponse, string>> {
    const document = await this.documentRepository.findById(
      new UniqueEntityID(request.documentId),
    );

    if (!document) {
      return Result.fail<RemoveDocumentItemResponse, string>(
        'Documento no encontrado.',
      );
    }

    const removeItemResult = document.removeItem(
      new UniqueEntityID(request.itemId),
    );

    if (removeItemResult.isFailure) {
      return Result.fail<RemoveDocumentItemResponse, string>(
        removeItemResult.getError(),
      );
    }

    await this.documentRepository.save(document);

    return Result.ok<RemoveDocumentItemResponse, string>({ document });
  }
}
