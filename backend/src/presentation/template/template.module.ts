import { Module } from '@nestjs/common';
import {
  CreateTemplateUseCase,
  DeleteTemplateUseCase,
  GetTemplateUseCase,
  ListTemplatesUseCase,
  UpdateTemplateUseCase,
} from '../../application/template/use-cases';
import { TemplateRepository } from '../../domain/template/template.repository';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { PrismaTemplateRepository } from '../../infrastructure/persistence/prisma/template/prisma-template.repository';
import { TemplateController } from './template.controller';

/**
 * Token de inyección para la implementación de TemplateRepository.
 * Necesario porque las interfaces de TypeScript no existen en tiempo de ejecución.
 */
export const TEMPLATE_REPOSITORY = Symbol('TemplateRepository');

/**
 * Módulo de integración del dominio Plantillas.
 * Resuelve la inversión de dependencias entre el Controller, los casos de uso
 * (que no conocen NestJS) y la implementación de persistencia con Prisma.
 */
@Module({
  controllers: [TemplateController],
  providers: [
    PrismaService,
    {
      provide: TEMPLATE_REPOSITORY,
      useClass: PrismaTemplateRepository,
    },
    {
      provide: CreateTemplateUseCase,
      useFactory: (repository: TemplateRepository) =>
        new CreateTemplateUseCase(repository),
      inject: [TEMPLATE_REPOSITORY],
    },
    {
      provide: UpdateTemplateUseCase,
      useFactory: (repository: TemplateRepository) =>
        new UpdateTemplateUseCase(repository),
      inject: [TEMPLATE_REPOSITORY],
    },
    {
      provide: DeleteTemplateUseCase,
      useFactory: (repository: TemplateRepository) =>
        new DeleteTemplateUseCase(repository),
      inject: [TEMPLATE_REPOSITORY],
    },
    {
      provide: GetTemplateUseCase,
      useFactory: (repository: TemplateRepository) =>
        new GetTemplateUseCase(repository),
      inject: [TEMPLATE_REPOSITORY],
    },
    {
      provide: ListTemplatesUseCase,
      useFactory: (repository: TemplateRepository) =>
        new ListTemplatesUseCase(repository),
      inject: [TEMPLATE_REPOSITORY],
    },
  ],
  exports: [TEMPLATE_REPOSITORY],
})
export class TemplateModule {}
