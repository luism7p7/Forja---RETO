# 15. Prompt Registry

## Objetivo

Definir la organización, almacenamiento, versionado y reutilización de todos los prompts utilizados por Forja AI Studio.

El Prompt Registry centraliza los prompts del sistema y evita duplicación, inconsistencias y dependencia del código fuente.

---

# Filosofía

Los prompts son activos del proyecto.

No estarán incrustados dentro del código.

Serán administrados como recursos independientes.

---

# Objetivos

- Reutilización
- Versionado
- Escalabilidad
- Auditoría
- Fácil mantenimiento
- Bajo acoplamiento

---

# Organización

prompts/

shared/

documents/

development/

operations/

---

# Shared

Contiene bloques reutilizables.

Ejemplos:

role.md

tone.md

rules.md

output-format.md

company-style.md

---

# Documents

Prompts específicos para documentos.

quote.md

proposal.md

datasheet.md

tender.md

---

# Development

Prompts exclusivos para Claude Code.

create-module.md

create-controller.md

create-service.md

create-usecase.md

create-prisma-model.md

review-code.md

generate-tests.md

---

# Operations

Prompts utilizados para tareas internas.

quality-review.md

architecture-review.md

security-review.md

performance-review.md

documentation-review.md

---

# Versionado

Cada prompt tendrá:

Nombre

Versión

Autor

Fecha

Descripción

Historial de cambios

---

# Convención de nombres

Siempre utilizar:

kebab-case

Ejemplos

create-controller.md

generate-proposal.md

review-security.md

---

# Construcción del Prompt

Los prompts nunca se enviarán completos de forma manual.

El Prompt Builder ensamblará únicamente los bloques necesarios.

Ejemplo

role

+

rules

+

tone

+

quote

↓

Prompt Final

---

# Prompt Builder

Será responsable de:

Seleccionar bloques.

Resolver variables.

Insertar contexto.

Construir el prompt final.

---

# Variables

Los prompts utilizarán placeholders.

Ejemplo

{{client}}

{{company}}

{{products}}

{{requirements}}

{{totals}}

El reemplazo será realizado por el backend.

---

# Reglas

Nunca incluir:

- cálculos
- reglas de negocio
- información privada
- datos inventados

---

# Beneficios

- Reutilización
- Menor mantenimiento
- Menor consumo de tokens
- Fácil actualización
- Escalabilidad

---

# Conclusiones

El Prompt Registry será la fuente oficial de todos los prompts utilizados por el sistema.

Su diseño desacoplado permitirá evolucionar la solución sin modificar el código fuente.