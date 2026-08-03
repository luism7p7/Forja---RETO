import { Client as PrismaClientRecord } from '@prisma/client';
import { Client } from '../../../../domain/client/client.entity';
import { Result } from '../../../../domain/common/result';
import { UniqueEntityID } from '../../../../domain/common/unique-entity-id';
import { Email } from '../../../../domain/shared/email.vo';
import { Phone } from '../../../../domain/shared/phone.vo';
import { TaxId } from '../../../../domain/shared/tax-id.vo';

export interface ClientPersistenceModel {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string | null;
  address: string | null;
  taxId: string | null;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Convierte entre la Entity de dominio Client y su representación
 * persistida en Prisma. No contiene reglas de negocio.
 */
export class ClientMapper {
  private constructor() {}

  public static toDomain(raw: PrismaClientRecord): Result<Client, string> {
    const emailResult = Email.create(raw.email);
    if (emailResult.isFailure) {
      return Result.fail<Client, string>(emailResult.getError());
    }

    const phoneResult = Phone.create(raw.phone);
    if (phoneResult.isFailure) {
      return Result.fail<Client, string>(phoneResult.getError());
    }

    let taxId: TaxId | undefined;
    if (raw.taxId) {
      const taxIdResult = TaxId.create(raw.taxId);
      if (taxIdResult.isFailure) {
        return Result.fail<Client, string>(taxIdResult.getError());
      }
      taxId = taxIdResult.getValue();
    }

    return Client.create(
      {
        name: raw.name,
        email: emailResult.getValue(),
        phone: phoneResult.getValue(),
        company: raw.company ?? undefined,
        address: raw.address ?? undefined,
        taxId,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
      },
      new UniqueEntityID(raw.id),
    );
  }

  public static toPersistence(client: Client): ClientPersistenceModel {
    return {
      id: client.id.toValue(),
      name: client.name,
      email: client.email.value,
      phone: client.phone.value,
      company: client.company ?? null,
      address: client.address ?? null,
      taxId: client.taxId?.value ?? null,
      createdAt: client.createdAt,
      updatedAt: client.updatedAt,
    };
  }
}
