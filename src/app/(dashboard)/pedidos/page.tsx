import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { requireUser } from "@/features/auth/session";
import { OrderFiltersForm } from "@/features/orders/components/OrderFiltersForm";
import { StatusBadge } from "@/features/orders/components/StatusBadge";
import { getFilterOptions, searchOrders } from "@/lib/db/orders";
import { formatDate, formatMoney, formatNumber } from "@/lib/format";

type Params = Record<string, string | string[] | undefined>;

const PAGE_LINK = "rounded-full border border-line px-4 py-2 text-xs font-bold hover:border-brand-600 hover:text-brand-700";

export default async function OrdersPage({ searchParams }: { searchParams: Promise<Params> }) {
  await requireUser();
  const params = await searchParams;
  const read = (key: string) => (typeof params[key] === "string" ? (params[key] as string).trim() : "");
  const filters = { q: read("q"), seller: read("seller"), month: read("month"), status: read("status") };
  const { orders, count, page, pages } = searchOrders(filters, Number(read("page")));

  const query = (target: number) => new URLSearchParams({ ...filters, page: String(target) }).toString();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold">Pedidos</h1>
      <Card>
        <OrderFiltersForm filters={filters} options={getFilterOptions()} />
      </Card>

      <Card className="!p-0">
        <ul className="divide-y divide-line">
          {orders.map((o) => (
            <li key={o.id}>
              <Link
                href={`/pedidos/${encodeURIComponent(o.id)}?from=${encodeURIComponent(query(page))}`}
                className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 px-4 py-3 hover:bg-brand-50 sm:px-6 md:grid-cols-[10rem_1fr_8rem_7rem]"
              >
                <div>
                  <p className="font-mono text-sm font-bold">{o.id}</p>
                  <p className="text-xs text-ink-600">{formatDate(o.date)}</p>
                </div>
                <div className="order-3 col-span-2 min-w-0 text-sm md:order-none md:col-span-1">
                  <p className="truncate">{o.client ?? "Cliente sin registrar"}</p>
                  <p className="truncate text-xs text-ink-600">
                    {o.seller ?? "Sin vendedor"} · {o.channel ?? "Sin canal"}
                  </p>
                </div>
                <p className="text-right font-bold tabular-nums md:order-last">{formatMoney(o.total)}</p>
                <div className="order-4 md:order-none">
                  <StatusBadge status={o.status} />
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3 sm:px-6">
          <p className="text-xs text-ink-600">
            {count ? `${formatNumber(count)} pedidos · página ${page} de ${formatNumber(pages)}` : "Ningún pedido coincide con los filtros."}
          </p>
          <nav aria-label="Paginación" className="flex gap-2">
            {page > 1 && (
              <Link href={`/pedidos?${query(page - 1)}`} className={PAGE_LINK}>
                Anterior
              </Link>
            )}
            {page < pages && (
              <Link href={`/pedidos?${query(page + 1)}`} className={PAGE_LINK}>
                Siguiente
              </Link>
            )}
          </nav>
        </div>
      </Card>
    </div>
  );
}
