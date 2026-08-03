# 16. Claude Project Setup

## Objetivo

Definir cómo preparar Claude Projects y Claude Code para trabajar eficientemente con Forja AI Studio.

El objetivo es minimizar el consumo de contexto, mejorar la calidad de las respuestas y mantener una forma de trabajo consistente durante todo el desarrollo.

---

# Principios

Claude debe:

- conocer la arquitectura
- conocer las reglas
- conocer las convenciones
- trabajar por tareas pequeñas
- nunca improvisar

---

# Organización

El proyecto tendrá una carpeta exclusiva para Claude.

.claude/

---

# Estructura

.claude/

CLAUDE.md

architecture.md

workflow.md

coding-standards.md

context.md

project-structure.md

checklists/

skills/

prompts/

---

# Claude Project

El proyecto de Claude tendrá:

## Instructions

Referencia principal:

CLAUDE.md

---

## Project Knowledge

Se cargarán únicamente documentos relevantes.

Nunca documentos innecesarios.

---

# Documentación recomendada

architecture-overview.md

backend-architecture.md

frontend-architecture.md

ai-architecture.md

database-design.md

api-design.md

document-generation-pipeline.md

---

# Documentación que NO debe cargarse

logs

dist

coverage

node_modules

build

capturas

pdfs

backups

archivos temporales

---

# Flujo recomendado

Usuario

↓

Claude Project

↓

CLAUDE.md

↓

Documentación

↓

Skills

↓

Tarea específica

---

# Actualización

Cada vez que cambie la arquitectura deberá actualizarse:

CLAUDE.md

Architecture

Workflow

---

# Beneficios

Menor consumo de tokens

Mayor consistencia

Mayor velocidad

Mayor precisión

---

# Conclusión

Claude Projects será utilizado como memoria permanente del proyecto y no como un lugar para almacenar cualquier documento.