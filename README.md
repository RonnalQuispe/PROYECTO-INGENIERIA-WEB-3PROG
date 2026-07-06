# Proyecto de Integración — Sistema Jalej / AdminExpress

Refactorización del proyecto Core MVC (desarrollado en un semestre anterior)
aplicando principios SOLID y patrones de diseño, exposición de una API REST
en JSON, y una aplicación cliente en React que la consume.

## Estructura del repositorio

```
PROYECTO-INGENIERIA-WEB-3PROG/
├── docs/
│   └── Proyecto_Integracion_SistemaJalej.docx   ← Documento de entrega (Word)
│
├── backend/     ← API REST + servidor MVC (Node.js + Express + MongoDB)
│   └── README.md   (instrucciones detalladas de instalación y pruebas)
│
└── frontend/    ← SPA en React + Vite que consume la API del backend
    └── README.md   (instrucciones detalladas de instalación)
```

## Resumen de lo aplicado

- **SRP + Factory Method** sobre `backend/src/controllers/ventas.controller.js`
  (ver `backend/src/validators`, `backend/src/factories`, `backend/src/services`).
- **OCP + Strategy** sobre `backend/src/coreCartera.js`
  (ver `backend/src/strategies`).
- **API REST JSON** completa en `backend/src/routes/api.routes.js` (`/api/v1`).
- **Pruebas funcionales** con Jest + Supertest en `backend/tests`.
- **Frontend SPA** en `frontend/` (Login, Ventas, Cartera) consumiendo la API.
- **Despliegue**: `backend/render.yaml` (Render) y `frontend/vercel.json` (Vercel).

## Cómo ejecutar el proyecto localmente

Requiere Node.js 18+ y una base de datos MongoDB (local o Atlas).

```bash
# 1) Backend
cd backend
cp .env.example .env      # completa MONGODB_URI, SESSION_SECRET, JWT_SECRET
npm install
npm run dev                # http://localhost:3000

# 2) Frontend (en otra terminal)
cd frontend
cp .env.example .env       # VITE_API_URL=http://localhost:3000/api/v1
npm install
npm run dev                 # http://localhost:5173
```

Más detalles (pruebas, despliegue, credenciales de ejemplo) en el README de
cada carpeta.

## Documento de entrega

El documento Word con el diagnóstico, alternativas de solución, diagramas
UML, principios SOLID/patrones aplicados, pruebas funcionales y propuesta de
API está en [`docs/Proyecto_Integracion_SistemaJalej.docx`](docs/Proyecto_Integracion_SistemaJalej.docx).
