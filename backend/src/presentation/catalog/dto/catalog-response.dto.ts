import { ApiProperty } from '@nestjs/swagger';

/**
 * Representación pública de un ítem de Catálogo devuelta por la API.
 * No refleja la estructura interna del dominio.
 */
export class CatalogResponseDto {
  @ApiProperty({
    description: 'Identificador único del ítem del catálogo.',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  id!: string;

  @ApiProperty({
    description: 'Nombre del ítem del catálogo.',
    example: 'Consultoría de implementación',
  })
  name!: string;

  @ApiProperty({
    description: 'Descripción del ítem del catálogo.',
    example: 'Servicio de consultoría para la implementación del sistema.',
  })
  description!: string;

  @ApiProperty({
    description: 'Precio del ítem del catálogo.',
    example: 199.99,
  })
  price!: number;

  @ApiProperty({
    description: 'Moneda del precio (ISO 4217, 3 letras).',
    example: 'USD',
  })
  currency!: string;

  @ApiProperty({
    description: 'Indica si el ítem está activo.',
    example: true,
  })
  isActive!: boolean;

  @ApiProperty({
    description: 'Fecha de creación del ítem.',
    example: '2026-01-15T10:30:00.000Z',
  })
  createdAt!: Date;

  @ApiProperty({
    description: 'Fecha de la última actualización del ítem.',
    example: '2026-01-20T08:15:00.000Z',
  })
  updatedAt!: Date;
}
