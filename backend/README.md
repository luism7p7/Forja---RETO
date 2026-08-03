# Backend

Proyecto NestJS del backend. Estructura técnica mínima (capas application, domain, infrastructure, presentation). Aún no contiene módulos funcionales de negocio ni Prisma configurado (pendiente de futuras Órdenes de Trabajo).

## Requisitos previos

- Node.js
- npm
- Docker y Docker Compose
- NestJS CLI (`npm i -g @nestjs/cli`)
- Prisma CLI (`npm i -g prisma`)

## Cómo levantar el proyecto

> Los pasos de Docker y Prisma aplican una vez que la infraestructura y Prisma estén configurados en Órdenes de Trabajo posteriores.

1. Instalar dependencias:
   ```
   npm install
   ```
2. Configurar variables de entorno (archivo `.env`).
3. Levantar servicios de infraestructura (base de datos, etc.) con Docker Compose:
   ```
   docker compose up -d
   ```
4. Ejecutar migraciones de Prisma:
   ```
   npx prisma migrate dev
   ```
5. Iniciar el servidor en modo desarrollo:
   ```
   npm run start:dev
   ```
