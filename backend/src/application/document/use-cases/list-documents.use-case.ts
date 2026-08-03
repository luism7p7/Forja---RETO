import { Document } from '../../../domain/document/document.entity';
import { DocumentRepository } from '../../../domain/document/document.repository';
import { Result } from '../../../domain/common/result';

export interface ListDocumentsResponse {
  documents: Document[];
}

/**
 * Caso de uso encargado de listar todos los Documentos.
 */
export class ListDocumentsUseCase {
  constructor(private readonly documentRepository: DocumentRepository) {}

  public async execute(): Promise<Result<ListDocumentsResponse, string>> {
    const documents = await this.documentRepository.findAll();

    return Result.ok<ListDocumentsResponse, string>({ documents });
  }
}
