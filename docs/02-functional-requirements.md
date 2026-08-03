# 02. Functional Requirements

## Objetivo

Definir todas las funcionalidades que el sistema debe ofrecer para satisfacer las necesidades del negocio.

---

# 1. Introducción

La plataforma Forja AI Studio tiene como objetivo automatizar la generación de documentos comerciales mediante Inteligencia Artificial, utilizando información estructurada proporcionada por el usuario.

Los requisitos funcionales describen el comportamiento esperado del sistema sin entrar en detalles de implementación.

---

# 2. Gestión de Clientes

RF-001

El sistema deberá permitir registrar clientes ficticios.

RF-002

El sistema deberá permitir editar clientes.

RF-003

El sistema deberá permitir consultar clientes.

RF-004

El sistema deberá permitir eliminar clientes.

---

# 3. Gestión de Productos

RF-005

Registrar productos.

RF-006

Registrar servicios.

RF-007

Actualizar precios.

RF-008

Consultar catálogo.

RF-009

Gestionar impuestos asociados.

---

# 4. Gestión de Plantillas

RF-010

Registrar plantillas.

RF-011

Editar plantillas.

RF-012

Asignar una plantilla a cada tipo de documento.

RF-013

Versionar plantillas.

---

# 5. Generación de Documentos

RF-014

Crear cotizaciones.

RF-015

Crear propuestas comerciales.

RF-016

Crear fichas técnicas.

RF-017

Crear respuestas a licitaciones.

RF-018

Generar vista previa.

RF-019

Guardar documento generado.

RF-020

Exportar PDF.

---

# 6. Integración con Claude

RF-021

Construir automáticamente el contexto.

RF-022

Enviar la solicitud al proxy.

RF-023

Procesar la respuesta.

RF-024

Detectar errores del servicio.

RF-025

Registrar historial de generación.

---

# 7. Gestión del Historial

RF-026

Consultar documentos generados.

RF-027

Filtrar por cliente.

RF-028

Filtrar por tipo.

RF-029

Reutilizar información de un documento anterior.

---

# 8. Validaciones

RF-030

Validar campos obligatorios.

RF-031

Validar cantidades positivas.

RF-032

Validar precios.

RF-033

Calcular subtotales.

RF-034

Calcular impuestos.

RF-035

Calcular total.

---

# 9. Exportación

RF-036

Exportar PDF.

RF-037

Visualizar HTML.

RF-038

Descargar documento.

---

# 10. Auditoría

RF-039

Registrar fecha de generación.

RF-040

Registrar usuario.

RF-041

Registrar tipo de documento.

RF-042

Registrar estado.

---

# Conclusiones

El sistema deberá centralizar toda la lógica de negocio relacionada con la generación de documentos comerciales, manteniendo la Inteligencia Artificial únicamente como responsable de la generación del contenido textual.

Las reglas de negocio, cálculos y validaciones permanecerán bajo control del backend para garantizar consistencia y confiabilidad.