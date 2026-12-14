import Link from "next/link";
import { Button } from "@/components/ui/Button";
import type { getFilterOptions, OrderFilters } from "@/lib/db/orders";
import { formatMonth } from "@/lib/format";

const FIELD = "min-h-11 w-full min-w-0 rounded-full border border-line bg-surface px-4 text-sm outline-none focus:border-brand-600";

interface Props {
  filters: OrderFilters;
  options: ReturnType<typeof getFilterOptions>;
}

/** Formulario GET: los filtros quedan en la URL y funcionan sin JavaScript. */
export function OrderFiltersForm({ filters, options }: Props) {
  return (
    // La clave reinicia los campos al limpiar los filtros.
    <form key={JSON.stringify(filters)} action="/pedidos" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.6fr_1.4fr_1fr_1.2fr_auto]">
      <input type="search" name="q" defaultValue={filters.q} placeholder="Pedido, cliente, SKU o producto" aria-label="Buscar" className={FIELD} />
      <select name="seller" defaultValue={filters.seller} aria-label="Vendedor" className={FIELD}>
        <option value="">Todos los vendedores</option>
        {options.sellers.map((s) => (
          <option key={s.code} value={s.code}>
            {s.name}
          </option>
        ))}
      </select>
      <select name="month" defaultValue={filters.month} aria-label="Mes" className={FIELD}>
        <option value="">Todos los meses</option>
        {options.months.map((m) => (
          <option key={m} value={m}>
            {formatMonth(m)}
          </option>
        ))}
      </select>
      <select name="status" defaultValue={filters.status} aria-label="Estado" className={FIELD}>
        <option value="">Todos los estados</option>
        {options.statuses.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>
      <div className="flex items-center gap-3">
        <Button type="submit" className="flex-1">
          Buscar
        </Button>
        <Link href="/pedidos" className="text-sm font-bold text-brand-700 hover:underline">
          Limpiar
        </Link>
      </div>
    </form>
  );
}
