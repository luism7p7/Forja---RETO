import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, IsUUID } from 'class-validator';
import { DocumentType } from '../../../domain/document/document-type.enum';

/**
 * Contrato de entrada para la creación inicial de un Documento vía API.
 * No refleja la estructura interna del dominio.
 */
export class CreateDocumentDto {
  @ApiProperty({
    description: 'Identificador del Cliente asociado al documento.',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  @IsUUID()
  clientId!: string;

  @ApiProperty({
    description: 'Identificador de la Plantilla asociada al documento.',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  @IsUUID()
  templateId!: string;

  @ApiProperty({
    description: 'Tipo de documento comercial.',
    enum: DocumentType,
    example: DocumentType.QUOTE,
  })
  @IsEnum(DocumentType)
  type!: DocumentType;

  @ApiPropertyOptional({
    description: 'Moneda del documento en formato ISO 4217. Por defecto USD.',
    example: 'USD',
  })
  @IsOptional()
  @IsString()
  currency?: string;
}
