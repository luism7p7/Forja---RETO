import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, Min } from 'class-validator';

/**
 * Contrato de entrada para actualizar la cantidad de un ítem de un
 * Documento vía API.
 */
export class UpdateDocumentItemQuantityDto {
  @ApiProperty({
    description: 'Nueva cantidad del ítem.',
    example: 5,
  })
  @IsNumber()
  @Min(0)
  quantity!: number;
}
