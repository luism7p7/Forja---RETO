import { Document } from '../../../domain/document/document.entity';
import { DocumentRepository } from '../../../domain/document/document.repository';
import { Result } from '../../../domain/common/result';
import { UniqueEntityID } from '../../../domain/common/unique-entity-id';

export interface GetDocumentRequest {
  id: string;
}

export interface GetDocumentResponse {
  document: Document;
}

/**
 * Caso de uso encargado de obtener un Documento por su identificador.
 */
export class GetDocumentUseCase {
  constructor(private readonly documentRepository: DocumentRepository) {}

  public async execute(
    request: GetDocumentRequest,
  ): Promise<Result<GetDocumentResponse, string>> {
    const document = await this.documentRepository.findById(
      new UniqueEntityID(request.id),
    );

    if (!document) {
      return Result.fail<GetDocumentResponse, string>(
        'Documento no encontrado.',
      );
    }

    return Result.ok<GetDocumentResponse, string>({ document });
  }
}
