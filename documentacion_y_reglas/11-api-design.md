# 11. API Design

## Objetivo

Definir el diseño de la API REST que permitirá la comunicación entre el Frontend y el Backend.

La API seguirá principios RESTful, utilizará JSON como formato de intercambio y estará diseñada para ser consumida tanto por la aplicación web como por posibles integraciones futuras.

---

# Principios

- RESTful
- Stateless
- Versionada
- Consistente
- Validada
- Documentada con OpenAPI (Swagger)

---

# Base URL

/api/v1

---

# Módulos

- Clients
- Catalog
- Templates
- Documents
- History

---

# Endpoints

## Clientes

GET /clients

GET /clients/{id}

POST /clients

PUT /clients/{id}

DELETE /clients/{id}

---

## Catálogo

GET /catalog

GET /catalog/{id}

POST /catalog

PUT /catalog/{id}

DELETE /catalog/{id}

---

## Plantillas

GET /templates

GET /templates/{id}

POST /templates

PUT /templates/{id}

---

## Documentos

POST /documents/generate

GET /documents

GET /documents/{id}

GET /documents/{id}/preview

GET /documents/{id}/pdf

DELETE /documents/{id}

---

## Historial

GET /history

GET /history/{id}

---

# Generación de Documento

POST /documents/generate

Request

{
  "documentType": "QUOTE",
  "clientId": "...",
  "templateId": "...",
  "items": [],
  "notes": "",
  "requirements": ""
}

---

Response

{
  "documentId": "...",
  "status": "generated",
  "previewUrl": "...",
  "pdfUrl": "..."
}

---

# Códigos HTTP

200 OK

201 Created

400 Bad Request

401 Unauthorized

404 Not Found

422 Validation Error

500 Internal Server Error

502 Claude Proxy Error

---

# Manejo de Errores

Todas las respuestas seguirán la misma estructura.

{
    "success": false,
    "error": {
        "code": "...",
        "message": "...",
        "details": []
    }
}

---

# Paginación

GET /documents?page=1&pageSize=10

---

# Filtros

/clientId

/type

/status

/date

---

# Versionado

La API será versionada.

/api/v1

---

# Swagger

Toda la API será documentada automáticamente mediante OpenAPI.

---

# Seguridad

Validación mediante DTO.

Validación con Zod o class-validator.

Sanitización de entradas.

---

# Conclusiones

La API fue diseñada para desacoplar completamente el Frontend del Backend, ofreciendo una interfaz consistente, extensible y preparada para futuras integraciones.