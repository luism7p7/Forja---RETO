# 18. Agent Skills

## Objetivo

Definir la estrategia para crear y organizar las Agent Skills utilizadas por Claude durante el desarrollo de Forja AI Studio.

Las Skills encapsulan conocimiento especializado y permiten que Claude active únicamente la información necesaria para cada tarea.

---

# Filosofía

Cada Skill representa un único especialista.

Una Skill nunca debe resolver múltiples responsabilidades.

Debe ser:

- Pequeña
- Reutilizable
- Fácil de mantener
- Fácil de descubrir
- Fácil de activar

---

# Principios

- Una Skill = una responsabilidad.
- Conocimiento altamente especializado.
- Sin duplicación.
- Modular.
- Versionable.

---

# Organización

.ai/

skills/

backend/

frontend/

database/

ai/

quality/

documentation/

devops/

---

# Backend

Ejemplos

create-controller

create-usecase

create-service

create-repository

review-clean-architecture

review-api

---

# Frontend

create-page

create-component

create-form

review-ui

review-accessibility

---

# Database

create-prisma-schema

create-migration

review-schema

optimize-query

---

# AI

create-prompt

validate-prompt

build-context

review-output

prompt-refactor

---

# Quality

review-tests

security-review

performance-review

documentation-review

---

# Documentation

create-adr

update-readme

create-sequence-diagram

create-class-diagram

---

# DevOps

docker-review

github-actions

lint-review

deployment-check

---

# Estructura de una Skill

Cada Skill tendrá:

SKILL.md

documentación

ejemplos

scripts (cuando aplique)

---

# Activación

Claude decidirá activar una Skill utilizando:

- nombre
- descripción
- contexto de la tarea

Por ello la descripción debe indicar claramente:

- Qué hace
- Cuándo utilizarla
- Qué no hace

---

# Buenas prácticas

- Descripciones específicas.
- No mezclar responsabilidades.
- Evitar Skills gigantes.
- Mantener ejemplos actualizados.

---

# Antipatrones

Nunca crear Skills como:

backend

frontend

database

Porque son demasiado amplias.

---

# Beneficios

- Menor consumo de contexto.
- Mejor precisión.
- Mayor reutilización.
- Fácil mantenimiento.
- Mejor descubrimiento por Claude.

---

# Conclusión

Las Agent Skills constituyen una biblioteca de especialistas reutilizables que permiten trabajar con Claude Code de forma modular y altamente eficiente.