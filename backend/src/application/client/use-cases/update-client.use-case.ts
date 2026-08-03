import { Client } from '../../../domain/client/client.entity';
import { ClientRepository } from '../../../domain/client/client.repository';
import { Result } from '../../../domain/common/result';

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
 * La lógica de negocio y persistencia se implementarán en un WO posterior.
 */
export class UpdateClientUseCase {
  constructor(private readonly clientRepository: ClientRepository) {}

  public async execute(
    request: UpdateClientRequest,
  ): Promise<Result<UpdateClientResponse, string>> {
    void request;
    return Promise.resolve(
      Result.fail<UpdateClientResponse, string>(
        'UpdateClientUseCase.execute no está implementado todavía.',
      ),
    );
  }
}
