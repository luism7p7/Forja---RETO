# 12. Document Generation Pipeline

## Objetivo

Definir el flujo completo que sigue cualquier documento comercial desde la solicitud del usuario hasta su generación, validación, almacenamiento y exportación.

El pipeline unifica el proceso para todos los tipos de documentos y garantiza consistencia, trazabilidad y reutilización.

---

# Filosofía

Todos los documentos seguirán exactamente el mismo proceso.

La única diferencia será la configuración utilizada para cada tipo de documento.

Esto evita duplicación de lógica y facilita la incorporación de nuevos documentos.

---

# Flujo General

Usuario

↓

Frontend

↓

REST API

↓

Validación

↓

Business Rules

↓

Financial Calculator

↓

Template Resolver

↓

Context Builder

↓

Prompt Builder

↓

AI Gateway

↓

Claude Proxy

↓

Claude

↓

Response Validator

↓

HTML Renderer

↓

PDF Generator

↓

Persistence

↓

Response

---

# Etapas del Pipeline

## 1. Recepción de la solicitud

Se recibe el DTO enviado por el frontend.

Validaciones:

- Campos obligatorios
- Cliente existente
- Productos válidos
- Cantidades válidas

---

## 2. Reglas de Negocio

Aplicación de reglas:

- Productos activos
- Impuestos
- Descuentos
- Moneda
- Restricciones

---

## 3. Financial Calculator

Calcula:

- Subtotal
- IVA
- Descuentos
- Total

Claude nunca participa en este proceso.

---

## 4. Template Resolver

Selecciona la plantilla adecuada según:

- Tipo de documento
- Idioma
- Configuración

---

## 5. Context Builder

Construye un contexto estructurado.

Incluye:

- Cliente
- Empresa
- Productos
- Totales
- Requisitos
- Plantilla
- Configuración

---

## 6. Prompt Builder

Combina:

- Prompt del sistema
- Reglas
- Estilo
- Contexto
- Formato esperado

---

## 7. AI Gateway

Envía la solicitud al proxy de Claude.

Gestiona:

- Reintentos
- Timeouts
- Registro de métricas

---

## 8. Claude

Genera únicamente el contenido textual.

No calcula.

No modifica precios.

No inventa información.

---

## 9. Response Validator

Verifica:

- Secciones obligatorias
- Formato
- Longitud
- Consistencia

---

## 10. HTML Renderer

Inserta el contenido generado dentro de la plantilla HTML.

---

## 11. PDF Generator

Convierte HTML a PDF.

---

## 12. Persistence

Guarda:

- Documento
- Contexto
- Prompt
- HTML
- PDF
- Historial de generación

---

## 13. Response

Retorna:

- Documento
- Vista previa
- URL del PDF

---

# Manejo de Errores

Cada etapa puede devolver errores específicos.

Validación

↓

Negocio

↓

IA

↓

Render

↓

Persistencia

---

# Beneficios

- Pipeline único
- Fácil mantenimiento
- Alta reutilización
- Escalabilidad
- Trazabilidad
- Auditoría

---

# Conclusiones

El Document Generation Pipeline centraliza todo el proceso de generación de documentos.

Esto permite mantener una arquitectura consistente, desacoplada y preparada para soportar nuevos tipos de documentos sin modificar el flujo principal.