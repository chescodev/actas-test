# Sistema de Actas de Aceptación

Aplicación full-stack empresarial con Next.js (App Router), Tailwind CSS v4, Prisma v7 y SQL Server.

## Arquitectura

- `app/`: rutas UI y API handlers.
- `modules/`: dominio de actas (DTOs, servicios, repositorio).
- `infrastructure/`: Prisma + autenticación.
- `shared/`: esquemas Zod, utilidades y constantes.

## Variables de entorno

Copia `.env.example` a `.env`.

## Ejecutar

```bash
npm install
npx prisma generate
npx prisma migrate dev
npm run dev
```

## Auth con Microsoft Entra ID

Configura el app registration en Azure y define:
- `AUTH_MICROSOFT_ENTRA_ID_ID`
- `AUTH_MICROSOFT_ENTRA_ID_SECRET`
- `AUTH_MICROSOFT_ENTRA_ID_ISSUER`

Incluye claims opcionales en el token para `jobTitle` y `department`.
