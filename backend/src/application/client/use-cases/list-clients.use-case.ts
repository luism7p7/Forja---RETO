import { Client } from '../../../domain/client/client.entity';
import { ClientRepository } from '../../../domain/client/client.repository';
import { Result } from '../../../domain/common/result';

export interface ListClientsResponse {
  clients: Client[];
}

/**
 * Caso de uso encargado de listar todos los Clientes.
 */
export class ListClientsUseCase {
  constructor(private readonly clientRepository: ClientRepository) {}

  public async execute(): Promise<Result<ListClientsResponse, string>> {
    const clients = await this.clientRepository.findAll();

    return Result.ok<ListClientsResponse, string>({ clients });
  }
}
