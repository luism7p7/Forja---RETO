import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

/**
 * Contrato de entrada para la creación de una Plantilla vía API.
 * No refleja la estructura interna del dominio.
 */
export class CreateTemplateDto {
  @ApiProperty({
    description: 'Nombre de la plantilla.',
    example: 'Contrato de servicios profesionales',
  })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({
    description: 'Descripción de la plantilla.',
    example: 'Plantilla base para contratos de prestación de servicios.',
  })
  @IsString()
  @IsNotEmpty()
  description!: string;

  @ApiProperty({
    description: 'Contenido de la plantilla.',
    example: 'Entre {{cliente}} y {{empresa}} se acuerda...',
  })
  @IsString()
  @IsNotEmpty()
  content!: string;

  @ApiPropertyOptional({
    description: 'Versión de la plantilla. Por defecto 1.',
    example: 1,
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  version?: number;

  @ApiPropertyOptional({
    description: 'Indica si la plantilla está activa. Por defecto true.',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
