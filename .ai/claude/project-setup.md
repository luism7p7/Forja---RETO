# Claude Project Setup

## Objetivo

Definir la configuración recomendada para utilizar Claude Projects y Claude Code durante el desarrollo de Forja AI Studio.

El objetivo es mantener un contexto consistente, reducir el consumo de tokens y garantizar que Claude comprenda la arquitectura y las reglas del proyecto.

---

# Estructura recomendada

.ai/

├── claude/
│   ├── CLAUDE.md
│   ├── workflow.md
│   ├── coding-standards.md
│   ├── architecture.md
│   ├── context.md
│   └── project-setup.md
│
├── prompts/
│
├── skills/
│
├── templates/
│
└── checklists/

---

# Claude Project

Crear un Project específico para Forja AI Studio.

Todas las conversaciones del desarrollo deberán realizarse dentro de este Project.

---

# Project Instructions

Las instrucciones del proyecto deberán referenciar:

- CLAUDE.md

No duplicar reglas en las conversaciones.

---

# Project Knowledge

Mantener únicamente documentación estable.

Recomendado:

- Arquitectura general
- Convenciones
- Workflow
- Coding Standards
- Context Engineering
- Prompt Engineering

---

# No incluir

Nunca agregar:

- node_modules
- dist
- coverage
- logs
- capturas
- builds
- backups
- archivos temporales

---

# Conversaciones

Una conversación por:

- Feature
- Módulo
- Refactor importante
- Investigación

Evitar conversaciones extremadamente largas.

---

# Gestión del contexto

Antes de iniciar una conversación:

1. Revisar el objetivo.
2. Identificar el módulo.
3. Compartir únicamente el contexto necesario.

---

# Pensamiento Extendido

Utilizar únicamente para:

- Arquitectura
- Diseño
- Optimización
- Debugging complejo

No utilizar para tareas repetitivas.

---

# Actualización del conocimiento

Cuando cambie la arquitectura:

Actualizar:

- architecture.md
- CLAUDE.md
- workflow.md

---

# Versionado

Toda la documentación estará bajo control de versiones mediante Git.

No crear múltiples versiones del mismo archivo.

---

# Objetivo Final

Claude debe trabajar con el menor contexto posible, manteniendo siempre una comprensión correcta del proyecto.  