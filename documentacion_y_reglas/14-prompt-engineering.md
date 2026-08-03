# 14. Prompt Engineering

## Objetivo

Definir la estrategia de Prompt Engineering para Forja AI Studio, estableciendo cómo se diseñarán, reutilizarán, versionarán y mantendrán los prompts utilizados por Claude durante la generación de documentos comerciales.

El objetivo no es crear prompts aislados, sino construir un sistema de prompts modular, mantenible y escalable.

---

# Principios

Los prompts deben ser:

- Claros.
- Determinísticos.
- Modulares.
- Reutilizables.
- Versionables.
- Específicos.

---

# Filosofía

Los prompts no contienen lógica de negocio.

Los prompts describen cómo redactar.

El backend decide:

- precios
- impuestos
- descuentos
- cálculos
- validaciones

Claude únicamente transforma datos estructurados en lenguaje natural profesional.

---

# Componentes de un Prompt

Todo prompt estará compuesto por bloques reutilizables.

Ejemplo

Rol

↓

Objetivo

↓

Contexto

↓

Restricciones

↓

Formato esperado

↓

Reglas de estilo

↓

Instrucciones específicas

---

# Rol

Define quién es Claude.

Ejemplo

"Eres un especialista en redacción de documentos comerciales para empresas B2B."

---

# Objetivo

Explica exactamente qué debe generar.

Ejemplo

"Genera una propuesta comercial profesional utilizando exclusivamente la información proporcionada."

---

# Contexto

Siempre será generado por Context Builder.

Nunca será escrito manualmente.

---

# Restricciones

Ejemplos

- No inventar información.
- No modificar precios.
- No agregar productos.
- No realizar cálculos.
- No eliminar secciones obligatorias.

---

# Formato

Siempre indicar la estructura esperada.

Ejemplo

- Título
- Introducción
- Tabla
- Condiciones
- Cierre

---

# Estilo

Definir:

- tono profesional
- lenguaje claro
- orientación empresarial
- consistencia

---

# Reglas

Siempre incluir reglas explícitas.

Ejemplo

Si falta información:

Indicar que el dato no fue suministrado.

Nunca inventarlo.

---

# Salida

La salida debe ser determinística.

Preferiblemente Markdown o HTML estructurado.

---

# Versionado

Cada prompt tendrá:

- nombre
- versión
- autor
- fecha
- cambios realizados

---

# Reutilización

Los bloques comunes serán compartidos entre todos los documentos.

Ejemplo

Rol

↓

Restricciones

↓

Estilo

↓

Formato

↓

Prompt específico

---

# Buenas Prácticas

- Instrucciones positivas.
- Restricciones claras.
- Una responsabilidad por prompt.
- Evitar ambigüedades.
- Evitar instrucciones contradictorias.

---

# Antipatrones

Nunca:

- Prompts gigantes.
- Varias responsabilidades.
- Información repetida.
- Datos privados.
- Reglas de negocio.
- Cálculos.

---

# Beneficios

- Fácil mantenimiento.
- Reutilización.
- Versionado.
- Escalabilidad.
- Consistencia.

---

# Conclusiones

El sistema de prompts será un activo estratégico del proyecto.

Su diseño modular permitirá evolucionar la solución sin afectar la arquitectura general ni duplicar instrucciones.