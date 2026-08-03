import { PartialType } from '@nestjs/swagger';
import { CreateClientDto } from './create-client.dto';

/**
 * Contrato de entrada para la actualización parcial de un Cliente vía API.
 */
export class UpdateClientDto extends PartialType(CreateClientDto) {}
