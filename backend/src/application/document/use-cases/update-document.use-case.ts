import { Document } from '../../../domain/document/document.entity';
import { DocumentRepository } from '../../../domain/document/document.repository';
import { Result } from '../../../domain/common/result';
import { UniqueEntityID } from '../../../domain/common/unique-entity-id';

export interface UpdateDocumentRequest {
  id: string;
  currency?: string;
}

export interface UpdateDocumentResponse {
  document: Document;
}

/**
 * Caso de uso encargado de actualizar un Documento existente.
 */
export class UpdateDocumentUseCase {
  constructor(private readonly documentRepository: DocumentRepository) {}

  public async execute(
    request: UpdateDocumentRequest,
  ): Promise<Result<UpdateDocumentResponse, string>> {
    const document = await this.documentRepository.findById(
      new UniqueEntityID(request.id),
    );

    if (!document) {
      return Result.fail<UpdateDocumentResponse, string>(
        'Documento no encontrado.',
      );
    }

    if (request.currency !== undefined) {
      return Result.fail<UpdateDocumentResponse, string>(
        'UpdateDocumentUseCase.execute no puede actualizar la moneda con la API actual del dominio.',
      );
    }

    await this.documentRepository.save(document);

    return Result.ok<UpdateDocumentResponse, string>({ document });
  }
}
