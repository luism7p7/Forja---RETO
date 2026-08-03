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
  CreateTemplateUseCase,
  DeleteTemplateUseCase,
  GetTemplateUseCase,
  ListTemplatesUseCase,
  UpdateTemplateUseCase,
} from '../../application/template/use-cases';
import { Template } from '../../domain/template/template.entity';
import { CreateTemplateDto } from './dto/create-template.dto';
import { TemplateResponseDto } from './dto/template-response.dto';
import { UpdateTemplateDto } from './dto/update-template.dto';

/**
 * Controller REST del módulo Plantillas.
 * Traduce la API pública a los casos de uso de la capa de aplicación.
 * No contiene reglas de negocio ni accede a Prisma directamente.
 */
@ApiTags('Templates')
@Controller('templates')
export class TemplateController {
  constructor(
    private readonly createTemplateUseCase: CreateTemplateUseCase,
    private readonly updateTemplateUseCase: UpdateTemplateUseCase,
    private readonly deleteTemplateUseCase: DeleteTemplateUseCase,
    private readonly getTemplateUseCase: GetTemplateUseCase,
    private readonly listTemplatesUseCase: ListTemplatesUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva plantilla' })
  @ApiResponse({
    status: 201,
    description: 'Plantilla creada exitosamente.',
    type: TemplateResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Datos de entrada inválidos.' })
  public async create(
    @Body() dto: CreateTemplateDto,
  ): Promise<TemplateResponseDto> {
    const result = await this.createTemplateUseCase.execute(dto);
    if (result.isFailure) {
      throw new BadRequestException(result.getError());
    }
    return this.toResponseDto(result.getValue().template);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las plantillas' })
  @ApiResponse({
    status: 200,
    description: 'Listado de plantillas.',
    type: [TemplateResponseDto],
  })
  public async findAll(): Promise<TemplateResponseDto[]> {
    const result = await this.listTemplatesUseCase.execute();
    if (result.isFailure) {
      throw new BadRequestException(result.getError());
    }
    return result
      .getValue()
      .templates.map((template) => this.toResponseDto(template));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una plantilla por id' })
  @ApiResponse({
    status: 200,
    description: 'Plantilla encontrada.',
    type: TemplateResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Plantilla no encontrada.' })
  public async findOne(@Param('id') id: string): Promise<TemplateResponseDto> {
    const result = await this.getTemplateUseCase.execute({ id });
    if (result.isFailure) {
      throw new BadRequestException(result.getError());
    }
    return this.toResponseDto(result.getValue().template);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar parcialmente una plantilla' })
  @ApiResponse({
    status: 200,
    description: 'Plantilla actualizada exitosamente.',
    type: TemplateResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Datos de entrada inválidos.' })
  public async update(
    @Param('id') id: string,
    @Body() dto: UpdateTemplateDto,
  ): Promise<TemplateResponseDto> {
    const result = await this.updateTemplateUseCase.execute({ id, ...dto });
    if (result.isFailure) {
      throw new BadRequestException(result.getError());
    }
    return this.toResponseDto(result.getValue().template);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar una plantilla' })
  @ApiResponse({
    status: 204,
    description: 'Plantilla eliminada exitosamente.',
  })
  @ApiResponse({
    status: 400,
    description: 'No se pudo eliminar la plantilla.',
  })
  public async remove(@Param('id') id: string): Promise<void> {
    const result = await this.deleteTemplateUseCase.execute({ id });
    if (result.isFailure) {
      throw new BadRequestException(result.getError());
    }
  }

  private toResponseDto(template: Template): TemplateResponseDto {
    const dto = new TemplateResponseDto();
    dto.id = template.id.toValue();
    dto.name = template.name;
    dto.description = template.description;
    dto.content = template.content;
    dto.version = template.version;
    dto.isActive = template.isActive;
    dto.createdAt = template.createdAt;
    dto.updatedAt = template.updatedAt;
    return dto;
  }
}
