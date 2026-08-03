# 13. Context Engineering

## Objetivo

Definir la estrategia de gestión del contexto para Claude Code, con el objetivo de maximizar la calidad de las respuestas, reducir el consumo de tokens y mantener la consistencia durante todo el desarrollo.

El Context Engineering establece qué información necesita Claude, cómo acceder a ella y cómo evitar el uso de contexto innecesario.

---

# Principios

El contexto enviado a Claude debe ser:

- Preciso.
- Suficiente.
- Relevante.
- Modular.
- Reutilizable.
- Determinístico.

Cada token consumido debe aportar valor al desarrollo.

---

# Principio Fundamental

Nunca proporcionar más contexto del necesario.

Claude debe trabajar únicamente con la información requerida para completar la tarea solicitada.

---

# Objetivos

- Reducir el consumo de tokens.
- Mejorar la precisión de Claude.
- Evitar respuestas inconsistentes.
- Facilitar el mantenimiento del contexto.
- Reutilizar información entre tareas.

---

# Estrategias

## Contexto Progresivo

Claude recibirá únicamente el contexto necesario para la tarea actual.

Incorrecto

Todo el proyecto.

Correcto

Arquitectura del módulo correspondiente.

Caso de uso.

Archivo relacionado.

---

## Modularidad

El conocimiento estará dividido en documentos pequeños.

Ejemplo

Arquitectura

Backend

Frontend

IA

API

Base de datos

Prompts

Skills

---

## Contexto Persistente

La información permanente se almacenará en archivos dedicados dentro de `.claude/`.

Esto evita repetir instrucciones en cada conversación.

---

## Tareas Pequeñas

Cada solicitud a Claude deberá tener un único objetivo.

Ejemplo

Crear DTO.

Crear Controller.

Crear Caso de Uso.

Crear Test.

Nunca varias tareas complejas al mismo tiempo.

---

## Contexto Relevante

Antes de enviar una solicitud se debe verificar:

¿Claude necesita este archivo?

Si la respuesta es no, el archivo no debe incluirse.

---

## Evitar Contexto Inútil

Nunca utilizar como contexto:

- node_modules
- dist
- coverage
- logs
- capturas
- imágenes
- PDFs
- backups
- archivos temporales

---

## Documentación Modular

La documentación se dividirá por responsabilidades.

No existirán documentos gigantes.

---

## Código Modular

Los archivos deberán mantenerse pequeños.

Objetivo:

- menos de 300 líneas por archivo.
- funciones menores de 40 líneas cuando sea posible.
- clases con una única responsabilidad.

---

## Lectura Guiada

Claude leerá la documentación siguiendo este orden:

1. CLAUDE.md
2. Documento de arquitectura relacionado.
3. Módulo correspondiente.
4. Tarea específica.

Nunca todo el proyecto.

---

## Contexto Versionado

Los prompts y documentos importantes tendrán control de versiones mediante Git.

Nunca duplicar archivos por versión.

---

# Beneficios

- Menor consumo de tokens.
- Respuestas más consistentes.
- Mayor velocidad.
- Mejor comprensión del proyecto.
- Menor costo.
- Desarrollo más predecible.

---

# Conclusiones

El Context Engineering será un componente fundamental del proyecto.

Toda interacción con Claude deberá diseñarse para proporcionar únicamente el contexto necesario, evitando información irrelevante y favoreciendo tareas pequeñas, modulares y altamente especializadas.