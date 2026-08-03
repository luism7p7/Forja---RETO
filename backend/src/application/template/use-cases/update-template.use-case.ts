import { Template } from '../../../domain/template/template.entity';
import { TemplateRepository } from '../../../domain/template/template.repository';
import { Result } from '../../../domain/common/result';

export interface UpdateTemplateRequest {
  id: string;
  name?: string;
  description?: string;
  content?: string;
  version?: number;
  isActive?: boolean;
}

export interface UpdateTemplateResponse {
  template: Template;
}

/**
 * Caso de uso encargado de actualizar una Plantilla existente.
 * La lógica de negocio y persistencia se implementarán en un WO posterior.
 */
export class UpdateTemplateUseCase {
  constructor(private readonly templateRepository: TemplateRepository) {}

  public async execute(
    request: UpdateTemplateRequest,
  ): Promise<Result<UpdateTemplateResponse, string>> {
    void request;
    return Promise.resolve(
      Result.fail<UpdateTemplateResponse, string>(
        'UpdateTemplateUseCase.execute no está implementado todavía.',
      ),
    );
  }
}
