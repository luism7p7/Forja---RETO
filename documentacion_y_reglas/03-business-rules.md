# 03. Business Rules

## Objetivo

Definir las reglas de negocio que gobiernan el comportamiento del sistema.

Estas reglas representan decisiones propias del dominio comercial y **no deben ser delegadas al modelo de Inteligencia Artificial**.

El backend será el único responsable de garantizar su cumplimiento.

---

# 1. Introducción

El sistema automatiza la generación de documentos comerciales utilizando Inteligencia Artificial como apoyo para la redacción.

Sin embargo, toda la lógica relacionada con cálculos, validaciones, integridad de datos y aplicación de políticas comerciales pertenece exclusivamente al sistema.

---

# 2. Principios del negocio

## BR-001
El sistema siempre utilizará información estructurada como fuente de verdad.

---

## BR-002

Los documentos comerciales solo podrán generarse utilizando datos previamente validados.

---

## BR-003

Los precios utilizados en los documentos deberán provenir del catálogo de productos registrado en el sistema.

Nunca serán inventados por la IA.

---

## BR-004

Las cantidades deberán ser mayores que cero.

---

## BR-005

Todos los cálculos financieros deberán realizarse en el backend.

Incluye:

- Subtotales
- Descuentos
- Impuestos
- Total

---

## BR-006

Claude nunca será responsable de calcular valores monetarios.

---

## BR-007

Claude únicamente generará lenguaje natural utilizando el contexto recibido.

---

## BR-008

La IA nunca agregará productos, servicios o condiciones comerciales que no existan en el contexto enviado.

---

## BR-009

Todo documento generado deberá mantener la estructura corporativa definida por la plantilla correspondiente.

---

## BR-010

Cada documento deberá quedar registrado en el historial del sistema.

---

# 3. Reglas para Clientes

## BR-011

Todo documento deberá estar asociado a un cliente.

---

## BR-012

El nombre del cliente es obligatorio.

---

## BR-013

Los datos del cliente podrán reutilizarse en futuras cotizaciones.

---

# 4. Reglas para Productos

## BR-014

Cada producto tendrá un precio unitario.

---

## BR-015

Cada producto podrá tener un impuesto asociado.

---

## BR-016

Los productos podrán utilizarse en distintos tipos de documentos.

---

# 5. Reglas para Plantillas

## BR-017

Cada tipo de documento utilizará una plantilla específica.

---

## BR-018

Las plantillas serán reutilizables.

---

## BR-019

La IA solo personalizará el contenido variable.

Nunca modificará la estructura general del documento.

---

# 6. Reglas para IA

## BR-020

Claude recibirá únicamente el contexto necesario.

---

## BR-021

Claude no accederá directamente a la base de datos.

---

## BR-022

Claude no tomará decisiones de negocio.

---

## BR-023

Claude no validará cálculos.

---

## BR-024

Claude no modificará precios.

---

## BR-025

Claude no aplicará impuestos.

---

## BR-026

Claude no decidirá descuentos.

---

## BR-027

Claude generará únicamente contenido textual.

---

# 7. Reglas para Exportación

## BR-028

Los documentos deberán poder visualizarse antes de exportarse.

---

## BR-029

Solo documentos válidos podrán exportarse.

---

## BR-030

La exportación conservará el formato corporativo.

---

# 8. Reglas para Historial

## BR-031

Todo documento generado deberá almacenarse.

---

## BR-032

El historial permitirá consultar documentos anteriores.

---

## BR-033

Los documentos podrán reutilizarse como referencia para nuevos documentos.

---

# 9. Responsabilidades

## Backend

Responsable de:

- Validar datos
- Gestionar clientes
- Gestionar productos
- Gestionar plantillas
- Calcular impuestos
- Calcular subtotales
- Calcular total
- Construir el contexto
- Enviar solicitudes a Claude
- Validar respuestas
- Guardar documentos

---

## Claude

Responsable únicamente de:

- Redactar contenido profesional
- Adaptar el tono del documento
- Organizar la información recibida
- Generar texto claro y coherente
- Mantener consistencia en la escritura

---

# Conclusiones

La arquitectura del sistema se basa en una separación estricta de responsabilidades.

El backend mantiene el control absoluto sobre los datos, cálculos y reglas de negocio, mientras que Claude actúa exclusivamente como un generador de contenido.

Este principio garantiza confiabilidad, mantenibilidad y facilidad para evolucionar el sistema.