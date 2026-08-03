import { TemplateRepository } from '../../../domain/template/template.repository';
import { Result } from '../../../domain/common/result';
import { UniqueEntityID } from '../../../domain/common/unique-entity-id';

export interface DeleteTemplateRequest {
  id: string;
}

/**
 * Caso de uso encargado de eliminar una Plantilla existente.
 */
export class DeleteTemplateUseCase {
  constructor(private readonly templateRepository: TemplateRepository) {}

  public async execute(
    request: DeleteTemplateRequest,
  ): Promise<Result<void, string>> {
    const id = new UniqueEntityID(request.id);
    const existing = await this.templateRepository.findById(id);

    if (!existing) {
      return Result.fail<void, string>('Plantilla no encontrada.');
    }

    await this.templateRepository.delete(id);

    return Result.ok<void, string>();
  }
}
