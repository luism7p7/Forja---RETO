import { Client } from '../../../domain/client/client.entity';
import { ClientRepository } from '../../../domain/client/client.repository';
import { Result } from '../../../domain/common/result';
import { UniqueEntityID } from '../../../domain/common/unique-entity-id';
import { Email } from '../../../domain/shared/email.vo';
import { Phone } from '../../../domain/shared/phone.vo';
import { TaxId } from '../../../domain/shared/tax-id.vo';

export interface UpdateClientRequest {
  id: string;
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  address?: string;
  taxId?: string;
}

export interface UpdateClientResponse {
  client: Client;
}

/**
 * Caso de uso encargado de actualizar un Cliente existente.
 */
export class UpdateClientUseCase {
  constructor(private readonly clientRepository: ClientRepository) {}

  public async execute(
    request: UpdateClientRequest,
  ): Promise<Result<UpdateClientResponse, string>> {
    const existing = await this.clientRepository.findById(
      new UniqueEntityID(request.id),
    );

    if (!existing) {
      return Result.fail<UpdateClientResponse, string>(
        'Cliente no encontrado.',
      );
    }

    let email = existing.email;
    if (request.email !== undefined) {
      const emailResult = Email.create(request.email);
      if (emailResult.isFailure) {
        return Result.fail<UpdateClientResponse, string>(
          emailResult.getError(),
        );
      }
      email = emailResult.getValue();
    }

    let phone = existing.phone;
    if (request.phone !== undefined) {
      const phoneResult = Phone.create(request.phone);
      if (phoneResult.isFailure) {
        return Result.fail<UpdateClientResponse, string>(
          phoneResult.getError(),
        );
      }
      phone = phoneResult.getValue();
    }

    let taxId = existing.taxId;
    if (request.taxId !== undefined) {
      const taxIdResult = TaxId.create(request.taxId);
      if (taxIdResult.isFailure) {
        return Result.fail<UpdateClientResponse, string>(
          taxIdResult.getError(),
        );
      }
      taxId = taxIdResult.getValue();
    }

    const clientResult = Client.create(
      {
        name: request.name ?? existing.name,
        email,
        phone,
        company: request.company ?? existing.company,
        address: request.address ?? existing.address,
        taxId,
        createdAt: existing.createdAt,
      },
      existing.id,
    );
    if (clientResult.isFailure) {
      return Result.fail<UpdateClientResponse, string>(clientResult.getError());
    }

    const client = clientResult.getValue();
    await this.clientRepository.save(client);

    return Result.ok<UpdateClientResponse, string>({ client });
  }
}
