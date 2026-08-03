import { Client } from '../../../domain/client/client.entity';
import { ClientRepository } from '../../../domain/client/client.repository';
import { Result } from '../../../domain/common/result';
import { Email } from '../../../domain/shared/email.vo';
import { Phone } from '../../../domain/shared/phone.vo';
import { TaxId } from '../../../domain/shared/tax-id.vo';

export interface CreateClientRequest {
  name: string;
  email: string;
  phone: string;
  company?: string;
  address?: string;
  taxId?: string;
}

export interface CreateClientResponse {
  client: Client;
}

/**
 * Caso de uso encargado de crear un nuevo Cliente.
 */
export class CreateClientUseCase {
  constructor(private readonly clientRepository: ClientRepository) {}

  public async execute(
    request: CreateClientRequest,
  ): Promise<Result<CreateClientResponse, string>> {
    const emailResult = Email.create(request.email);
    if (emailResult.isFailure) {
      return Result.fail<CreateClientResponse, string>(emailResult.getError());
    }

    const phoneResult = Phone.create(request.phone);
    if (phoneResult.isFailure) {
      return Result.fail<CreateClientResponse, string>(phoneResult.getError());
    }

    let taxId: TaxId | undefined;
    if (request.taxId) {
      const taxIdResult = TaxId.create(request.taxId);
      if (taxIdResult.isFailure) {
        return Result.fail<CreateClientResponse, string>(
          taxIdResult.getError(),
        );
      }
      taxId = taxIdResult.getValue();
    }

    const clientResult = Client.create({
      name: request.name,
      email: emailResult.getValue(),
      phone: phoneResult.getValue(),
      company: request.company,
      address: request.address,
      taxId,
    });
    if (clientResult.isFailure) {
      return Result.fail<CreateClientResponse, string>(clientResult.getError());
    }

    const client = clientResult.getValue();
    await this.clientRepository.save(client);

    return Result.ok<CreateClientResponse, string>({ client });
  }
}
