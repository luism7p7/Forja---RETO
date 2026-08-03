import { Module } from '@nestjs/common';
import {
  CreateDocumentUseCase,
  DeleteDocumentUseCase,
  GetDocumentUseCase,
  ListDocumentsUseCase,
  UpdateDocumentUseCase,
} from '../../application/document/use-cases';
import { AddDocumentItemUseCase } from '../../application/document/use-cases/add-document-item.use-case';
import { RemoveDocumentItemUseCase } from '../../application/document/use-cases/remove-document-item.use-case';
import { UpdateDocumentItemQuantityUseCase } from '../../application/document/use-cases/update-document-item-quantity.use-case';
import { GenerateDocumentUseCase } from '../../application/document/use-cases/generate-document.use-case';
import { DocumentRepository } from '../../domain/document/document.repository';
import { ContextBuilderService } from '../../application/ai/context-builder.service';
import { PromptBuilderService } from '../../application/ai/prompt-builder.service';
import { ResponseValidatorService } from '../../application/ai/response-validator.service';
import { OutputFormatterService } from '../../application/ai/output-formatter.service';
import { AIGatewayService } from '../../infrastructure/ai/ai-gateway.service';
import { HtmlRendererService } from '../../infrastructure/rendering/html-renderer.service';
import { PdfGeneratorService } from '../../infrastructure/rendering/pdf-generator.service';
import { ClientRepository } from '../../domain/client/client.repository';
import { TemplateRepository } from '../../domain/template/template.repository';
import { CatalogRepository } from '../../domain/catalog/catalog.repository';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { PrismaDocumentRepository } from '../../infrastructure/persistence/prisma/document/prisma-document.repository';
import { ClientModule, CLIENT_REPOSITORY } from '../client/client.module';
import { CatalogModule, CATALOG_REPOSITORY } from '../catalog/catalog.module';
import {
  TemplateModule,
  TEMPLATE_REPOSITORY,
} from '../template/template.module';
import { DocumentController } from './document.controller';

/**
 * Token de inyección para la implementación de DocumentRepository.
 * Necesario porque las interfaces de TypeScript no existen en tiempo de ejecución.
 */
export const DOCUMENT_REPOSITORY = Symbol('DocumentRepository');

/**
 * Módulo de integración del dominio Documento.
 * Resuelve la inversión de dependencias entre el Controller, los casos de uso
 * (que no conocen NestJS) y la implementación de persistencia con Prisma.
 */
@Module({
  imports: [ClientModule, CatalogModule, TemplateModule],
  controllers: [DocumentController],
  providers: [
    PrismaService,
    {
      provide: DOCUMENT_REPOSITORY,
      useClass: PrismaDocumentRepository,
    },
    {
      provide: CreateDocumentUseCase,
      useFactory: (
        repository: DocumentRepository,
        clientRepository: ClientRepository,
        templateRepository: TemplateRepository,
      ) =>
        new CreateDocumentUseCase(
          repository,
          clientRepository,
          templateRepository,
        ),
      inject: [DOCUMENT_REPOSITORY, CLIENT_REPOSITORY, TEMPLATE_REPOSITORY],
    },
    {
      provide: UpdateDocumentUseCase,
      useFactory: (repository: DocumentRepository) =>
        new UpdateDocumentUseCase(repository),
      inject: [DOCUMENT_REPOSITORY],
    },
    {
      provide: DeleteDocumentUseCase,
      useFactory: (repository: DocumentRepository) =>
        new DeleteDocumentUseCase(repository),
      inject: [DOCUMENT_REPOSITORY],
    },
    {
      provide: GetDocumentUseCase,
      useFactory: (repository: DocumentRepository) =>
        new GetDocumentUseCase(repository),
      inject: [DOCUMENT_REPOSITORY],
    },
    {
      provide: ListDocumentsUseCase,
      useFactory: (repository: DocumentRepository) =>
        new ListDocumentsUseCase(repository),
      inject: [DOCUMENT_REPOSITORY],
    },
    {
      provide: AddDocumentItemUseCase,
      useFactory: (
        repository: DocumentRepository,
        catalogRepository: CatalogRepository,
      ) => new AddDocumentItemUseCase(repository, catalogRepository),
      inject: [DOCUMENT_REPOSITORY, CATALOG_REPOSITORY],
    },
    {
      provide: RemoveDocumentItemUseCase,
      useFactory: (repository: DocumentRepository) =>
        new RemoveDocumentItemUseCase(repository),
      inject: [DOCUMENT_REPOSITORY],
    },
    {
      provide: UpdateDocumentItemQuantityUseCase,
      useFactory: (repository: DocumentRepository) =>
        new UpdateDocumentItemQuantityUseCase(repository),
      inject: [DOCUMENT_REPOSITORY],
    },
    {
      provide: GenerateDocumentUseCase,
      useFactory: (
        repository: DocumentRepository,
        clientRepository: ClientRepository,
        templateRepository: TemplateRepository,
      ) =>
        new GenerateDocumentUseCase(
          repository,
          new ContextBuilderService(
            repository,
            clientRepository,
            templateRepository,
          ),
          new PromptBuilderService(),
          new AIGatewayService(),
          new ResponseValidatorService(),
          new OutputFormatterService(),
          new HtmlRendererService(),
          new PdfGeneratorService(),
        ),
      inject: [DOCUMENT_REPOSITORY, CLIENT_REPOSITORY, TEMPLATE_REPOSITORY],
    },
  ],
})
export class DocumentModule {}
