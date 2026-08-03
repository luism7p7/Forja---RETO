import { Document } from '../../../domain/document/document.entity';
import { DocumentRepository } from '../../../domain/document/document.repository';
import { Result } from '../../../domain/common/result';
import { UniqueEntityID } from '../../../domain/common/unique-entity-id';

export interface UpdateDocumentItemQuantityRequest {
  documentId: string;
  itemId: string;
  quantity: number;
}

export interface UpdateDocumentItemQuantityResponse {
  document: Document;
}

/**
 * Caso de uso encargado de actualizar la cantidad de un ítem de un
 * Documento existente.
 */
export class UpdateDocumentItemQuantityUseCase {
  constructor(private readonly documentRepository: DocumentRepository) {}

  public async execute(
    request: UpdateDocumentItemQuantityRequest,
  ): Promise<Result<UpdateDocumentItemQuantityResponse, string>> {
    const document = await this.documentRepository.findById(
      new UniqueEntityID(request.documentId),
    );

    if (!document) {
      return Result.fail<UpdateDocumentItemQuantityResponse, string>(
        'Documento no encontrado.',
      );
    }

    const updateResult = document.updateItemQuantity(
      new UniqueEntityID(request.itemId),
      request.quantity,
    );

    if (updateResult.isFailure) {
      return Result.fail<UpdateDocumentItemQuantityResponse, string>(
        updateResult.getError(),
      );
    }

    await this.documentRepository.save(document);

    return Result.ok<UpdateDocumentItemQuantityResponse, string>({
      document,
    });
  }
}
