import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, IsUUID, Min } from 'class-validator';

/**
 * Contrato de entrada para agregar un ítem a un Documento vía API.
 * No refleja la estructura interna del dominio.
 */
export class AddDocumentItemDto {
  @ApiProperty({
    description: 'Identificador del ítem de Catálogo del que proviene.',
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
  })
  @IsUUID()
  catalogItemId!: string;

  @ApiProperty({
    description:
      'Descripción del ítem en el momento de creación del documento.',
    example: 'Licencia anual del software.',
  })
  @IsString()
  @IsNotEmpty()
  description!: string;

  @ApiProperty({
    description: 'Precio unitario del ítem.',
    example: 199.99,
  })
  @IsNumber()
  @Min(0)
  unitPrice!: number;

  @ApiProperty({
    description: 'Cantidad del ítem.',
    example: 2,
  })
  @IsNumber()
  @Min(0)
  quantity!: number;
}
