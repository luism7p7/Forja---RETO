import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import configuration from './infrastructure/config/configuration';
import { validateEnv } from './infrastructure/config/env.validation';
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
    ClientModule,
    CatalogModule,
    TemplateModule,
    DocumentModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
