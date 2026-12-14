# Unaluka Ventas

Sistema web para consultar las ventas del equipo Comercial (enero a mayo 2026).

## Cómo ejecutar

Requiere Node.js 24 o superior.

1. `npm install`
2. Copiar `control_ventas_2026.xlsx` y `detalle_pedidos_2026.xlsx` en `data/`. No se incluyen en el repositorio porque tienen datos de clientes.
3. Copiar `.env.example` como `.env.local` y completar `AUTH_SECRET` y `DEMO_PASSWORD` .
4. `npm run import`
5. `npm run dev` y abrir http://localhost:3000

Ingreso temporal: código de vendedor (ej. `UL4`) o `ADMIN`, con la contraseña definida en `DEMO_PASSWORD` donde debe ser definida en nuetro .env.

### Ingreso con Google

En Google Cloud Console crear un cliente OAuth de aplicación web con origen `http://localhost:3000` y redirección `http://localhost:3000/api/auth/callback/google`. Completar `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` y `ADMIN_EMAIL` en `.env.local`. Ese correo entra como Administrador y registra a los demás en **Usuarios**.

## Desarrollado

- Ver el total de ventas.
- Ver la evolución de las ventas mes a mes.
- Identificar los productos/SKU más vendidos.
- Ver cuánto ha vendido cada vendedor.
- Consultar la información de los pedidos.
- Ingresar mediante Google.
- Gestionar usuarios con permisos de Administrador o Solo lectura.

## Criterios sobre los datos

- La fuente de las ventas es `detalle_pedidos`; el control de Comercial queda importado para conciliar.
- Venta = pedidos `Completada` y `Activa`. La hoja `Resumen` suma también cancelados y borradores, por eso sus cifras son distintas.
- El top de SKU excluye servicios y líneas sin SKU.
- Las líneas repetidas idénticas se conservan: no se puede saber si son un error.


