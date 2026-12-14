import { getDb } from "./client";

/**
 * Qué cuenta como venta: pedidos completados o en curso.
 * Se excluyen Cancelada y Borrador.
 */
const IS_SALE = "estado IN ('Completada', 'Activa')";

export interface SalesSummary {
  total: number;
  orders: number;
  units: number;
  lastDate: string;
}

export interface MonthlySales {
  month: string; // AAAA-MM
  total: number;
  orders: number;
}

export interface ProductSales {
  sku: string;
  name: string;
  units: number;
  total: number;
}

export type ProductMetric = "units" | "total";

function query<T>(sql: string): T[] {
  // node:sqlite devuelve objetos sin prototipo; se copian para poder pasarlos a React.
  return getDb()
    .prepare(sql)
    .all()
    .map((row) => ({ ...row }) as T);
}

export function getSummary(): SalesSummary {
  return query<SalesSummary>(
    `SELECT COALESCE(SUM(total_pen), 0) AS total, COUNT(DISTINCT pedido) AS orders,
            COALESCE(SUM(cantidad), 0) AS units, MAX(fecha) AS lastDate
     FROM order_lines WHERE ${IS_SALE}`,
  )[0];
}

export function getMonthlySales(): MonthlySales[] {
  return query<MonthlySales>(
    `SELECT substr(fecha, 1, 7) AS month, SUM(total_pen) AS total, COUNT(DISTINCT pedido) AS orders
     FROM order_lines WHERE ${IS_SALE} GROUP BY month ORDER BY month`,
  );
}

/** Ranking por SKU. No incluye servicios (envíos, importación) ni líneas sin SKU. */
export function getTopProducts(metric: ProductMetric, limit = 10): ProductSales[] {
  const order = metric === "units" ? "units" : "total";
  return query<ProductSales>(
    `SELECT sku, MAX(producto) AS name, SUM(cantidad) AS units, SUM(total_pen) AS total
     FROM order_lines
     WHERE ${IS_SALE} AND sku IS NOT NULL AND COALESCE(categoria, '') <> 'Servicio'
     GROUP BY sku ORDER BY ${order} DESC LIMIT ${Math.trunc(limit)}`,
  );
}

export interface SellerSales {
  code: string | null; // null: web, marketplaces y bots
  name: string | null;
  orders: number;
  units: number;
  total: number;
}

/** Ventas por vendedor. Todo lo que no tiene código de vendedor se agrupa en una sola fila. */
export function getSalesBySeller(): SellerSales[] {
  return query<SellerSales>(
    `SELECT codigo AS code, CASE WHEN codigo IS NOT NULL THEN MAX(vendedor) END AS name,
            COUNT(DISTINCT pedido) AS orders, SUM(cantidad) AS units, SUM(total_pen) AS total
     FROM order_lines WHERE ${IS_SALE}
     GROUP BY codigo ORDER BY codigo IS NULL, total DESC`,
  );
}
