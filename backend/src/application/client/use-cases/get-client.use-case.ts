import { Client } from '../../../domain/client/client.entity';
import { ClientRepository } from '../../../domain/client/client.repository';
import { Result } from '../../../domain/common/result';
import { UniqueEntityID } from '../../../domain/common/unique-entity-id';

export interface GetClientRequest {
  id: string;
}

export interface GetClientResponse {
  client: Client;
}

/**
 * Caso de uso encargado de obtener un Cliente por su identificador.
 */
export class GetClientUseCase {
  constructor(private readonly clientRepository: ClientRepository) {}

  public async execute(
    request: GetClientRequest,
  ): Promise<Result<GetClientResponse, string>> {
    const client = await this.clientRepository.findById(
      new UniqueEntityID(request.id),
    );

    if (!client) {
      return Result.fail<GetClientResponse, string>('Cliente no encontrado.');
    }

    return Result.ok<GetClientResponse, string>({ client });
  }
}
