import { ApiProperty } from '@nestjs/swagger';

/**
 * Representación pública de una Plantilla devuelta por la API.
 * No refleja la estructura interna del dominio.
 */
export class TemplateResponseDto {
  @ApiProperty({
    description: 'Identificador único de la plantilla.',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  id!: string;

  @ApiProperty({
    description: 'Nombre de la plantilla.',
    example: 'Contrato de servicios profesionales',
  })
  name!: string;

  @ApiProperty({
    description: 'Descripción de la plantilla.',
    example: 'Plantilla base para contratos de prestación de servicios.',
  })
  description!: string;

  @ApiProperty({
    description: 'Contenido de la plantilla.',
    example: 'Entre {{cliente}} y {{empresa}} se acuerda...',
  })
  content!: string;

  @ApiProperty({
    description: 'Versión de la plantilla.',
    example: 1,
  })
  version!: number;

  @ApiProperty({
    description: 'Indica si la plantilla está activa.',
    example: true,
  })
  isActive!: boolean;

  @ApiProperty({
    description: 'Fecha de creación de la plantilla.',
    example: '2026-01-15T10:30:00.000Z',
  })
  createdAt!: Date;

  @ApiProperty({
    description: 'Fecha de la última actualización de la plantilla.',
    example: '2026-01-20T08:15:00.000Z',
  })
  updatedAt!: Date;
}
