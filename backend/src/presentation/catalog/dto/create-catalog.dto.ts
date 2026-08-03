import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

/**
 * Contrato de entrada para la creación de un ítem de Catálogo vía API.
 * No refleja la estructura interna del dominio.
 */
export class CreateCatalogDto {
  @ApiProperty({
    description: 'Nombre del ítem del catálogo.',
    example: 'Consultoría de implementación',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  name!: string;

  @ApiProperty({
    description: 'Descripción del ítem del catálogo.',
    example: 'Servicio de consultoría para la implementación del sistema.',
  })
  @IsString()
  @IsNotEmpty()
  description!: string;

  @ApiProperty({
    description: 'Precio del ítem del catálogo.',
    example: 199.99,
  })
  @IsNumber()
  @Min(0)
  price!: number;

  @ApiPropertyOptional({
    description: 'Moneda del precio (ISO 4217, 3 letras). Por defecto USD.',
    example: 'USD',
  })
  @IsOptional()
  @IsString()
  @MaxLength(3)
  currency?: string;

  @ApiPropertyOptional({
    description: 'Indica si el ítem está activo. Por defecto true.',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
