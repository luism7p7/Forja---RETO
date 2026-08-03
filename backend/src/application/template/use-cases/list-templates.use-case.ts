import { Template } from '../../../domain/template/template.entity';
import { TemplateRepository } from '../../../domain/template/template.repository';
import { Result } from '../../../domain/common/result';

export interface ListTemplatesResponse {
  templates: Template[];
}

/**
 * Caso de uso encargado de listar todas las Plantillas.
 */
export class ListTemplatesUseCase {
  constructor(private readonly templateRepository: TemplateRepository) {}

  public async execute(): Promise<Result<ListTemplatesResponse, string>> {
    const templates = await this.templateRepository.findAll();

    return Result.ok<ListTemplatesResponse, string>({ templates });
  }
}
