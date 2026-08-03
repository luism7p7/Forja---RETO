import { TemplateRepository } from '../../../domain/template/template.repository';
import { Result } from '../../../domain/common/result';

export interface DeleteTemplateRequest {
  id: string;
}

/**
 * Caso de uso encargado de eliminar una Plantilla existente.
 * La lógica de negocio y persistencia se implementarán en un WO posterior.
 */
export class DeleteTemplateUseCase {
  constructor(private readonly templateRepository: TemplateRepository) {}

  public async execute(
    request: DeleteTemplateRequest,
  ): Promise<Result<void, string>> {
    void request;
    return Promise.resolve(
      Result.fail<void, string>(
        'DeleteTemplateUseCase.execute no está implementado todavía.',
      ),
    );
  }
}
