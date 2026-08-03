import { PartialType } from '@nestjs/swagger';
import { CreateCatalogDto } from './create-catalog.dto';

/**
 * Contrato de entrada para la actualización parcial de un ítem de Catálogo vía API.
 */
export class UpdateCatalogDto extends PartialType(CreateCatalogDto) {}
