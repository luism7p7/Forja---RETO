# 07. AI Architecture

## Objetivo

Definir la arquitectura encargada de integrar Claude AI dentro del sistema, garantizando que el modelo sea utilizado únicamente para tareas de generación de lenguaje natural.

La arquitectura desacopla completamente la lógica del negocio del proveedor de IA.

---

# Principios

La integración con IA seguirá los siguientes principios:

- La IA nunca será la fuente de verdad.
- Todo cálculo pertenece al backend.
- Todo dato proviene del sistema.
- Claude solo redacta.
- Los prompts son reutilizables.
- El contexto siempre es estructurado.
- Las respuestas serán validadas.

---

# Componentes

La arquitectura de IA estará compuesta por los siguientes módulos.

Context Builder

↓

Prompt Builder

↓

Prompt Registry

↓

AI Gateway

↓

Claude Proxy

↓

Response Validator

↓

Output Formatter

---

# Context Builder

Responsabilidad

Construir el contexto que recibirá Claude.

Obtiene información desde:

- Cliente
- Empresa
- Productos
- Servicios
- Plantilla
- Configuración
- Documento solicitado

Nunca consulta directamente la IA.

Su única responsabilidad es construir un contexto consistente.

---

# Prompt Builder

Responsabilidad

Construir el prompt final.

Combina:

- Prompt del sistema
- Plantilla
- Contexto
- Tipo de documento
- Configuración

El Prompt Builder nunca consulta la base de datos.

---

# Prompt Registry

Responsabilidad

Administrar todos los prompts del sistema.

Ejemplo

/prompts

quote.system.md

proposal.system.md

datasheet.system.md

tender.system.md

shared/

style.md

tone.md

company.md

rules.md

Esto evita prompts duplicados.

---

# AI Gateway

Responsabilidad

Es el único componente autorizado para comunicarse con Claude.

Funciones

- Construir la petición
- Configurar parámetros
- Enviar solicitud
- Gestionar errores
- Registrar métricas
- Procesar respuesta

Ningún otro módulo conoce el proveedor de IA.

---

# Claude Proxy

Servicio externo proporcionado por el reto.

El backend nunca interactúa directamente con Claude.

Siempre utilizará el proxy.

---

# Response Validator

Responsabilidad

Validar la respuesta recibida.

Debe verificar:

- estructura

- formato

- secciones obligatorias

- ausencia de información inventada

- longitud mínima

Si falla la validación, la respuesta podrá regenerarse.

---

# Output Formatter

Responsabilidad

Transformar la respuesta de Claude al formato utilizado por el sistema.

Puede generar:

- HTML

- Markdown

- JSON

según la necesidad.

---

# Flujo completo

Usuario

↓

Backend

↓

Context Builder

↓

Prompt Builder

↓

Prompt Registry

↓

AI Gateway

↓

Claude Proxy

↓

Claude

↓

Response Validator

↓

Output Formatter

↓

Document Engine

↓

HTML

↓

PDF

---

# Beneficios

- Reutilización de prompts
- Menor acoplamiento
- Facilidad para cambiar de modelo
- Mayor mantenibilidad
- Contextos consistentes
- Prompts centralizados
- Fácil depuración

---

# Principios de Context Engineering

El contexto enviado a Claude debe cumplir:

- Ser suficiente.
- Ser preciso.
- No contener información innecesaria.
- No contener datos privados.
- Mantener estructura consistente.
- Ser completamente determinístico.

---

# Principios de Prompt Engineering

Los prompts deben:

- definir claramente el rol;

- indicar el objetivo;

- establecer restricciones;

- especificar el formato de salida;

- indicar qué NO debe hacer Claude;

- reutilizar bloques comunes.

---

# Conclusiones

La IA se incorpora como un componente especializado dentro de la arquitectura general del sistema.

La separación entre Context Builder, Prompt Builder, AI Gateway y Response Validator permite construir una solución robusta, mantenible y preparada para evolucionar sin depender de un proveedor específico.