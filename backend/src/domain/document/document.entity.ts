import { AggregateRoot } from '../common/aggregate-root';
import { Guard } from '../common/guard';
import { Result } from '../common/result';
import { UniqueEntityID } from '../common/unique-entity-id';
import { Money } from '../shared/money.vo';
import { CreateDocumentItemProps, DocumentItem } from './document-item.entity';
import { DocumentStatus } from './document-status.enum';
import { DocumentType } from './document-type.enum';

export interface DocumentProps {
  clientId: UniqueEntityID;
  templateId: UniqueEntityID;
  type: DocumentType;
  status: DocumentStatus;
  items: DocumentItem[];
  subtotal: Money;
  taxTotal: Money;
  discountTotal: Money;
  total: Money;
  currency: string;
  pdf: Uint8Array | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateDocumentProps {
  clientId: UniqueEntityID;
  templateId: UniqueEntityID;
  type: DocumentType;
  currency?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

/**
 * Aggregate Root que representa un Documento comercial (cotización,
 * propuesta, ficha técnica o licitación). Referencia a Client y Template
 * únicamente por id, y compone internamente sus DocumentItem, cuyos
 * totales financieros se derivan y encapsulan dentro del propio agregado.
 */
export class Document extends AggregateRoot<DocumentProps> {
  private constructor(props: DocumentProps, id?: UniqueEntityID) {
    super(props, id);
  }

  get clientId(): UniqueEntityID {
    return this.props.clientId;
  }

  get templateId(): UniqueEntityID {
    return this.props.templateId;
  }

  get type(): DocumentType {
    return this.props.type;
  }

  get status(): DocumentStatus {
    return this.props.status;
  }

  get items(): ReadonlyArray<DocumentItem> {
    return [...this.props.items];
  }

  get subtotal(): Money {
    return this.props.subtotal;
  }

  get taxTotal(): Money {
    return this.props.taxTotal;
  }

  get discountTotal(): Money {
    return this.props.discountTotal;
  }

  get total(): Money {
    return this.props.total;
  }

  get currency(): string {
    return this.props.currency;
  }

  get pdf(): Uint8Array | null {
    return this.props.pdf;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  public addItem(props: CreateDocumentItemProps): Result<void, string> {
    if (this.props.status !== DocumentStatus.DRAFT) {
      return Result.fail<void, string>(
        'Solo se pueden agregar ítems a un documento en estado DRAFT.',
      );
    }

    if (props.unitPrice.currency !== this.props.currency) {
      return Result.fail<void, string>(
        'La moneda del ítem debe coincidir con la moneda del documento.',
      );
    }

    const itemResult = DocumentItem.create(props);
    if (itemResult.isFailure) {
      return Result.fail<void, string>(itemResult.getError());
    }

    this.props.items.push(itemResult.getValue());
    this.recalculateTotals();

    return Result.ok<void, string>();
  }

  public removeItem(itemId: UniqueEntityID): Result<void, string> {
    if (this.props.status !== DocumentStatus.DRAFT) {
      return Result.fail<void, string>(
        'Solo se pueden eliminar ítems de un documento en estado DRAFT.',
      );
    }

    const itemIndex = this.props.items.findIndex((item) =>
      item.id.equals(itemId),
    );
    if (itemIndex === -1) {
      return Result.fail<void, string>(
        'El ítem indicado no pertenece a este documento.',
      );
    }

    this.props.items.splice(itemIndex, 1);
    this.recalculateTotals();

    return Result.ok<void, string>();
  }

  public updateItemQuantity(
    itemId: UniqueEntityID,
    quantity: number,
  ): Result<void, string> {
    if (this.props.status !== DocumentStatus.DRAFT) {
      return Result.fail<void, string>(
        'Solo se puede modificar la cantidad de un ítem en un documento en estado DRAFT.',
      );
    }

    const item = this.props.items.find((current) => current.id.equals(itemId));
    if (!item) {
      return Result.fail<void, string>(
        'El ítem indicado no pertenece a este documento.',
      );
    }

    const updateResult = item.updateQuantity(quantity);
    if (updateResult.isFailure) {
      return Result.fail<void, string>(updateResult.getError());
    }

    this.recalculateTotals();

    return Result.ok<void, string>();
  }

  public markAsGenerated(): Result<void, string> {
    if (this.props.status !== DocumentStatus.DRAFT) {
      return Result.fail<void, string>(
        'Solo un documento en estado DRAFT puede marcarse como GENERATED.',
      );
    }

    if (this.props.items.length === 0) {
      return Result.fail<void, string>(
        'El documento debe tener al menos un ítem para poder generarse.',
      );
    }

    this.props.status = DocumentStatus.GENERATED;
    this.props.updatedAt = new Date();

    return Result.ok<void, string>();
  }

  public markAsExported(): Result<void, string> {
    if (this.props.status !== DocumentStatus.GENERATED) {
      return Result.fail<void, string>(
        'Solo un documento en estado GENERATED puede marcarse como EXPORTED.',
      );
    }

    this.props.status = DocumentStatus.EXPORTED;
    this.props.updatedAt = new Date();

    return Result.ok<void, string>();
  }

  public markAsSent(): Result<void, string> {
    if (this.props.status !== DocumentStatus.EXPORTED) {
      return Result.fail<void, string>(
        'Solo un documento en estado EXPORTED puede marcarse como SENT.',
      );
    }

    this.props.status = DocumentStatus.SENT;
    this.props.updatedAt = new Date();

    return Result.ok<void, string>();
  }

  public setPdf(pdf: Uint8Array): void {
    this.props.pdf = pdf;
  }

  public archive(): Result<void, string> {
    if (this.props.status === DocumentStatus.ARCHIVED) {
      return Result.fail<void, string>(
        'El documento ya se encuentra archivado.',
      );
    }

    this.props.status = DocumentStatus.ARCHIVED;
    this.props.updatedAt = new Date();

    return Result.ok<void, string>();
  }

  private recalculateTotals(): void {
    let subtotal = Money.create(0, this.props.currency).getValue();
    for (const item of this.props.items) {
      subtotal = subtotal.add(item.subtotal).getValue();
    }

    this.props.subtotal = subtotal;
    this.props.total = subtotal
      .add(this.props.taxTotal)
      .getValue()
      .add(this.props.discountTotal)
      .getValue();
    this.props.updatedAt = new Date();
  }

  public static create(
    props: CreateDocumentProps,
    id?: UniqueEntityID,
  ): Result<Document, string> {
    const guardResult = Guard.againstNullOrUndefinedBulk([
      { argument: props.clientId, argumentName: 'clientId' },
      { argument: props.templateId, argumentName: 'templateId' },
      { argument: props.type, argumentName: 'type' },
    ]);
    if (guardResult.isFailure) {
      return Result.fail<Document, string>(guardResult.getError());
    }

    const currency = props.currency?.trim().toUpperCase() ?? 'USD';

    const zeroResult = Money.create(0, currency);
    if (zeroResult.isFailure) {
      return Result.fail<Document, string>(zeroResult.getError());
    }
    const zero = zeroResult.getValue();

    const now = new Date();

    const document = new Document(
      {
        clientId: props.clientId,
        templateId: props.templateId,
        type: props.type,
        status: DocumentStatus.DRAFT,
        items: [],
        subtotal: zero,
        taxTotal: zero,
        discountTotal: zero,
        total: zero,
        currency,
        pdf: null,
        createdAt: props.createdAt ?? now,
        updatedAt: props.updatedAt ?? now,
      },
      id,
    );

    return Result.ok<Document, string>(document);
  }

  /**
   * Reconstruye un Document a partir de un estado ya persistido y
   * validado, preservando su identidad, estado, ítems y timestamps
   * originales. A diferencia de create(), no vuelve a ejecutar las
   * validaciones de invariantes ni recalcula los totales: está reservado
   * para uso exclusivo de los Mapper de la capa Infrastructure.
   */
  public static reconstitute(
    props: DocumentProps,
    id: UniqueEntityID,
  ): Document {
    return new Document(props, id);
  }
}
