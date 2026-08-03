import { PartialType } from '@nestjs/swagger';
import { CreateDocumentDto } from './create-document.dto';

/**
 * Contrato de entrada para la actualización parcial de un Documento vía API.
 */
export class UpdateDocumentDto extends PartialType(CreateDocumentDto) {}
