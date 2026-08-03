import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import {
  CreateClientUseCase,
  DeleteClientUseCase,
  GetClientUseCase,
  ListClientsUseCase,
  UpdateClientUseCase,
} from '../../application/client/use-cases';
import { Client } from '../../domain/client/client.entity';
import { ClientResponseDto } from './dto/client-response.dto';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';

/**
 * Controller REST del módulo Cliente.
 * Traduce la API pública a los casos de uso de la capa de aplicación.
 * No contiene reglas de negocio ni accede a Prisma directamente.
 */
@ApiTags('Clients')
@Controller('clients')
export class ClientController {
  constructor(
    private readonly createClientUseCase: CreateClientUseCase,
    private readonly updateClientUseCase: UpdateClientUseCase,
    private readonly deleteClientUseCase: DeleteClientUseCase,
    private readonly getClientUseCase: GetClientUseCase,
    private readonly listClientsUseCase: ListClientsUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo cliente' })
  @ApiResponse({
    status: 201,
    description: 'Cliente creado exitosamente.',
    type: ClientResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Datos de entrada inválidos.' })
  public async create(
    @Body() dto: CreateClientDto,
  ): Promise<ClientResponseDto> {
    const result = await this.createClientUseCase.execute(dto);
    if (result.isFailure) {
      throw new BadRequestException(result.getError());
    }
    return this.toResponseDto(result.getValue().client);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los clientes' })
  @ApiResponse({
    status: 200,
    description: 'Listado de clientes.',
    type: [ClientResponseDto],
  })
  public async findAll(): Promise<ClientResponseDto[]> {
    const result = await this.listClientsUseCase.execute();
    if (result.isFailure) {
      throw new BadRequestException(result.getError());
    }
    return result
      .getValue()
      .clients.map((client) => this.toResponseDto(client));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un cliente por id' })
  @ApiResponse({
    status: 200,
    description: 'Cliente encontrado.',
    type: ClientResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Cliente no encontrado.' })
  public async findOne(@Param('id') id: string): Promise<ClientResponseDto> {
    const result = await this.getClientUseCase.execute({ id });
    if (result.isFailure) {
      throw new BadRequestException(result.getError());
    }
    return this.toResponseDto(result.getValue().client);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar parcialmente un cliente' })
  @ApiResponse({
    status: 200,
    description: 'Cliente actualizado exitosamente.',
    type: ClientResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Datos de entrada inválidos.' })
  public async update(
    @Param('id') id: string,
    @Body() dto: UpdateClientDto,
  ): Promise<ClientResponseDto> {
    const result = await this.updateClientUseCase.execute({ id, ...dto });
    if (result.isFailure) {
      throw new BadRequestException(result.getError());
    }
    return this.toResponseDto(result.getValue().client);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar un cliente' })
  @ApiResponse({ status: 204, description: 'Cliente eliminado exitosamente.' })
  @ApiResponse({ status: 400, description: 'No se pudo eliminar el cliente.' })
  public async remove(@Param('id') id: string): Promise<void> {
    const result = await this.deleteClientUseCase.execute({ id });
    if (result.isFailure) {
      throw new BadRequestException(result.getError());
    }
  }

  private toResponseDto(client: Client): ClientResponseDto {
    const dto = new ClientResponseDto();
    dto.id = client.id.toValue();
    dto.name = client.name;
    dto.email = client.email.value;
    dto.phone = client.phone.value;
    dto.company = client.company;
    dto.address = client.address;
    dto.taxId = client.taxId?.value;
    dto.createdAt = client.createdAt;
    dto.updatedAt = client.updatedAt;
    return dto;
  }
}
