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
 */
export class CreateTemplateUseCase {
  constructor(private readonly templateRepository: TemplateRepository) {}

  public async execute(
    request: CreateTemplateRequest,
  ): Promise<Result<CreateTemplateResponse, string>> {
    const templateResult = Template.create({
      name: request.name,
      description: request.description,
      content: request.content,
      version: request.version,
      isActive: request.isActive,
    });
    if (templateResult.isFailure) {
      return Result.fail<CreateTemplateResponse, string>(
        templateResult.getError(),
      );
    }

    const template = templateResult.getValue();
    await this.templateRepository.save(template);

    return Result.ok<CreateTemplateResponse, string>({ template });
  }
}
