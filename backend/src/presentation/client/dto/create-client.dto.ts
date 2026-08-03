import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

/**
 * Contrato de entrada para la creación de un Cliente vía API.
 * No refleja la estructura interna del dominio.
 */
export class CreateClientDto {
  @ApiProperty({
    description: 'Nombre del cliente (empresa o persona).',
    example: 'Acme Corp',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  name!: string;

  @ApiProperty({
    description: 'Correo electrónico de contacto del cliente.',
    example: 'contacto@acme.com',
  })
  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @ApiProperty({
    description: 'Número telefónico de contacto del cliente.',
    example: '+50588887777',
  })
  @IsString()
  @IsNotEmpty()
  phone!: string;

  @ApiPropertyOptional({
    description: 'Empresa a la que pertenece el cliente.',
    example: 'Acme Corp',
  })
  @IsOptional()
  @IsString()
  @MaxLength(200)
  company?: string;

  @ApiPropertyOptional({
    description: 'Dirección física del cliente.',
    example: 'Av. Principal 123, Ciudad',
  })
  @IsOptional()
  @IsString()
  @MaxLength(300)
  address?: string;

  @ApiPropertyOptional({
    description: 'Identificador fiscal/tributario del cliente.',
    example: 'RFC123456ABC',
  })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  taxId?: string;
}
