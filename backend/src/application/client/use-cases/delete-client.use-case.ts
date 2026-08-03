import { ClientRepository } from '../../../domain/client/client.repository';
import { Result } from '../../../domain/common/result';

export interface DeleteClientRequest {
  id: string;
}

/**
 * Caso de uso encargado de eliminar un Cliente existente.
 * La lógica de negocio y persistencia se implementarán en un WO posterior.
 */
export class DeleteClientUseCase {
  constructor(private readonly clientRepository: ClientRepository) {}

  public async execute(
    request: DeleteClientRequest,
  ): Promise<Result<void, string>> {
    void request;
    return Promise.resolve(
      Result.fail<void, string>(
        'DeleteClientUseCase.execute no está implementado todavía.',
      ),
    );
  }
}
