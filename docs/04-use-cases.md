# 04. Use Cases

## Objetivo

Definir las interacciones entre los actores y el sistema, describiendo los procesos principales que soportan la generación de documentos comerciales mediante Inteligencia Artificial.

Los casos de uso servirán como base para el diseño del backend, la API, la interfaz de usuario y la integración con Claude.

---

# 1. Actores

## Usuario Comercial

Responsable de crear y gestionar documentos comerciales.

## Sistema

Coordina la lógica de negocio, cálculos, validaciones e integración con Claude.

## Claude AI

Genera contenido textual a partir del contexto preparado por el sistema.

---

# 2. Diagrama conceptual de casos de uso

Usuario Comercial

├── Gestionar Clientes

├── Gestionar Productos

├── Gestionar Plantillas

├── Crear Cotización

├── Crear Propuesta Comercial

├── Crear Ficha Técnica

├── Crear Respuesta a Licitación

├── Consultar Historial

└── Exportar Documento

---

# UC-01 Gestionar Clientes

## Objetivo

Permitir administrar los clientes utilizados en los documentos comerciales.

### Actor principal

Usuario Comercial

### Precondiciones

El sistema se encuentra disponible.

### Flujo principal

1. Abrir módulo Clientes.
2. Registrar o editar información.
3. Guardar cambios.
4. El sistema valida la información.
5. El sistema almacena el cliente.

### Postcondición

El cliente queda disponible para futuras cotizaciones.

---

# UC-02 Gestionar Productos

## Objetivo

Administrar productos y servicios.

### Flujo

1. Registrar producto.
2. Definir precio.
3. Definir impuesto.
4. Guardar catálogo.

---

# UC-03 Crear Cotización

## Objetivo

Generar automáticamente una cotización profesional.

### Actor

Usuario Comercial

### Precondiciones

Debe existir:

- Cliente.
- Productos.
- Plantilla.

### Flujo principal

1. Seleccionar cliente.
2. Seleccionar productos.
3. Ingresar cantidades.
4. Backend calcula subtotales.
5. Backend calcula impuestos.
6. Backend construye el contexto.
7. AI Gateway envía solicitud a Claude.
8. Claude genera el contenido.
9. Backend valida la respuesta.
10. Mostrar vista previa.
11. Usuario confirma.
12. Guardar documento.
13. Exportar PDF.

### Flujos alternativos

A1. Cliente inexistente.

El sistema solicita registrar un cliente.

A2. Producto inexistente.

El sistema impide continuar.

A3. Error del servicio de IA.

El sistema informa el error y permite reintentar.

### Postcondición

La cotización queda almacenada.

---

# UC-04 Crear Propuesta Comercial

## Objetivo

Generar una propuesta personalizada.

### Flujo

1. Seleccionar cliente.
2. Definir necesidades.
3. Seleccionar servicios.
4. Backend construye contexto.
5. Claude redacta propuesta.
6. Mostrar vista previa.
7. Exportar documento.

---

# UC-05 Crear Ficha Técnica

## Objetivo

Generar automáticamente la ficha técnica de un producto.

### Flujo

1. Seleccionar producto.
2. Recuperar información.
3. Construir contexto.
4. Claude organiza el contenido.
5. Mostrar resultado.

---

# UC-06 Crear Respuesta a Licitación

## Objetivo

Generar una respuesta estructurada para una licitación.

### Flujo

1. Registrar requisitos.
2. Asociar productos y servicios.
3. Backend construye contexto.
4. Claude redacta la propuesta.
5. Validar cumplimiento.
6. Exportar documento.

---

# UC-07 Consultar Historial

## Objetivo

Consultar documentos previamente generados.

### Flujo

1. Abrir historial.
2. Filtrar documentos.
3. Visualizar documento.
4. Descargar PDF.

---

# UC-08 Exportar Documento

## Objetivo

Generar un PDF profesional.

### Flujo

1. Seleccionar documento.
2. Generar HTML.
3. Renderizar PDF.
4. Descargar archivo.

---

# Relación entre Casos de Uso

Crear Cotización

│

├── Incluye → Gestionar Clientes

├── Incluye → Gestionar Productos

├── Incluye → Construir Contexto

├── Incluye → Generar Documento IA

├── Incluye → Guardar Documento

└── Incluye → Exportar PDF

---

# Conclusiones

Los casos de uso representan el comportamiento esperado del sistema desde la perspectiva del usuario.

Todos los procesos de generación siguen un flujo común:

Validación → Cálculo → Construcción de Contexto → IA → Validación → Vista Previa → Persistencia → Exportación

Este flujo servirá como base para el diseño de la arquitectura del sistema.