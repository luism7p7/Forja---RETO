import { Entity } from '../common/entity';
import { Guard } from '../common/guard';
import { Result } from '../common/result';
import { UniqueEntityID } from '../common/unique-entity-id';
import { Money } from '../shared/money.vo';

export interface DocumentItemProps {
  catalogItemId: UniqueEntityID;
  description: string;
  quantity: number;
  unitPrice: Money;
}

export interface CreateDocumentItemProps {
  catalogItemId: UniqueEntityID;
  description: string;
  quantity: number;
  unitPrice: Money;
}

/**
 * Entity interna del Aggregate Root Document. Representa una línea del
 * documento con una copia (snapshot) de la descripción y el precio tomados
 * del Catálogo en el momento de creación, para preservar la trazabilidad
 * histórica aunque el ítem de Catálogo cambie con posterioridad.
 */
export class DocumentItem extends Entity<DocumentItemProps> {
  private constructor(props: DocumentItemProps, id?: UniqueEntityID) {
    super(props, id);
  }

  get catalogItemId(): UniqueEntityID {
    return this.props.catalogItemId;
  }

  get description(): string {
    return this.props.description;
  }

  get quantity(): number {
    return this.props.quantity;
  }

  get unitPrice(): Money {
    return this.props.unitPrice;
  }

  get subtotal(): Money {
    return Money.create(
      this.quantity * this.unitPrice.amount,
      this.unitPrice.currency,
    ).getValue();
  }

  public updateQuantity(quantity: number): Result<void, string> {
    const quantityResult = Guard.greaterThan(quantity, 0, 'quantity');
    if (quantityResult.isFailure) {
      return Result.fail<void, string>(quantityResult.getError());
    }

    this.props.quantity = quantity;
    return Result.ok<void, string>();
  }

  public static create(
    props: CreateDocumentItemProps,
    id?: UniqueEntityID,
  ): Result<DocumentItem, string> {
    const guardResult = Guard.againstNullOrUndefinedBulk([
      { argument: props.catalogItemId, argumentName: 'catalogItemId' },
      { argument: props.description, argumentName: 'description' },
      { argument: props.quantity, argumentName: 'quantity' },
      { argument: props.unitPrice, argumentName: 'unitPrice' },
    ]);
    if (guardResult.isFailure) {
      return Result.fail<DocumentItem, string>(guardResult.getError());
    }

    const descriptionResult = Guard.isEmpty(props.description, 'description');
    if (descriptionResult.isFailure) {
      return Result.fail<DocumentItem, string>(descriptionResult.getError());
    }

    const quantityResult = Guard.greaterThan(props.quantity, 0, 'quantity');
    if (quantityResult.isFailure) {
      return Result.fail<DocumentItem, string>(quantityResult.getError());
    }

    const documentItem = new DocumentItem(
      {
        catalogItemId: props.catalogItemId,
        description: props.description.trim(),
        quantity: props.quantity,
        unitPrice: props.unitPrice,
      },
      id,
    );

    return Result.ok<DocumentItem, string>(documentItem);
  }

  /**
   * Reconstruye un DocumentItem a partir de un estado ya persistido y
   * validado, preservando su identidad original. A diferencia de create(),
   * no vuelve a ejecutar las validaciones de invariantes: está reservado
   * para uso exclusivo de los Mapper de la capa Infrastructure.
   */
  public static reconstitute(
    props: DocumentItemProps,
    id: UniqueEntityID,
  ): DocumentItem {
    return new DocumentItem(props, id);
  }
}
