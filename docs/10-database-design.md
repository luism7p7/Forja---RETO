# 10. Database Design

## Objetivo

Definir el modelo físico de persistencia para Forja AI Studio.

Este documento traduce el modelo de dominio a una estructura de base de datos relacional optimizada para consultas, integridad y escalabilidad.

La implementación utilizará Prisma ORM, con SQLite durante el desarrollo y PostgreSQL como opción para producción.

---

# Principios de Diseño

La base de datos seguirá los siguientes principios:

- Normalización hasta 3NF.
- Integridad referencial.
- Claves primarias UUID.
- Auditoría de cambios.
- Soft Delete cuando aplique.
- Preparada para escalar a PostgreSQL.

---

# Modelo Relacional

## Client

Representa los clientes registrados.

Campos:

- id (UUID)
- name
- company
- email
- phone
- address
- createdAt
- updatedAt
- deletedAt (nullable)

---

## CatalogItem

Representa cualquier elemento comercial.

Campos:

- id
- type (PRODUCT | SERVICE)
- name
- description
- unitPrice
- taxRate
- unit
- status
- createdAt
- updatedAt

---

## Template

Campos:

- id
- name
- documentType
- version
- htmlTemplate
- active
- createdAt
- updatedAt

---

## Document

Campos:

- id
- clientId
- templateId
- type
- status
- subtotal
- taxes
- total
- generatedHtml
- generatedPdf
- contextSnapshot
- promptVersion
- createdAt
- updatedAt

---

## DocumentItem

Campos:

- id
- documentId
- catalogItemId
- description
- quantity
- unitPrice
- subtotal
- taxes
- total

---

## Prompt

Campos:

- id
- name
- version
- category
- content
- active
- createdAt

---

## GenerationLog

Campos:

- id
- documentId
- provider
- model
- promptVersion
- executionTime
- inputTokens
- outputTokens
- totalTokens
- status
- createdAt

---

# Relaciones

Client

1 ---- N Document

Template

1 ---- N Document

Document

1 ---- N DocumentItem

CatalogItem

1 ---- N DocumentItem

Prompt

1 ---- N GenerationLog

Document

1 ---- 1 GenerationLog

---

# Índices

Client

- email

CatalogItem

- type
- status

Document

- type
- createdAt
- clientId

GenerationLog

- documentId
- createdAt

---

# Restricciones

- quantity > 0

- subtotal >= 0

- total >= subtotal

- unitPrice >= 0

- taxRate >= 0

---

# Estrategia de Auditoría

Todas las entidades principales tendrán:

createdAt

updatedAt

Algunas entidades utilizarán:

deletedAt

para implementar Soft Delete.

---

# Integridad Referencial

Document requiere:

- Client
- Template

DocumentItem requiere:

- Document
- CatalogItem

GenerationLog requiere:

- Document

---

# Persistencia de IA

Cada documento almacenará:

- Prompt utilizado.
- Versión del prompt.
- Contexto enviado.
- Tiempo de respuesta.
- Tokens utilizados.
- Modelo utilizado.

Esto permitirá:

- Auditoría.
- Regeneración.
- Comparación de versiones.
- Depuración.

---

# Estrategia de Migraciones

Las migraciones serán administradas mediante Prisma Migrate.

Cada cambio en el esquema deberá estar documentado mediante un ADR correspondiente.

---

# Escalabilidad

El modelo permite agregar nuevos tipos de documentos sin modificar la estructura principal.

Bastará con registrar:

- nueva plantilla
- nuevo prompt
- nueva configuración

---

# Conclusiones

El modelo físico mantiene una separación clara entre los datos del negocio y los componentes relacionados con la Inteligencia Artificial.

La estructura propuesta garantiza integridad, trazabilidad y facilidad de evolución.