# Claude Code Playbook

## Objetivo

Definir el flujo operativo para desarrollar Forja AI Studio utilizando Claude Code de forma consistente, eficiente y alineada con la arquitectura del proyecto.

Este documento sirve como guía diaria para el equipo de desarrollo.

---

# Principios

- Una conversación = una Feature.
- Una tarea = una responsabilidad.
- Arquitectura primero.
- Implementación después.
- Validar siempre.
- Nunca improvisar.

---

# Flujo de trabajo

## Paso 1 - Comprender la tarea

Antes de pedir código responder:

- ¿Qué problema resuelve?
- ¿Qué módulo afecta?
- ¿Qué archivos deben modificarse?
- ¿Qué documentos debo consultar?

---

## Paso 2 - Preparar contexto

Compartir únicamente:

- CLAUDE.md
- Documento de arquitectura relacionado
- Caso de uso
- Interfaces necesarias

Nunca compartir todo el proyecto.

---

## Paso 3 - Solicitar implementación

Solicitar únicamente una responsabilidad.

Ejemplos:

✔ Crear DTO

✔ Crear Controller

✔ Crear Repository

✔ Crear Use Case

✔ Crear Test

Nunca:

"Implementa todo el módulo."

---

## Paso 4 - Revisar la respuesta

Verificar:

- Arquitectura
- SOLID
- Clean Code
- Tipado
- Manejo de errores
- Simplicidad

---

## Paso 5 - Ejecutar pruebas

Antes de integrar:

- Compilar
- Ejecutar pruebas
- Validar comportamiento

---

## Paso 6 - Commit

Un commit = una responsabilidad.

---

# Cómo iniciar una Feature

1. Leer arquitectura.
2. Revisar módulo.
3. Abrir conversación nueva.
4. Definir objetivo.
5. Implementar incrementalmente.

---

# Cómo crear un DTO

Objetivo:

Crear únicamente el DTO solicitado.

No modificar otros archivos.

No crear servicios.

No crear controladores.

---

# Cómo crear un Controller

Objetivo:

Crear únicamente el Controller.

No implementar lógica de negocio.

Delegar toda la lógica al Use Case correspondiente.

---

# Cómo crear un Use Case

Responsabilidades:

- Orquestar la operación.
- Validar reglas de aplicación.
- Invocar repositorios.
- No acceder directamente a la base de datos.

---

# Cómo crear un Repository

Responsabilidades:

- Persistencia.
- Consultas.
- Mapeo de entidades.

Nunca incluir lógica de negocio.

---

# Cómo crear pruebas

Solicitar:

- Casos exitosos.
- Casos de error.
- Casos límite.

---

# Cómo pedir un refactor

Indicar:

- Alcance.
- Objetivo.
- Restricciones.

Nunca permitir refactors masivos.

---

# Uso del pensamiento extendido

Usar para:

- Arquitectura
- Optimización
- Debugging complejo
- Diseño

No usar para:

- CRUD simples
- DTO
- Interfaces
- Configuración

---

# Gestión del contexto

Cuando una conversación sea muy larga:

Crear una nueva.

Compartir únicamente el contexto necesario.

---

# Uso de Skills

Antes de escribir prompts complejos:

Verificar si existe una Skill adecuada.

Preferir Skills antes que prompts gigantes.

---

# Checklist antes de aceptar código

□ Compila.

□ Sigue la arquitectura.

□ Tiene tipado fuerte.

□ Es legible.

□ Tiene pruebas.

□ No modifica otros módulos.

□ No agrega dependencias.

□ Cumple el objetivo.

---

# Errores comunes

Nunca:

- pedir múltiples features juntas
- compartir todo el proyecto
- aceptar código sin revisión
- confiar en cálculos del modelo
- modificar arquitectura durante una implementación

---

# Filosofía

Claude acelera el desarrollo.

La calidad sigue siendo responsabilidad del equipo.    