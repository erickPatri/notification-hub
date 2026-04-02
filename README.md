# Notification Hub

<p align="center">
  API backend para registrar envios y emitir notificaciones en tiempo real con WebSockets.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/NestJS-11-E0234E?style=for-the-badge&logo=nestjs" alt="NestJS" />
  <img src="https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/PostgreSQL-15-336791?style=for-the-badge&logo=postgresql" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Prisma-ORM-2D3748?style=for-the-badge&logo=prisma" alt="Prisma" />
  <img src="https://img.shields.io/badge/WebSocket-Socket.IO-010101?style=for-the-badge&logo=socketdotio" alt="Socket.IO" />
</p>

---

## Descripcion

`notification-hub` es un servicio construido con NestJS que permite:

- Registrar nuevos envios en PostgreSQL.
- Publicar eventos en tiempo real cuando se crea un envio.
- Exponer endpoints REST para operaciones basicas del modulo de notificaciones.

Este proyecto combina arquitectura modular (NestJS), persistencia tipada (Prisma) y comunicacion push en vivo (Socket.IO).

## Caracteristicas principales

- Endpoint `POST /notifications/nuevo` para crear envios.
- Endpoint `GET /notifications/status` para validar estado del modulo.
- Persistencia de datos con Prisma sobre PostgreSQL.
- Emision WebSocket del evento `envio-registrado` a todos los clientes conectados.
- Estructura limpia por capas: Controller + Service + Gateway + Prisma Service.

## Stack tecnologico

- **Framework:** NestJS 11
- **Lenguaje:** TypeScript
- **Base de datos:** PostgreSQL
- **ORM:** Prisma 7 (`@prisma/client`, `@prisma/adapter-pg`)
- **Tiempo real:** Socket.IO (`@nestjs/websockets`)

## Arquitectura

- `NotificationsController`: capa HTTP bajo `/notifications`.
- `NotificationsService`: logica de negocio y orquestacion.
- `PrismaService`: conexion y acceso a datos.
- `NotificationsGateway`: emisor de eventos WebSocket.

Flujo principal:

1. El cliente envia `POST /notifications/nuevo` con los datos del envio.
2. El servicio guarda el registro en PostgreSQL.
3. El gateway emite `envio-registrado` con el payload del envio creado.

## Endpoints

### `GET /notifications/status`

Respuesta simple de estado/mensaje del motor de notificaciones.

### `POST /notifications/nuevo`

Crea un nuevo envio.

Body de ejemplo:

```json
{
  "trackingId": "TRK-1001",
  "origen": "CDMX",
  "destino": "Guadalajara",
  "peso": 12.5
}
```

Respuesta de ejemplo:

```json
{
  "statuscode": 201,
  "message": "Envio registrado exitosamente en PostgreSQL",
  "trackingId": "TRK-1001"
}
```

## Evento en tiempo real

- **Evento:** `envio-registrado`
- **Canal:** Socket.IO
- **Payload:** objeto completo del envio recien persistido

## Modelo de datos

Entidad principal: `Envio` (`prisma/schema.prisma`)

- `id` (Int, PK, autoincremental)
- `trackingId` (String, unico)
- `origen` (String)
- `destino` (String)
- `peso` (Float)
- `entregado` (Boolean, default `false`)
- `createdAt` (DateTime, default `now()`)

## Instalacion y ejecucion

### 1) Instalar dependencias

```bash
npm install
```

### 2) Configurar variables de entorno

Crea un archivo `.env` local:

```bash
DATABASE_URL="postgresql://user:password@localhost:5432/database?schema=public"
PORT=3000
```

### 3) Sincronizar esquema y generar cliente Prisma

```bash
npx prisma db push
npx prisma generate
```

### 4) Iniciar en desarrollo

```bash
npm run start:dev
```

Servidor: `http://localhost:3000`

## Scripts utiles

- `npm run start` - iniciar aplicacion
- `npm run start:dev` - desarrollo con watch
- `npm run build` - compilar a `dist`
- `npm run start:prod` - ejecutar build
- `npm run test` - pruebas unitarias
- `npm run test:e2e` - pruebas end-to-end
- `npm run lint` - lint con autofix

## Estructura del proyecto

```text
src/
  app.module.ts
  prisma.service.ts
  notifications/
    notifications.module.ts
    notifications.controller.ts
    notifications.service.ts
    notifications.gateway.ts
prisma/
  schema.prisma
```

## Seguridad

- No subir `.env` ni archivos con credenciales.
- Mantener `DATABASE_URL` fuera del control de versiones.
- `cors: true` en el gateway esta pensado para desarrollo; en produccion se recomienda restringir origenes permitidos.

## Licencia

UNLICENSED
