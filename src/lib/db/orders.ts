import { getDb } from "./client";

export const PAGE_SIZE = 20;

export interface OrderFilters {
  q: string;
  seller: string; // código de vendedor
  status: string;
  month: string; // AAAA-MM
}

export interface Order {
  id: string;
  date: string;
  status: string;
  seller: string | null;
  client: string | null;
  channel: string | null;
  total: number;
  items: number;
}

export interface OrderLine {
  sku: string | null;
  product: string | null;
  quantity: number;
  price: number | null;
  total: number | null;
  payment: string | null;
  district: string | null;
}

export interface ControlEntry {
  seller: string;
  date: string | null;
  dni: string | null;
  amount: number | null;
  note: string | null;
}

const ORDER_COLUMNS = `pedido AS id, MIN(fecha) AS date, MAX(estado) AS status, MAX(vendedor) AS seller,
  MAX(cliente) AS client, MAX(canal) AS channel, COALESCE(SUM(total_pen), 0) AS total, COUNT(*) AS items`;

function rows<T>(sql: string, params: (string | number)[] = []): T[] {
  return getDb()
    .prepare(sql)
    .all(...params)
    .map((row) => ({ ...row }) as T);
}

function buildWhere({ q, seller, status, month }: OrderFilters) {
  const conditions = ["pedido IS NOT NULL"];
  const params: string[] = [];
  if (q) {
    // La subconsulta mantiene el total completo del pedido aunque se busque un solo producto.
    conditions.push("pedido IN (SELECT pedido FROM order_lines WHERE pedido LIKE ? OR cliente LIKE ? OR sku LIKE ? OR producto LIKE ?)");
    params.push(...Array<string>(4).fill(`%${q}%`));
  }
  if (seller) {
    conditions.push("codigo = ?");
    params.push(seller);
  }
  if (status) {
    conditions.push("estado = ?");
    params.push(status);
  }
  if (month) {
    conditions.push("substr(fecha, 1, 7) = ?");
    params.push(month);
  }
  return { where: conditions.join(" AND "), params };
}

export function searchOrders(filters: OrderFilters, page: number) {
  const { where, params } = buildWhere(filters);
  const [{ count }] = rows<{ count: number }>(`SELECT COUNT(DISTINCT pedido) AS count FROM order_lines WHERE ${where}`, params);
  const pages = Math.max(1, Math.ceil(count / PAGE_SIZE));
  const current = Math.min(Math.max(1, Math.trunc(page) || 1), pages);
  const orders = rows<Order>(
    `SELECT ${ORDER_COLUMNS} FROM order_lines WHERE ${where}
     GROUP BY pedido ORDER BY date DESC, id DESC LIMIT ? OFFSET ?`,
    [...params, PAGE_SIZE, (current - 1) * PAGE_SIZE],
  );
  return { orders, count, pages, page: current };
}

export function getFilterOptions() {
  return {
    sellers: rows<{ code: string; name: string }>(
      "SELECT codigo AS code, MAX(vendedor) AS name FROM order_lines WHERE codigo IS NOT NULL GROUP BY codigo ORDER BY name",
    ),
    statuses: rows<{ status: string }>("SELECT DISTINCT estado AS status FROM order_lines ORDER BY status").map((r) => r.status),
    months: rows<{ month: string }>("SELECT DISTINCT substr(fecha, 1, 7) AS month FROM order_lines ORDER BY month").map((r) => r.month),
  };
}

export function getOrder(id: string) {
  const [order] = rows<Order>(`SELECT ${ORDER_COLUMNS} FROM order_lines WHERE pedido = ? GROUP BY pedido`, [id]);
  if (!order) return undefined;

  const lines = rows<OrderLine>(
    `SELECT sku, producto AS product, cantidad AS quantity, precio_unit AS price, total_pen AS total,
            medio_pago AS payment, distrito AS district
     FROM order_lines WHERE pedido = ? ORDER BY id`,
    [id],
  );
  // En el control manual algunos códigos se anotaron sin el prefijo "UP".
  const control = rows<ControlEntry>(
    `SELECT vendedor AS seller, fecha AS date, dni, monto AS amount, observacion AS note
     FROM control_entries WHERE upper(pedido) IN (?, ?) ORDER BY id`,
    [id.toUpperCase(), id.toUpperCase().replace(/^UP/, "")],
  );
  return { order, lines, control };
}
