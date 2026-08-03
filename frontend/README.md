# Forja AI Studio — Frontend

SPA en React + Vite + TypeScript que consume la API de Forja AI Studio (`backend/`). Permite gestionar clientes, catálogo, plantillas y generar documentos (cotizaciones, propuestas, fichas técnicas, licitaciones) en PDF con asistencia de IA.

## Stack

- React 19 + Vite + TypeScript estricto
- React Router (`react-router-dom`) para el enrutado
- TanStack Query para estado de servidor
- Axios para HTTP
- Tailwind CSS v4 para estilos

## Requisitos

- Node.js 20+
- El backend (`backend/`) corriendo localmente (ver su propio README) con un usuario admin configurado.

## Arranque

```bash
npm install
cp .env.example .env
npm run dev
```

La app queda disponible en `http://localhost:5173`. Iniciá sesión con las credenciales de administrador configuradas en el backend (`ADMIN_USERNAME` / `ADMIN_PASSWORD_HASH`).

## Variables de entorno

| Variable | Descripción | Default |
|---|---|---|
| `VITE_API_URL` | Base URL de la API del backend | `http://localhost:3000/api/v1` |

## Scripts

- `npm run dev` — servidor de desarrollo con HMR
- `npm run build` — type-check (`tsc -b`) + build de producción
- `npm run lint` — Oxlint
- `npm run preview` — sirve el build de producción localmente

## Estructura

```
src/
  pages/        # una página por ruta
  components/
    ui/          # componentes base reutilizables (Button, Input, Table, Modal, ...)
    layout/      # Navbar, Sidebar, Layout
    clients/, catalog/, templates/, documents/  # componentes específicos de cada módulo
  hooks/         # hooks de TanStack Query por módulo + useAuth
  services/      # llamadas HTTP a la API, un archivo por módulo
  types/         # tipos TS que reflejan los DTOs reales del backend
  lib/           # cliente Axios, token storage, query client
```

## Notas sobre la API

- Los errores "no encontrado" del backend devuelven `400`, no `404` — no te bases en el status code para distinguirlos, revisá `error.message`.
- `PATCH /documents/:id` solo aplica el campo `currency`; el resto de los campos del DTO se ignoran en el backend actual.
- No existen endpoints dedicados de `/history` ni de estadísticas de dashboard: el Historial y el Dashboard derivan sus datos de los listados existentes (`/clients`, `/catalogs`, `/documents`) con filtrado/cálculo en el cliente.
