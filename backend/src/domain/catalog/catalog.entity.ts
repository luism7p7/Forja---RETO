import { AggregateRoot } from '../common/aggregate-root';
import { Guard } from '../common/guard';
import { Result } from '../common/result';
import { UniqueEntityID } from '../common/unique-entity-id';
import { Money } from '../shared/money.vo';

export interface CatalogProps {
  name: string;
  description: string;
  price: Money;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateCatalogProps {
  name: string;
  description: string;
  price: Money;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

/**
 * Aggregate Root que representa un ítem del Catálogo: un producto o
 * servicio ofrecido que puede incluirse en un documento comercial.
 */
export class Catalog extends AggregateRoot<CatalogProps> {
  private constructor(props: CatalogProps, id?: UniqueEntityID) {
    super(props, id);
  }

  get name(): string {
    return this.props.name;
  }

  get description(): string {
    return this.props.description;
  }

  get price(): Money {
    return this.props.price;
  }

  get isActive(): boolean {
    return this.props.isActive;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  public static create(
    props: CreateCatalogProps,
    id?: UniqueEntityID,
  ): Result<Catalog, string> {
    const guardResult = Guard.againstNullOrUndefinedBulk([
      { argument: props.name, argumentName: 'name' },
      { argument: props.description, argumentName: 'description' },
      { argument: props.price, argumentName: 'price' },
    ]);
    if (guardResult.isFailure) {
      return Result.fail<Catalog, string>(guardResult.getError());
    }

    const nameResult = Guard.isEmpty(props.name, 'name');
    if (nameResult.isFailure) {
      return Result.fail<Catalog, string>(nameResult.getError());
    }

    const now = new Date();

    const catalog = new Catalog(
      {
        name: props.name.trim(),
        description: props.description.trim(),
        price: props.price,
        isActive: props.isActive ?? true,
        createdAt: props.createdAt ?? now,
        updatedAt: props.updatedAt ?? now,
      },
      id,
    );

    return Result.ok<Catalog, string>(catalog);
  }
}
