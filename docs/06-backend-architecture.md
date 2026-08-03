# 06. Backend Architecture

## Objetivo

Definir la arquitectura interna del backend de Forja AI Studio, estableciendo los módulos, responsabilidades y flujo de comunicación entre los componentes.

El backend será el núcleo del sistema y actuará como la fuente de verdad para todos los datos, reglas de negocio y procesos de generación de documentos.

---

# Principios de Diseño

El backend se diseñará siguiendo los siguientes principios:

- Responsabilidad única (SRP)
- Bajo acoplamiento
- Alta cohesión
- Modularidad
- Escalabilidad
- Reutilización
- Separación entre negocio e IA

---

# Arquitectura General

                  REST API

                      │

             Document Controller

                      │

                Document Service

                      │

               Document Engine

        ┌─────────┼──────────┐

        ▼                    ▼

Business Layer         AI Layer

        ▼                    ▼

Repositories         AI Gateway

        ▼                    ▼

     Database         Claude Proxy

---

# Módulos del Sistema

## Client Module

Responsable de:

- Registrar clientes
- Consultar clientes
- Actualizar clientes
- Eliminar clientes

---

## Catalog Module

Responsable de:

- Productos
- Servicios
- Categorías
- Impuestos
- Precios

---

## Template Module

Responsable de:

- Plantillas HTML
- Configuración de documentos
- Versiones futuras

---

## Document Module

Responsable de:

- Crear documentos
- Validar documentos
- Guardar documentos
- Consultar historial

---

## AI Module

Responsable de:

- Construcción del contexto
- Selección del prompt
- Comunicación con Claude
- Validación de respuestas

---

## PDF Module

Responsable de:

- Render HTML
- Exportación PDF

---

## History Module

Responsable de:

- Consultar documentos
- Auditoría
- Historial

---

# Flujo de una Solicitud

1. El Frontend envía la solicitud.
2. El Controller valida el DTO.
3. El Service recibe la petición.
4. El Document Engine inicia el proceso.
5. Se ejecutan las reglas de negocio.
6. Se calculan valores.
7. Se construye el contexto.
8. AI Gateway prepara el prompt.
9. Claude genera el contenido.
10. Se valida la respuesta.
11. Se genera el HTML.
12. Se genera el PDF.
13. Se almacena el documento.
14. Se responde al Frontend.

---

# Capas del Backend

## Presentation Layer

- Controllers
- DTOs
- Pipes
- Validation

---

## Application Layer

- Use Cases
- Services
- Orquestación

---

## Domain Layer

- Entidades
- Reglas de negocio
- Value Objects
- Interfaces

---

## Infrastructure Layer

- Prisma
- Base de datos
- Claude Proxy
- Puppeteer
- Archivos

---

# Responsabilidades

## Controllers

Solo reciben solicitudes HTTP.

Nunca implementan lógica de negocio.

---

## Services

Orquestan el flujo de trabajo.

No realizan cálculos complejos.

---

## Document Engine

Coordina toda la generación de documentos.

---

## AI Gateway

Aísla completamente el proveedor de IA.

---

## Repositories

Persistencia.

Nunca contienen reglas de negocio.

---

# Manejo de Errores

Errores de validación

↓

Errores de negocio

↓

Errores de IA

↓

Errores de infraestructura

Cada categoría tendrá un tratamiento específico.

---

# Beneficios

- Fácil mantenimiento
- Fácil escalabilidad
- Bajo acoplamiento
- Componentes reutilizables
- Facilidad de pruebas unitarias
- Independencia del proveedor de IA

---

# Conclusiones

El backend será el núcleo del sistema.

Toda decisión relacionada con datos, cálculos, validaciones y reglas de negocio permanecerá bajo su control.

Claude participará únicamente en la generación del contenido textual mediante un módulo desacoplado (AI Gateway), garantizando una arquitectura robusta y preparada para evolucionar.