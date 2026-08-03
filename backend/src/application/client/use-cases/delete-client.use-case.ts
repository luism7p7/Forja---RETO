import { ClientRepository } from '../../../domain/client/client.repository';
import { Result } from '../../../domain/common/result';
import { UniqueEntityID } from '../../../domain/common/unique-entity-id';

export interface DeleteClientRequest {
  id: string;
}

/**
 * Caso de uso encargado de eliminar un Cliente existente.
 */
export class DeleteClientUseCase {
  constructor(private readonly clientRepository: ClientRepository) {}

  public async execute(
    request: DeleteClientRequest,
  ): Promise<Result<void, string>> {
    const id = new UniqueEntityID(request.id);
    const existing = await this.clientRepository.findById(id);

    if (!existing) {
      return Result.fail<void, string>('Cliente no encontrado.');
    }

    await this.clientRepository.delete(id);

    return Result.ok<void, string>();
  }
}
