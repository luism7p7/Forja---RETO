import { PartialType } from '@nestjs/swagger';
import { CreateTemplateDto } from './create-template.dto';

/**
 * Contrato de entrada para la actualización parcial de una Plantilla vía API.
 */
export class UpdateTemplateDto extends PartialType(CreateTemplateDto) {}
