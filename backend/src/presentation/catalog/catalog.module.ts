import { Module } from '@nestjs/common';
import {
  CreateCatalogUseCase,
  DeleteCatalogUseCase,
  GetCatalogUseCase,
  ListCatalogUseCase,
  UpdateCatalogUseCase,
} from '../../application/catalog/use-cases';
import { CatalogRepository } from '../../domain/catalog/catalog.repository';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { PrismaCatalogRepository } from '../../infrastructure/persistence/prisma/catalog/prisma-catalog.repository';
import { CatalogController } from './catalog.controller';

export const CATALOG_REPOSITORY = Symbol('CatalogRepository');

@Module({
  controllers: [CatalogController],
  providers: [
    PrismaService,
    { provide: CATALOG_REPOSITORY, useClass: PrismaCatalogRepository },
    {
      provide: CreateCatalogUseCase,
      useFactory: (repository: CatalogRepository) =>
        new CreateCatalogUseCase(repository),
      inject: [CATALOG_REPOSITORY],
    },
    {
      provide: UpdateCatalogUseCase,
      useFactory: (repository: CatalogRepository) =>
        new UpdateCatalogUseCase(repository),
      inject: [CATALOG_REPOSITORY],
    },
    {
      provide: DeleteCatalogUseCase,
      useFactory: (repository: CatalogRepository) =>
        new DeleteCatalogUseCase(repository),
      inject: [CATALOG_REPOSITORY],
    },
    {
      provide: GetCatalogUseCase,
      useFactory: (repository: CatalogRepository) =>
        new GetCatalogUseCase(repository),
      inject: [CATALOG_REPOSITORY],
    },
    {
      provide: ListCatalogUseCase,
      useFactory: (repository: CatalogRepository) =>
        new ListCatalogUseCase(repository),
      inject: [CATALOG_REPOSITORY],
    },
  ],
  exports: [CATALOG_REPOSITORY],
})
export class CatalogModule {}
