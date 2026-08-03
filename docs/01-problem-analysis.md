# 01. Problem Analysis

## Proyecto

Forja AI Studio

Generador Inteligente de Documentos Comerciales utilizando Claude AI.

---

# 1. Descripción del problema

Las pequeñas y medianas empresas (PYMES) dedican una cantidad considerable de tiempo a la elaboración de documentos comerciales como cotizaciones, propuestas comerciales, fichas técnicas y respuestas a licitaciones.

Generalmente la información necesaria para construir estos documentos se encuentra distribuida entre diferentes archivos, listas de precios, plantillas, catálogos y documentos anteriores.

Como consecuencia:

- Se pierde tiempo buscando información.
- Se repite trabajo.
- Se producen errores de digitación.
- Existen inconsistencias entre documentos.
- La respuesta al cliente es lenta.

Todo esto disminuye la competitividad de la empresa y reduce las oportunidades comerciales.

---

# 2. Contexto del negocio

Una PYME necesita responder rápidamente a solicitudes comerciales sin sacrificar la calidad de los documentos.

Los documentos deben:

- mantener la identidad corporativa;
- utilizar información consistente;
- incorporar precios actualizados;
- adaptarse a cada cliente;
- reducir el trabajo manual.

La Inteligencia Artificial puede ayudar a automatizar la redacción del documento, mientras que el sistema conserva el control de los datos y reglas de negocio.

---

# 3. Objetivos del negocio

- Reducir el tiempo necesario para generar documentos comerciales.
- Mejorar la consistencia entre documentos.
- Disminuir errores manuales.
- Facilitar la personalización para cada cliente.
- Incrementar la productividad del equipo comercial.

---

# 4. Objetivos técnicos

- Integrar Claude mediante el proxy proporcionado por el reto.
- Mantener separadas la lógica de negocio y la IA.
- Diseñar una arquitectura modular.
- Utilizar plantillas reutilizables.
- Validar cálculos antes de generar documentos.
- Permitir la exportación a PDF.

---

# 5. Alcance

La plataforma permitirá generar:

- Cotizaciones
- Propuestas comerciales
- Fichas técnicas
- Respuestas a licitaciones

Utilizando únicamente datos ficticios.

No se implementarán procesos administrativos como:

- Facturación
- Inventario
- Contabilidad
- CRM completo

---

# 6. Actores

## Usuario Comercial

Responsable de generar documentos comerciales.

## Backend

Gestiona datos, reglas de negocio y comunicación con Claude.

## Claude AI

Genera el contenido textual del documento.

## Base de Datos

Almacena la información estructurada.

---

# 7. Problemas identificados

- Elaboración manual de documentos.
- Información distribuida.
- Errores de cálculo.
- Errores de digitación.
- Documentos inconsistentes.
- Baja reutilización.
- Tiempos elevados de respuesta.

---

# 8. Solución propuesta

Construir una plataforma web capaz de generar automáticamente documentos comerciales utilizando Inteligencia Artificial.

El sistema será responsable de:

- gestionar datos;
- calcular valores;
- validar información;
- construir el contexto.

Claude será responsable únicamente de generar contenido profesional utilizando dicha información.

---

# 9. Beneficios esperados

- Reducción del tiempo de elaboración.
- Mayor productividad.
- Menos errores.
- Mayor consistencia.
- Mejor imagen corporativa.
- Mayor velocidad de respuesta.

---

# 10. Restricciones

- Uso obligatorio del proxy de Claude.
- Uso exclusivo de datos ficticios.
- No utilizar información privada.
- Proyecto orientado a demostración funcional.

---

# 11. Riesgos

| Riesgo | Mitigación |
|---------|------------|
| Claude inventa información | Solo utilizar contexto generado por el backend |
| Errores de cálculo | Calcular exclusivamente en el backend |
| Prompts difíciles de mantener | Diseñar prompts modulares |
| Cambios de formato | Utilizar plantillas reutilizables |
| Datos inconsistentes | Validación previa |

---

# 12. KPIs

- Tiempo promedio para generar una cotización.
- Tiempo promedio para generar una propuesta.
- Cantidad de documentos generados.
- Reducción del trabajo manual.
- Consistencia de los documentos.

---

# 13. Decisiones de arquitectura derivadas

- Backend como fuente de verdad.
- Claude no realiza cálculos.
- Claude no inventa datos.
- Arquitectura modular.
- Plantillas reutilizables.
- Prompts desacoplados del código.
- Pipeline de generación de documentos.
