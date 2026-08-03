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
  CreateDocumentUseCase,
  DeleteDocumentUseCase,
  GetDocumentUseCase,
  ListDocumentsUseCase,
  UpdateDocumentUseCase,
} from '../../application/document/use-cases';
import { AddDocumentItemUseCase } from '../../application/document/use-cases/add-document-item.use-case';
import { GenerateDocumentUseCase } from '../../application/document/use-cases/generate-document.use-case';
import { RemoveDocumentItemUseCase } from '../../application/document/use-cases/remove-document-item.use-case';
import { UpdateDocumentItemQuantityUseCase } from '../../application/document/use-cases/update-document-item-quantity.use-case';
import { Document } from '../../domain/document/document.entity';
import { AddDocumentItemDto } from './dto/add-document-item.dto';
import { CreateDocumentDto } from './dto/create-document.dto';
import {
  DocumentItemResponseDto,
  DocumentResponseDto,
} from './dto/document-response.dto';
import { GenerateDocumentResponseDto } from './dto/generate-document-response.dto';
import { UpdateDocumentDto } from './dto/update-document.dto';
import { UpdateDocumentItemQuantityDto } from './dto/update-document-item-quantity.dto';

/**
 * Controller REST del módulo Documento.
 * Traduce la API pública a los casos de uso de la capa de aplicación.
 * No contiene reglas de negocio ni accede a Prisma directamente.
 */
@ApiTags('Documents')
@Controller('documents')
export class DocumentController {
  constructor(
    private readonly createDocumentUseCase: CreateDocumentUseCase,
    private readonly updateDocumentUseCase: UpdateDocumentUseCase,
    private readonly deleteDocumentUseCase: DeleteDocumentUseCase,
    private readonly getDocumentUseCase: GetDocumentUseCase,
    private readonly listDocumentsUseCase: ListDocumentsUseCase,
    private readonly addDocumentItemUseCase: AddDocumentItemUseCase,
    private readonly removeDocumentItemUseCase: RemoveDocumentItemUseCase,
    private readonly updateDocumentItemQuantityUseCase: UpdateDocumentItemQuantityUseCase,
    private readonly generateDocumentUseCase: GenerateDocumentUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo documento' })
  @ApiResponse({
    status: 201,
    description: 'Documento creado exitosamente.',
    type: DocumentResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Datos de entrada inválidos.' })
  public async create(
    @Body() dto: CreateDocumentDto,
  ): Promise<DocumentResponseDto> {
    const result = await this.createDocumentUseCase.execute(dto);
    if (result.isFailure) {
      throw new BadRequestException(result.getError());
    }
    return this.toResponseDto(result.getValue().document);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los documentos' })
  @ApiResponse({
    status: 200,
    description: 'Listado de documentos.',
    type: [DocumentResponseDto],
  })
  public async findAll(): Promise<DocumentResponseDto[]> {
    const result = await this.listDocumentsUseCase.execute();
    if (result.isFailure) {
      throw new BadRequestException(result.getError());
    }
    return result
      .getValue()
      .documents.map((document) => this.toResponseDto(document));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un documento por id' })
  @ApiResponse({
    status: 200,
    description: 'Documento encontrado.',
    type: DocumentResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Documento no encontrado.' })
  public async findOne(@Param('id') id: string): Promise<DocumentResponseDto> {
    const result = await this.getDocumentUseCase.execute({ id });
    if (result.isFailure) {
      throw new BadRequestException(result.getError());
    }
    return this.toResponseDto(result.getValue().document);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar parcialmente un documento' })
  @ApiResponse({
    status: 200,
    description: 'Documento actualizado exitosamente.',
    type: DocumentResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Datos de entrada inválidos.' })
  public async update(
    @Param('id') id: string,
    @Body() dto: UpdateDocumentDto,
  ): Promise<DocumentResponseDto> {
    const result = await this.updateDocumentUseCase.execute({
      id,
      currency: dto.currency,
    });
    if (result.isFailure) {
      throw new BadRequestException(result.getError());
    }
    return this.toResponseDto(result.getValue().document);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar un documento' })
  @ApiResponse({
    status: 204,
    description: 'Documento eliminado exitosamente.',
  })
  @ApiResponse({
    status: 400,
    description: 'No se pudo eliminar el documento.',
  })
  public async remove(@Param('id') id: string): Promise<void> {
    const result = await this.deleteDocumentUseCase.execute({ id });
    if (result.isFailure) {
      throw new BadRequestException(result.getError());
    }
  }

  @Post(':id/items')
  @ApiOperation({ summary: 'Agregar un ítem a un documento' })
  @ApiResponse({
    status: 201,
    description: 'Ítem agregado exitosamente.',
    type: DocumentResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Datos de entrada inválidos.' })
  public async addItem(
    @Param('id') id: string,
    @Body() dto: AddDocumentItemDto,
  ): Promise<DocumentResponseDto> {
    const result = await this.addDocumentItemUseCase.execute({
      documentId: id,
      catalogItemId: dto.catalogItemId,
      description: dto.description,
      unitPrice: dto.unitPrice,
      quantity: dto.quantity,
    });
    if (result.isFailure) {
      throw new BadRequestException(result.getError());
    }
    return this.toResponseDto(result.getValue().document);
  }

  @Patch(':documentId/items/:itemId')
  @ApiOperation({
    summary: 'Actualizar la cantidad de un ítem de un documento',
  })
  @ApiResponse({
    status: 200,
    description: 'Cantidad del ítem actualizada exitosamente.',
    type: DocumentResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Datos de entrada inválidos.' })
  public async updateItemQuantity(
    @Param('documentId') documentId: string,
    @Param('itemId') itemId: string,
    @Body() dto: UpdateDocumentItemQuantityDto,
  ): Promise<DocumentResponseDto> {
    const result = await this.updateDocumentItemQuantityUseCase.execute({
      documentId,
      itemId,
      quantity: dto.quantity,
    });
    if (result.isFailure) {
      throw new BadRequestException(result.getError());
    }
    return this.toResponseDto(result.getValue().document);
  }

  @Delete(':documentId/items/:itemId')
  @ApiOperation({ summary: 'Eliminar un ítem de un documento' })
  @ApiResponse({
    status: 200,
    description: 'Ítem eliminado exitosamente.',
    type: DocumentResponseDto,
  })
  @ApiResponse({ status: 400, description: 'No se pudo eliminar el ítem.' })
  public async removeItem(
    @Param('documentId') documentId: string,
    @Param('itemId') itemId: string,
  ): Promise<DocumentResponseDto> {
    const result = await this.removeDocumentItemUseCase.execute({
      documentId,
      itemId,
    });
    if (result.isFailure) {
      throw new BadRequestException(result.getError());
    }
    return this.toResponseDto(result.getValue().document);
  }

  @Post(':id/generate')
  @ApiOperation({ summary: 'Generar un documento mediante IA' })
  @ApiResponse({
    status: 201,
    description: 'Documento generado exitosamente.',
    type: GenerateDocumentResponseDto,
  })
  @ApiResponse({ status: 400, description: 'No se pudo generar el documento.' })
  public async generate(
    @Param('id') id: string,
  ): Promise<GenerateDocumentResponseDto> {
    const result = await this.generateDocumentUseCase.execute({
      documentId: id,
    });
    if (result.isFailure) {
      throw new BadRequestException(result.getError());
    }
    const { document, pdf } = result.getValue();
    const dto = new GenerateDocumentResponseDto();
    dto.document = this.toResponseDto(document);
    dto.pdfBase64 = Buffer.from(pdf).toString('base64');
    return dto;
  }

  private toResponseDto(document: Document): DocumentResponseDto {
    const dto = new DocumentResponseDto();
    dto.id = document.id.toValue();
    dto.clientId = document.clientId.toValue();
    dto.templateId = document.templateId.toValue();
    dto.type = document.type;
    dto.status = document.status;
    dto.currency = document.currency;
    dto.items = document.items.map((item) => {
      const itemDto = new DocumentItemResponseDto();
      itemDto.id = item.id.toValue();
      itemDto.catalogItemId = item.catalogItemId.toValue();
      itemDto.description = item.description;
      itemDto.quantity = item.quantity;
      itemDto.unitPrice = item.unitPrice.amount;
      itemDto.subtotal = item.subtotal.amount;
      return itemDto;
    });
    dto.subtotal = document.subtotal.amount;
    dto.taxTotal = document.taxTotal.amount;
    dto.discountTotal = document.discountTotal.amount;
    dto.total = document.total.amount;
    dto.createdAt = document.createdAt;
    dto.updatedAt = document.updatedAt;
    return dto;
  }
}
