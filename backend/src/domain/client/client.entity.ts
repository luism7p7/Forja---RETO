import { AggregateRoot } from '../common/aggregate-root';
import { Guard } from '../common/guard';
import { Result } from '../common/result';
import { UniqueEntityID } from '../common/unique-entity-id';
import { Email } from '../shared/email.vo';
import { Phone } from '../shared/phone.vo';
import { TaxId } from '../shared/tax-id.vo';

export interface ClientProps {
  name: string;
  email: Email;
  phone: Phone;
  company?: string;
  address?: string;
  taxId?: TaxId;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateClientProps {
  name: string;
  email: Email;
  phone: Phone;
  company?: string;
  address?: string;
  taxId?: TaxId;
  createdAt?: Date;
  updatedAt?: Date;
}

/**
 * Aggregate Root que representa un Cliente: la empresa o persona
 * que solicita un documento comercial.
 */
export class Client extends AggregateRoot<ClientProps> {
  private constructor(props: ClientProps, id?: UniqueEntityID) {
    super(props, id);
  }

  get name(): string {
    return this.props.name;
  }

  get email(): Email {
    return this.props.email;
  }

  get phone(): Phone {
    return this.props.phone;
  }

  get company(): string | undefined {
    return this.props.company;
  }

  get address(): string | undefined {
    return this.props.address;
  }

  get taxId(): TaxId | undefined {
    return this.props.taxId;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  public static create(
    props: CreateClientProps,
    id?: UniqueEntityID,
  ): Result<Client, string> {
    const guardResult = Guard.againstNullOrUndefinedBulk([
      { argument: props.name, argumentName: 'name' },
      { argument: props.email, argumentName: 'email' },
      { argument: props.phone, argumentName: 'phone' },
    ]);
    if (guardResult.isFailure) {
      return Result.fail<Client, string>(guardResult.getError());
    }

    const nameResult = Guard.isEmpty(props.name, 'name');
    if (nameResult.isFailure) {
      return Result.fail<Client, string>(nameResult.getError());
    }

    const now = new Date();

    const client = new Client(
      {
        name: props.name.trim(),
        email: props.email,
        phone: props.phone,
        company: props.company?.trim(),
        address: props.address?.trim(),
        taxId: props.taxId,
        createdAt: props.createdAt ?? now,
        updatedAt: props.updatedAt ?? now,
      },
      id,
    );

    return Result.ok<Client, string>(client);
  }
}
