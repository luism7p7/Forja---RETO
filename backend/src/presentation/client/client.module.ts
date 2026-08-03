import { Module } from '@nestjs/common';
import {
  CreateClientUseCase,
  DeleteClientUseCase,
  GetClientUseCase,
  ListClientsUseCase,
  UpdateClientUseCase,
} from '../../application/client/use-cases';
import { ClientRepository } from '../../domain/client/client.repository';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { PrismaClientRepository } from '../../infrastructure/persistence/prisma/client/prisma-client.repository';
import { ClientController } from './client.controller';

/**
 * Token de inyección para la implementación de ClientRepository.
 * Necesario porque las interfaces de TypeScript no existen en tiempo de ejecución.
 */
export const CLIENT_REPOSITORY = Symbol('ClientRepository');

/**
 * Módulo de integración del dominio Cliente.
 * Resuelve la inversión de dependencias entre el Controller, los casos de uso
 * (que no conocen NestJS) y la implementación de persistencia con Prisma.
 */
@Module({
  controllers: [ClientController],
  providers: [
    PrismaService,
    {
      provide: CLIENT_REPOSITORY,
      useClass: PrismaClientRepository,
    },
    {
      provide: CreateClientUseCase,
      useFactory: (repository: ClientRepository) =>
        new CreateClientUseCase(repository),
      inject: [CLIENT_REPOSITORY],
    },
    {
      provide: UpdateClientUseCase,
      useFactory: (repository: ClientRepository) =>
        new UpdateClientUseCase(repository),
      inject: [CLIENT_REPOSITORY],
    },
    {
      provide: DeleteClientUseCase,
      useFactory: (repository: ClientRepository) =>
        new DeleteClientUseCase(repository),
      inject: [CLIENT_REPOSITORY],
    },
    {
      provide: GetClientUseCase,
      useFactory: (repository: ClientRepository) =>
        new GetClientUseCase(repository),
      inject: [CLIENT_REPOSITORY],
    },
    {
      provide: ListClientsUseCase,
      useFactory: (repository: ClientRepository) =>
        new ListClientsUseCase(repository),
      inject: [CLIENT_REPOSITORY],
    },
  ],
  exports: [CLIENT_REPOSITORY],
})
export class ClientModule {}
