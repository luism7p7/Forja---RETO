import { Template } from '../../../domain/template/template.entity';
import { TemplateRepository } from '../../../domain/template/template.repository';
import { Result } from '../../../domain/common/result';

export interface ListTemplatesResponse {
  templates: Template[];
}

/**
 * Caso de uso encargado de listar todas las Plantillas.
 * La lógica de negocio y persistencia se implementarán en un WO posterior.
 */
export class ListTemplatesUseCase {
  constructor(private readonly templateRepository: TemplateRepository) {}

  public async execute(): Promise<Result<ListTemplatesResponse, string>> {
    return Promise.resolve(
      Result.fail<ListTemplatesResponse, string>(
        'ListTemplatesUseCase.execute no está implementado todavía.',
      ),
    );
  }
}
