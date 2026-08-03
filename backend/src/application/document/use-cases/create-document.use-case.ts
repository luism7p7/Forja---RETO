import { Document } from '../../../domain/document/document.entity';
import { DocumentRepository } from '../../../domain/document/document.repository';
import { DocumentType } from '../../../domain/document/document-type.enum';
import { ClientRepository } from '../../../domain/client/client.repository';
import { TemplateRepository } from '../../../domain/template/template.repository';
import { Result } from '../../../domain/common/result';
import { UniqueEntityID } from '../../../domain/common/unique-entity-id';

export interface CreateDocumentRequest {
  clientId: string;
  templateId: string;
  type: DocumentType;
  currency?: string;
}

export interface CreateDocumentResponse {
  document: Document;
}

/**
 * Caso de uso encargado de crear un nuevo Documento.
 */
export class CreateDocumentUseCase {
  constructor(
    private readonly documentRepository: DocumentRepository,
    private readonly clientRepository: ClientRepository,
    private readonly templateRepository: TemplateRepository,
  ) {}

  public async execute(
    request: CreateDocumentRequest,
  ): Promise<Result<CreateDocumentResponse, string>> {
    const client = await this.clientRepository.findById(
      new UniqueEntityID(request.clientId),
    );

    if (!client) {
      return Result.fail<CreateDocumentResponse, string>(
        'Cliente no encontrado.',
      );
    }

    const template = await this.templateRepository.findById(
      new UniqueEntityID(request.templateId),
    );

    if (!template) {
      return Result.fail<CreateDocumentResponse, string>(
        'Plantilla no encontrada.',
      );
    }

    const documentResult = Document.create({
      clientId: new UniqueEntityID(request.clientId),
      templateId: new UniqueEntityID(request.templateId),
      type: request.type,
      currency: request.currency,
    });
    if (documentResult.isFailure) {
      return Result.fail<CreateDocumentResponse, string>(
        documentResult.getError(),
      );
    }

    const document = documentResult.getValue();
    await this.documentRepository.save(document);

    return Result.ok<CreateDocumentResponse, string>({ document });
  }
}
