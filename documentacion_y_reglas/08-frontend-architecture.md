# 08. Frontend Architecture

## Objetivo

Definir la arquitectura del frontend de Forja AI Studio, estableciendo la organización de módulos, componentes, navegación y comunicación con el backend.

El frontend será responsable exclusivamente de la interacción con el usuario y la presentación de la información.

Toda la lógica de negocio permanecerá en el backend.

---

# Principios

El frontend seguirá los siguientes principios:

- Componentes reutilizables.
- Separación entre UI y lógica.
- Estado centralizado.
- Comunicación mediante API REST.
- Diseño responsive.
- Bajo acoplamiento.

---

# Arquitectura General

Usuario

↓

React

↓

Pages

↓

Components

↓

Hooks

↓

Services

↓

REST API

↓

Backend

---

# Módulos

## Dashboard

Muestra:

- Estadísticas
- Documentos recientes
- Accesos rápidos

---

## Clientes

Permite:

- Crear
- Editar
- Buscar
- Eliminar

---

## Catálogo

Gestiona:

- Productos
- Servicios
- Categorías

---

## Documentos

Permite:

- Crear cotizaciones
- Crear propuestas
- Crear fichas técnicas
- Crear licitaciones

---

## Historial

Permite:

- Buscar documentos
- Visualizar documentos
- Descargar PDF

---

# Componentes

Navbar

Sidebar

Layout

Button

Input

Select

Modal

DocumentPreview

Loading

Toast

Card

Table

---

# Flujo de Navegación

Dashboard

↓

Nuevo Documento

↓

Seleccionar Cliente

↓

Seleccionar Productos

↓

Vista Previa

↓

Generar Documento

↓

Descargar PDF

---

# Gestión del Estado

React Query

↓

Consultas

Mutaciones

Cache

---

# Comunicación

Frontend

↓

Axios

↓

REST API

↓

NestJS

---

# Manejo de Errores

Errores de validación.

Errores de red.

Errores de IA.

Errores del servidor.

Cada uno tendrá una presentación específica.

---

# Beneficios

- Reutilización.
- Fácil mantenimiento.
- Escalabilidad.
- Experiencia consistente.
- Componentes independientes.

---

# Conclusiones

El frontend se diseñará como una aplicación modular basada en componentes reutilizables.

Toda la lógica de negocio permanecerá en el backend, permitiendo mantener una separación clara entre presentación y dominio.