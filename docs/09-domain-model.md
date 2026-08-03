# 09. Domain Model

## Objetivo

Definir el modelo conceptual del dominio de Forja AI Studio, identificando las entidades principales, sus responsabilidades y relaciones, sin depender de una tecnología específica de persistencia.

El modelo de dominio representa el lenguaje del negocio y será la base para el diseño de la base de datos, la API y los casos de uso.

---

# Principios

- El dominio es independiente de la tecnología.
- Las entidades representan conceptos del negocio.
- Cada entidad tiene una responsabilidad clara.
- Las relaciones reflejan procesos reales del negocio.

---

# Entidades Principales

## Client

Representa una empresa o persona que solicita un documento comercial.

### Atributos principales

- id
- name
- email
- phone
- company
- address
- createdAt
- updatedAt

---

## Product

Representa un producto ofrecido por la empresa.

### Atributos

- id
- name
- description
- unitPrice
- taxRate
- category
- status

---

## Service

Representa un servicio profesional.

### Atributos

- id
- name
- description
- hourlyRate
- status

---

## Template

Representa la estructura reutilizable de un documento.

### Atributos

- id
- name
- documentType
- htmlTemplate
- version
- active

---

## Document

Representa un documento generado por el sistema.

### Atributos

- id
- type
- status
- generatedAt
- total
- htmlContent
- pdfPath

---

## DocumentItem

Representa cada línea de un documento.

### Atributos

- id
- quantity
- unitPrice
- subtotal
- tax
- total

---

## Prompt

Representa un bloque reutilizable de instrucciones para Claude.

### Atributos

- id
- name
- type
- version
- content
- active

---

## GenerationLog

Representa el historial de ejecución del motor de IA.

### Atributos

- id
- documentId
- executionTime
- model
- tokens
- status

---

# Relaciones

Client

1 ------ * Document

Document

1 ------ * DocumentItem

Product

1 ------ * DocumentItem

Template

1 ------ * Document

Prompt

* ------ * Template

Document

1 ------ 1 GenerationLog

---

# Agregados (DDD Lite)

Aggregate Root

Client

Aggregate Root

Document

Contiene:

- DocumentItems
- Template
- GenerationLog

Aggregate Root

Product

Aggregate Root

Template

---

# Value Objects

Money

Tax

Address

Email

Phone

---

# Enumeraciones

DocumentType

- Quote
- Proposal
- Datasheet
- Tender

---

DocumentStatus

- Draft
- Generated
- Exported

---

# Conclusiones

El modelo de dominio constituye el núcleo conceptual de la aplicación.

Todas las decisiones de persistencia, API y lógica de negocio deberán respetar este modelo para mantener la coherencia del sistema.