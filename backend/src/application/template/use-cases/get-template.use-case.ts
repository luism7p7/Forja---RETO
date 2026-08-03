import { Template } from '../../../domain/template/template.entity';
import { TemplateRepository } from '../../../domain/template/template.repository';
import { Result } from '../../../domain/common/result';

export interface GetTemplateRequest {
  id: string;
}

export interface GetTemplateResponse {
  template: Template;
}

/**
 * Caso de uso encargado de obtener una Plantilla por su identificador.
 * La lógica de negocio y persistencia se implementarán en un WO posterior.
 */
export class GetTemplateUseCase {
  constructor(private readonly templateRepository: TemplateRepository) {}

  public async execute(
    request: GetTemplateRequest,
  ): Promise<Result<GetTemplateResponse, string>> {
    void request;
    return Promise.resolve(
      Result.fail<GetTemplateResponse, string>(
        'GetTemplateUseCase.execute no está implementado todavía.',
      ),
    );
  }
}
