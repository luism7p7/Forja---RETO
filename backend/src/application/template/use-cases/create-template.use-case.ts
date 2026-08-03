import { Template } from '../../../domain/template/template.entity';
import { TemplateRepository } from '../../../domain/template/template.repository';
import { Result } from '../../../domain/common/result';

export interface CreateTemplateRequest {
  name: string;
  description: string;
  content: string;
  version?: number;
  isActive?: boolean;
}

export interface CreateTemplateResponse {
  template: Template;
}

/**
 * Caso de uso encargado de crear una nueva Plantilla.
 * La lógica de negocio y persistencia se implementarán en un WO posterior.
 */
export class CreateTemplateUseCase {
  constructor(private readonly templateRepository: TemplateRepository) {}

  public async execute(
    request: CreateTemplateRequest,
  ): Promise<Result<CreateTemplateResponse, string>> {
    void request;
    return Promise.resolve(
      Result.fail<CreateTemplateResponse, string>(
        'CreateTemplateUseCase.execute no está implementado todavía.',
      ),
    );
  }
}
