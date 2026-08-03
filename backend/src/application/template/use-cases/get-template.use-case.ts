import { Template } from '../../../domain/template/template.entity';
import { TemplateRepository } from '../../../domain/template/template.repository';
import { Result } from '../../../domain/common/result';
import { UniqueEntityID } from '../../../domain/common/unique-entity-id';

export interface GetTemplateRequest {
  id: string;
}

export interface GetTemplateResponse {
  template: Template;
}

/**
 * Caso de uso encargado de obtener una Plantilla por su identificador.
 */
export class GetTemplateUseCase {
  constructor(private readonly templateRepository: TemplateRepository) {}

  public async execute(
    request: GetTemplateRequest,
  ): Promise<Result<GetTemplateResponse, string>> {
    const template = await this.templateRepository.findById(
      new UniqueEntityID(request.id),
    );

    if (!template) {
      return Result.fail<GetTemplateResponse, string>(
        'Plantilla no encontrada.',
      );
    }

    return Result.ok<GetTemplateResponse, string>({ template });
  }
}
