import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import configuration from './infrastructure/config/configuration';
import { validateEnv } from './infrastructure/config/env.validation';
import { JwtAuthGuard } from './infrastructure/auth/jwt-auth.guard';
import { AuthModule } from './presentation/auth/auth.module';
import { ClientModule } from './presentation/client/client.module';
import { CatalogModule } from './presentation/catalog/catalog.module';
import { TemplateModule } from './presentation/template/template.module';
import { DocumentModule } from './presentation/document/document.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      load: configuration,
      validate: validateEnv,
    }),
    AuthModule,
    ClientModule,
    CatalogModule,
    TemplateModule,
    DocumentModule,
  ],
  controllers: [AppController],
  providers: [AppService, { provide: APP_GUARD, useClass: JwtAuthGuard }],
})
export class AppModule {}
