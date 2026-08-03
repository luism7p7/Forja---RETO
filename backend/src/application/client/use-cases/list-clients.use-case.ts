import { Client } from '../../../domain/client/client.entity';
import { ClientRepository } from '../../../domain/client/client.repository';
import { Result } from '../../../domain/common/result';

export interface ListClientsResponse {
  clients: Client[];
}

/**
 * Caso de uso encargado de listar todos los Clientes.
 * La lógica de negocio y persistencia se implementarán en un WO posterior.
 */
export class ListClientsUseCase {
  constructor(private readonly clientRepository: ClientRepository) {}

  public async execute(): Promise<Result<ListClientsResponse, string>> {
    return Promise.resolve(
      Result.fail<ListClientsResponse, string>(
        'ListClientsUseCase.execute no está implementado todavía.',
      ),
    );
  }
}
