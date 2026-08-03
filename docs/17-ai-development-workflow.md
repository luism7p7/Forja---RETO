# 17. AI Development Workflow

## Objetivo

Definir un flujo de trabajo estandarizado para desarrollar Forja AI Studio utilizando Inteligencia Artificial como asistente de ingeniería.

El objetivo es garantizar consistencia, calidad, trazabilidad y un uso eficiente del contexto durante todo el ciclo de desarrollo.

---

# Filosofía

La Inteligencia Artificial acelera el desarrollo, pero nunca reemplaza el criterio del desarrollador.

Toda implementación debe:

- Comprenderse.
- Revisarse.
- Validarse.
- Probarse.

La IA propone.

El desarrollador decide.

---

# Principios

- Una tarea = una responsabilidad.
- Nunca generar módulos completos de una sola vez.
- Siempre respetar la arquitectura.
- Minimizar el contexto enviado.
- Mantener conversaciones enfocadas.
- Validar antes de integrar.

---

# Flujo General

Planificación

↓

Preparación del contexto

↓

Implementación

↓

Revisión

↓

Pruebas

↓

Refactor (si aplica)

↓

Commit

↓

Documentación

---

# Etapa 1 - Planificación

Antes de escribir código responder:

- ¿Qué problema resuelve esta tarea?
- ¿Qué módulo será afectado?
- ¿Qué documentos debo consultar?
- ¿Qué archivos podrían modificarse?
- ¿Qué criterio de aceptación tiene?

Si no se puede responder alguna pregunta, no iniciar la implementación.

---

# Etapa 2 - Preparación del contexto

Leer únicamente:

- CLAUDE.md
- Documento de arquitectura relacionado
- Caso de uso
- Interfaces necesarias

Nunca cargar el proyecto completo.

---

# Etapa 3 - Implementación

Solicitar una única tarea por conversación.

Ejemplos:

✔ Crear DTO

✔ Crear Repository

✔ Crear Controller

✔ Crear Use Case

✔ Crear pruebas

Incorrecto:

"Implementa todo el módulo."

---

# Etapa 4 - Auto revisión

Antes de aceptar el código generado revisar:

Arquitectura

SOLID

Naming

Tipado

Duplicación

Manejo de errores

Legibilidad

---

# Etapa 5 - Testing

Ejecutar:

- pruebas unitarias
- pruebas de integración (cuando aplique)
- validación manual

No integrar código sin validar.

---

# Etapa 6 - Refactor

Solo si existe una mejora clara.

Nunca refactorizar por gusto.

Nunca modificar otros módulos sin autorización.

---

# Etapa 7 - Commit

Un commit representa una única responsabilidad.

Ejemplos:

feat(client): create client entity

feat(document): add quote generation use case

fix(ai): validate prompt variables

refactor(api): simplify controller

test(document): add unit tests

---

# Etapa 8 - Documentación

Actualizar únicamente la documentación afectada.

No modificar documentos sin relación con la tarea.

---

# Uso del Pensamiento Extendido

Activarlo únicamente cuando la tarea implique:

- Arquitectura
- Diseño
- Refactor complejo
- Optimización
- Debugging difícil

No utilizarlo para:

- CRUD simples
- DTO
- Interfaces
- Validaciones básicas
- Configuración repetitiva

---

# Reglas Obligatorias

Nunca:

- cambiar arquitectura
- mover carpetas
- instalar librerías sin autorización
- modificar otros módulos
- eliminar código existente
- renombrar archivos sin aprobación

Siempre:

- respetar Clean Architecture
- usar TypeScript estricto
- crear código legible
- explicar decisiones si existe ambigüedad

---

# Estrategia para ahorrar tokens

✔ Dividir tareas grandes.

✔ Limitar el contexto.

✔ Reutilizar documentación.

✔ Usar Skills.

✔ Evitar prompts gigantes.

✔ No solicitar varias implementaciones simultáneamente.

---

# Criterios de aceptación

Una tarea se considera terminada únicamente si:

- Compila.
- Cumple la arquitectura.
- Tiene tipado correcto.
- No rompe otros módulos.
- Tiene pruebas cuando corresponda.
- Está documentada si aplica.

---

# Checklist antes de aceptar código

□ ¿Respeta la arquitectura?

□ ¿Respeta SOLID?

□ ¿Tiene tipado fuerte?

□ ¿El código es simple?

□ ¿Se puede leer fácilmente?

□ ¿No hay lógica duplicada?

□ ¿No modificó archivos innecesarios?

□ ¿Hay pruebas?

□ ¿La tarea cumple el objetivo?

---

# Conclusión

El desarrollo asistido por IA debe ser incremental, controlado y verificable.

Cada conversación con Claude debe tener un alcance limitado y un objetivo claro para maximizar la calidad del código y minimizar el consumo de contexto.