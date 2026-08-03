import { Client } from '../../../domain/client/client.entity';
import { ClientRepository } from '../../../domain/client/client.repository';
import { Result } from '../../../domain/common/result';

export interface GetClientRequest {
  id: string;
}

export interface GetClientResponse {
  client: Client;
}

/**
 * Caso de uso encargado de obtener un Cliente por su identificador.
 * La lógica de negocio y persistencia se implementarán en un WO posterior.
 */
export class GetClientUseCase {
  constructor(private readonly clientRepository: ClientRepository) {}

  public async execute(
    request: GetClientRequest,
  ): Promise<Result<GetClientResponse, string>> {
    void request;
    return Promise.resolve(
      Result.fail<GetClientResponse, string>(
        'GetClientUseCase.execute no está implementado todavía.',
      ),
    );
  }
}
