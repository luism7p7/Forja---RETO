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
  CreateCatalogUseCase,
  DeleteCatalogUseCase,
  GetCatalogUseCase,
  ListCatalogUseCase,
  UpdateCatalogUseCase,
} from '../../application/catalog/use-cases';
import { Catalog } from '../../domain/catalog/catalog.entity';
import { CatalogResponseDto } from './dto/catalog-response.dto';
import { CreateCatalogDto } from './dto/create-catalog.dto';
import { UpdateCatalogDto } from './dto/update-catalog.dto';

/**
 * Controller REST del módulo Catálogo.
 * Traduce la API pública a los casos de uso de la capa de aplicación.
 * No contiene reglas de negocio ni accede a Prisma directamente.
 */
@ApiTags('Catalog')
@Controller('catalogs')
export class CatalogController {
  constructor(
    private readonly createCatalogUseCase: CreateCatalogUseCase,
    private readonly updateCatalogUseCase: UpdateCatalogUseCase,
    private readonly deleteCatalogUseCase: DeleteCatalogUseCase,
    private readonly getCatalogUseCase: GetCatalogUseCase,
    private readonly listCatalogUseCase: ListCatalogUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo ítem de catálogo' })
  @ApiResponse({
    status: 201,
    description: 'Ítem de catálogo creado exitosamente.',
    type: CatalogResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Datos de entrada inválidos.' })
  public async create(
    @Body() dto: CreateCatalogDto,
  ): Promise<CatalogResponseDto> {
    const result = await this.createCatalogUseCase.execute(dto);
    if (result.isFailure) {
      throw new BadRequestException(result.getError());
    }
    return this.toResponseDto(result.getValue().catalog);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los ítems del catálogo' })
  @ApiResponse({
    status: 200,
    description: 'Listado de ítems del catálogo.',
    type: [CatalogResponseDto],
  })
  public async findAll(): Promise<CatalogResponseDto[]> {
    const result = await this.listCatalogUseCase.execute();
    if (result.isFailure) {
      throw new BadRequestException(result.getError());
    }
    return result
      .getValue()
      .catalogs.map((catalog) => this.toResponseDto(catalog));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un ítem de catálogo por id' })
  @ApiResponse({
    status: 200,
    description: 'Ítem de catálogo encontrado.',
    type: CatalogResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Ítem de catálogo no encontrado.' })
  public async findOne(@Param('id') id: string): Promise<CatalogResponseDto> {
    const result = await this.getCatalogUseCase.execute({ id });
    if (result.isFailure) {
      throw new BadRequestException(result.getError());
    }
    return this.toResponseDto(result.getValue().catalog);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar parcialmente un ítem de catálogo' })
  @ApiResponse({
    status: 200,
    description: 'Ítem de catálogo actualizado exitosamente.',
    type: CatalogResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Datos de entrada inválidos.' })
  public async update(
    @Param('id') id: string,
    @Body() dto: UpdateCatalogDto,
  ): Promise<CatalogResponseDto> {
    const result = await this.updateCatalogUseCase.execute({ id, ...dto });
    if (result.isFailure) {
      throw new BadRequestException(result.getError());
    }
    return this.toResponseDto(result.getValue().catalog);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar un ítem de catálogo' })
  @ApiResponse({
    status: 204,
    description: 'Ítem de catálogo eliminado exitosamente.',
  })
  @ApiResponse({
    status: 400,
    description: 'No se pudo eliminar el ítem de catálogo.',
  })
  public async remove(@Param('id') id: string): Promise<void> {
    const result = await this.deleteCatalogUseCase.execute({ id });
    if (result.isFailure) {
      throw new BadRequestException(result.getError());
    }
  }

  private toResponseDto(catalog: Catalog): CatalogResponseDto {
    const dto = new CatalogResponseDto();
    dto.id = catalog.id.toValue();
    dto.name = catalog.name;
    dto.description = catalog.description;
    dto.price = catalog.price.amount;
    dto.currency = catalog.price.currency;
    dto.isActive = catalog.isActive;
    dto.createdAt = catalog.createdAt;
    dto.updatedAt = catalog.updatedAt;
    return dto;
  }
}
