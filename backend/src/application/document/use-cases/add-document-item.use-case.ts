import { Document } from '../../../domain/document/document.entity';
import { DocumentRepository } from '../../../domain/document/document.repository';
import { CatalogRepository } from '../../../domain/catalog/catalog.repository';
import { Result } from '../../../domain/common/result';
import { UniqueEntityID } from '../../../domain/common/unique-entity-id';
import { Money } from '../../../domain/shared/money.vo';

export interface AddDocumentItemRequest {
  documentId: string;
  catalogItemId: string;
  description: string;
  unitPrice: number;
  quantity: number;
}

export interface AddDocumentItemResponse {
  document: Document;
}

/**
 * Caso de uso encargado de agregar un ítem a un Documento existente.
 */
export class AddDocumentItemUseCase {
  constructor(
    private readonly documentRepository: DocumentRepository,
    private readonly catalogRepository: CatalogRepository,
  ) {}

  public async execute(
    request: AddDocumentItemRequest,
  ): Promise<Result<AddDocumentItemResponse, string>> {
    const document = await this.documentRepository.findById(
      new UniqueEntityID(request.documentId),
    );

    if (!document) {
      return Result.fail<AddDocumentItemResponse, string>(
        'Documento no encontrado.',
      );
    }

    const catalogItem = await this.catalogRepository.findById(
      new UniqueEntityID(request.catalogItemId),
    );

    if (!catalogItem) {
      return Result.fail<AddDocumentItemResponse, string>(
        'Ítem de catálogo no encontrado.',
      );
    }

    const unitPriceResult = Money.create(request.unitPrice, document.currency);
    if (unitPriceResult.isFailure) {
      return Result.fail<AddDocumentItemResponse, string>(
        unitPriceResult.getError(),
      );
    }

    const addItemResult = document.addItem({
      catalogItemId: new UniqueEntityID(request.catalogItemId),
      description: request.description,
      quantity: request.quantity,
      unitPrice: unitPriceResult.getValue(),
    });

    if (addItemResult.isFailure) {
      return Result.fail<AddDocumentItemResponse, string>(
        addItemResult.getError(),
      );
    }

    await this.documentRepository.save(document);

    return Result.ok<AddDocumentItemResponse, string>({ document });
  }
}
