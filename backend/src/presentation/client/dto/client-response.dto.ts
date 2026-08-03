import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * Representación pública de un Cliente devuelta por la API.
 * No refleja la estructura interna del dominio.
 */
export class ClientResponseDto {
  @ApiProperty({
    description: 'Identificador único del cliente.',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  id!: string;

  @ApiProperty({
    description: 'Nombre del cliente (empresa o persona).',
    example: 'Acme Corp',
  })
  name!: string;

  @ApiProperty({
    description: 'Correo electrónico de contacto del cliente.',
    example: 'contacto@acme.com',
  })
  email!: string;

  @ApiProperty({
    description: 'Número telefónico de contacto del cliente.',
    example: '+50588887777',
  })
  phone!: string;

  @ApiPropertyOptional({
    description: 'Empresa a la que pertenece el cliente.',
    example: 'Acme Corp',
  })
  company?: string;

  @ApiPropertyOptional({
    description: 'Dirección física del cliente.',
    example: 'Av. Principal 123, Ciudad',
  })
  address?: string;

  @ApiPropertyOptional({
    description: 'Identificador fiscal/tributario del cliente.',
    example: 'RFC123456ABC',
  })
  taxId?: string;

  @ApiProperty({
    description: 'Fecha de creación del cliente.',
    example: '2026-01-15T10:30:00.000Z',
  })
  createdAt!: Date;

  @ApiProperty({
    description: 'Fecha de la última actualización del cliente.',
    example: '2026-01-20T08:15:00.000Z',
  })
  updatedAt!: Date;
}
