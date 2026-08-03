import { Template } from '../../../domain/template/template.entity';
import { TemplateRepository } from '../../../domain/template/template.repository';
import { Result } from '../../../domain/common/result';
import { UniqueEntityID } from '../../../domain/common/unique-entity-id';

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
 */
export class UpdateTemplateUseCase {
  constructor(private readonly templateRepository: TemplateRepository) {}

  public async execute(
    request: UpdateTemplateRequest,
  ): Promise<Result<UpdateTemplateResponse, string>> {
    const existing = await this.templateRepository.findById(
      new UniqueEntityID(request.id),
    );

    if (!existing) {
      return Result.fail<UpdateTemplateResponse, string>(
        'Plantilla no encontrada.',
      );
    }

    const templateResult = Template.create(
      {
        name: request.name ?? existing.name,
        description: request.description ?? existing.description,
        content: request.content ?? existing.content,
        version: request.version ?? existing.version,
        isActive: request.isActive ?? existing.isActive,
        createdAt: existing.createdAt,
      },
      existing.id,
    );
    if (templateResult.isFailure) {
      return Result.fail<UpdateTemplateResponse, string>(
        templateResult.getError(),
      );
    }

    const template = templateResult.getValue();
    await this.templateRepository.save(template);

    return Result.ok<UpdateTemplateResponse, string>({ template });
  }
}
