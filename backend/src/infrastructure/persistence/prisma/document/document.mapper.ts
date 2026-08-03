import {
  Document as PrismaDocumentRecord,
  DocumentItem as PrismaDocumentItemRecord,
} from '@prisma/client';
import {
  Document,
  DocumentProps,
} from '../../../../domain/document/document.entity';
import {
  DocumentItem,
  DocumentItemProps,
} from '../../../../domain/document/document-item.entity';
import { DocumentStatus } from '../../../../domain/document/document-status.enum';
import { DocumentType } from '../../../../domain/document/document-type.enum';
import { Result } from '../../../../domain/common/result';
import { UniqueEntityID } from '../../../../domain/common/unique-entity-id';
import { Money } from '../../../../domain/shared/money.vo';

export type PrismaDocumentWithItems = PrismaDocumentRecord & {
  items: PrismaDocumentItemRecord[];
};

export interface DocumentItemPersistenceModel {
  id: string;
  catalogItemId: string;
  description: string;
  quantity: number;
  unitPriceAmount: number;
  unitPriceCurrency: string;
}

export interface DocumentPersistenceModel {
  id: string;
  clientId: string;
  templateId: string;
  type: string;
  status: string;
  currency: string;
  subtotalAmount: number;
  taxTotalAmount: number;
  discountTotalAmount: number;
  totalAmount: number;
  pdf: Uint8Array | null;
  createdAt: Date;
  updatedAt: Date;
  items: DocumentItemPersistenceModel[];
}

/**
 * Convierte entre el Aggregate Root Document (junto con su Entity interna
 * DocumentItem) y su representación persistida en Prisma. No contiene
 * lógica de negocio, únicamente transformación de datos.
 */
export class DocumentMapper {
  private constructor() {}

  public static toDomain(
    raw: PrismaDocumentWithItems,
  ): Result<Document, string> {
    const itemsResult = DocumentMapper.itemsToDomain(raw.items);
    if (itemsResult.isFailure) {
      return Result.fail<Document, string>(itemsResult.getError());
    }

    const subtotalResult = Money.create(raw.subtotalAmount, raw.currency);
    const taxTotalResult = Money.create(raw.taxTotalAmount, raw.currency);
    const discountTotalResult = Money.create(
      raw.discountTotalAmount,
      raw.currency,
    );
    const totalResult = Money.create(raw.totalAmount, raw.currency);

    const moneyResult = Result.combine<string>([
      subtotalResult,
      taxTotalResult,
      discountTotalResult,
      totalResult,
    ]);
    if (moneyResult.isFailure) {
      return Result.fail<Document, string>(moneyResult.getError());
    }

    const props: DocumentProps = {
      clientId: new UniqueEntityID(raw.clientId),
      templateId: new UniqueEntityID(raw.templateId),
      type: raw.type as DocumentType,
      status: raw.status as DocumentStatus,
      items: itemsResult.getValue(),
      subtotal: subtotalResult.getValue(),
      taxTotal: taxTotalResult.getValue(),
      discountTotal: discountTotalResult.getValue(),
      total: totalResult.getValue(),
      currency: raw.currency,
      pdf: raw.pdf,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
    };

    return Result.ok<Document, string>(
      Document.reconstitute(props, new UniqueEntityID(raw.id)),
    );
  }

  public static toPersistence(document: Document): DocumentPersistenceModel {
    return {
      id: document.id.toValue(),
      clientId: document.clientId.toValue(),
      templateId: document.templateId.toValue(),
      type: document.type,
      status: document.status,
      currency: document.currency,
      subtotalAmount: document.subtotal.amount,
      taxTotalAmount: document.taxTotal.amount,
      discountTotalAmount: document.discountTotal.amount,
      totalAmount: document.total.amount,
      pdf: document.pdf,
      createdAt: document.createdAt,
      updatedAt: document.updatedAt,
      items: document.items.map((item) =>
        DocumentMapper.itemToPersistence(item),
      ),
    };
  }

  private static itemsToDomain(
    rawItems: PrismaDocumentItemRecord[],
  ): Result<DocumentItem[], string> {
    const items: DocumentItem[] = [];

    for (const rawItem of rawItems) {
      const unitPriceResult = Money.create(
        rawItem.unitPriceAmount,
        rawItem.unitPriceCurrency,
      );
      if (unitPriceResult.isFailure) {
        return Result.fail<DocumentItem[], string>(unitPriceResult.getError());
      }

      const props: DocumentItemProps = {
        catalogItemId: new UniqueEntityID(rawItem.catalogItemId),
        description: rawItem.description,
        quantity: rawItem.quantity,
        unitPrice: unitPriceResult.getValue(),
      };

      items.push(
        DocumentItem.reconstitute(props, new UniqueEntityID(rawItem.id)),
      );
    }

    return Result.ok<DocumentItem[], string>(items);
  }

  private static itemToPersistence(
    item: DocumentItem,
  ): DocumentItemPersistenceModel {
    return {
      id: item.id.toValue(),
      catalogItemId: item.catalogItemId.toValue(),
      description: item.description,
      quantity: item.quantity,
      unitPriceAmount: item.unitPrice.amount,
      unitPriceCurrency: item.unitPrice.currency,
    };
  }
}
