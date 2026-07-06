# Sistema Jalej — Frontend (React + Vite)

SPA que consume la API REST del backend (`/api/v1`) desarrollada en el
Proyecto de Integración. Incluye:

- **Login** (`/login`) — autentica contra `POST /api/v1/auth/login` y guarda el token JWT.
- **Ventas** (`/ventas`) — lista y crea ventas contra `GET/POST /api/v1/ventas`.
- **Cartera** (`/cartera`) — dashboard de KPIs y saldo pendiente por cliente, contra `GET /api/v1/cartera`.

## Requisitos

- Node.js 18+
- El backend (`../PROYECTO-INGENIERIA-WEB-main`) corriendo y accesible.

## Configuración

```bash
cp .env.example .env
```

Edita `VITE_API_URL` si el backend no corre en `http://localhost:3000`.

## Desarrollo

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`.

## Producción

```bash
npm run build
```

Genera la carpeta `dist/` lista para desplegar en Vercel/Netlify (ver
`vercel.json`, ya configurado con *rewrites* para el ruteo de una SPA).

## Despliegue en Vercel

1. Importa esta carpeta (`frontend`) como proyecto en Vercel.
2. Define la variable de entorno `VITE_API_URL` apuntando a la URL pública
   del backend desplegado en Render (por ejemplo,
   `https://sistema-jalej-api.onrender.com/api/v1`).
3. Vercel detecta `vercel.json` y aplica el build/rewrite automáticamente.
