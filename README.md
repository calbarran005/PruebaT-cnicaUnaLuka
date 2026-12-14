# Unaluka Ventas

Sistema web para consultar las ventas del equipo Comercial (enero a mayo 2026).

## Cómo ejecutar

Requiere Node.js 24 o superior.

1. `npm install`
2. Copiar `control_ventas_2026.xlsx` y `detalle_pedidos_2026.xlsx` en `data/`.
3. Copiar `.env.example` como `.env.local` y completar `AUTH_SECRET` y `DEMO_PASSWORD`.
4. `npm run import`
5. `npm run dev` y abrir http://localhost:3000

Ingreso temporal: código de vendedor (ej. `UL4`) o `ADMIN`, con la contraseña definida en `DEMO_PASSWORD`.

## Desarrollado

- Importación de ambos Excel a SQLite.
- Ingreso por código de vendedor, con roles Administrador y Solo lectura.

## Pendiente

- Panel de ventas (total, evolución mensual, SKU y vendedores).
- Consulta de pedidos.
- Ingreso con Google y gestión de usuarios.
