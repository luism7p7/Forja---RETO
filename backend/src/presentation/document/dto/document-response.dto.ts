import { ApiProperty } from '@nestjs/swagger';

/**
 * Representación pública de una línea de un Documento devuelta por la API.
 * No refleja la Entity interna DocumentItem del dominio.
 */
export class DocumentItemResponseDto {
  @ApiProperty({
    description: 'Identificador único del ítem del documento.',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  id!: string;

  @ApiProperty({
    description: 'Identificador del ítem de Catálogo del que proviene.',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  catalogItemId!: string;

  @ApiProperty({
    description:
      'Descripción del ítem en el momento de creación del documento.',
    example: 'Licencia anual del software.',
  })
  description!: string;

  @ApiProperty({
    description: 'Cantidad del ítem.',
    example: 2,
  })
  quantity!: number;

  @ApiProperty({
    description:
      'Precio unitario del ítem en el momento de creación del documento.',
    example: 199.99,
  })
  unitPrice!: number;

  @ApiProperty({
    description: 'Subtotal del ítem (cantidad × precio unitario).',
    example: 399.98,
  })
  subtotal!: number;
}

/**
 * Representación pública de un Documento devuelta por la API.
 * No refleja la estructura interna del dominio (Money, DocumentItem, etc.).
 */
export class DocumentResponseDto {
  @ApiProperty({
    description: 'Identificador único del documento.',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  id!: string;

  @ApiProperty({
    description: 'Identificador del Cliente asociado.',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  clientId!: string;

  @ApiProperty({
    description: 'Identificador de la Plantilla asociada.',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  templateId!: string;

  @ApiProperty({
    description: 'Tipo de documento comercial.',
    example: 'QUOTE',
  })
  type!: string;

  @ApiProperty({
    description: 'Estado actual del documento en su ciclo de vida.',
    example: 'DRAFT',
  })
  status!: string;

  @ApiProperty({
    description: 'Moneda del documento en formato ISO 4217.',
    example: 'USD',
  })
  currency!: string;

  @ApiProperty({
    description: 'Ítems que componen el documento.',
    type: [DocumentItemResponseDto],
  })
  items!: DocumentItemResponseDto[];

  @ApiProperty({
    description: 'Suma de los subtotales de todos los ítems.',
    example: 399.98,
  })
  subtotal!: number;

  @ApiProperty({
    description: 'Total de impuestos aplicados.',
    example: 0,
  })
  taxTotal!: number;

  @ApiProperty({
    description: 'Total de descuentos aplicados.',
    example: 0,
  })
  discountTotal!: number;

  @ApiProperty({
    description: 'Total final del documento.',
    example: 399.98,
  })
  total!: number;

  @ApiProperty({
    description: 'Fecha de creación del documento.',
    example: '2026-01-15T10:30:00.000Z',
  })
  createdAt!: Date;

  @ApiProperty({
    description: 'Fecha de la última actualización del documento.',
    example: '2026-01-20T08:15:00.000Z',
  })
  updatedAt!: Date;
}
