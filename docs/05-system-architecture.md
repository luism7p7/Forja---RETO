# 05. Architecture Overview

## Objetivo

Definir la arquitectura general de la plataforma Forja AI Studio, describiendo los principales componentes, sus responsabilidades y la interacción entre ellos.

La arquitectura sigue una separación estricta de responsabilidades, donde el backend controla la lógica de negocio y Claude se utiliza exclusivamente como motor de generación de lenguaje.

---

# Principios Arquitectónicos

La solución fue diseñada siguiendo los siguientes principios:

- Separación de responsabilidades.
- Backend como fuente de verdad.
- IA desacoplada del negocio.
- Arquitectura modular.
- Componentes reutilizables.
- Bajo acoplamiento.
- Alta cohesión.
- Escalabilidad.
- Mantenibilidad.

---

# Visión General

                   Usuario

                      │

                      ▼

             React + Vite

                      │

                REST API

                      │

                      ▼

                 NestJS API

                      │

      ┌───────────────┼──────────────┐

      ▼                               ▼

Business Layer                AI Layer

      ▼                               ▼

Database                  Claude Proxy

---

# Componentes

## Frontend

Responsable de:

- Capturar información.
- Mostrar resultados.
- Gestionar navegación.
- Mostrar vista previa.
- Descargar documentos.

---

## Backend

Responsable de:

- Validaciones.
- Reglas de negocio.
- Gestión de datos.
- Construcción del contexto.
- Comunicación con Claude.
- Persistencia.
- Exportación.

---

## Claude

Responsable únicamente de:

- Redacción.
- Personalización.
- Organización del contenido.

Nunca:

- Calcula.
- Valida.
- Accede a la base de datos.

---

## Base de Datos

Responsable de almacenar:

- Clientes.
- Productos.
- Servicios.
- Plantillas.
- Documentos.
- Historial.

---

# Flujo General

Usuario

↓

Frontend

↓

Backend

↓

Validación

↓

Business Rules

↓

Document Engine

↓

AI Gateway

↓

Claude

↓

Document Renderer

↓

PDF

↓

Usuario

---

# Decisiones Arquitectónicas

## DA-001

Toda regla de negocio pertenece al backend.

---

## DA-002

Toda generación de lenguaje pertenece a Claude.

---

## DA-003

Toda persistencia pertenece a la base de datos.

---

## DA-004

Toda comunicación con Claude pasa por AI Gateway.

---

## DA-005

Todos los documentos siguen el mismo pipeline.

---

# Calidad del Sistema

La arquitectura fue diseñada para garantizar:

- Escalabilidad.
- Mantenibilidad.
- Reutilización.
- Facilidad de pruebas.
- Bajo acoplamiento.
- Modularidad.

---

# Conclusiones

La solución adopta una arquitectura en capas donde cada componente tiene una única responsabilidad.

Esta separación facilita el crecimiento del sistema, simplifica el mantenimiento y permite incorporar nuevos tipos de documentos sin modificar la estructura principal.