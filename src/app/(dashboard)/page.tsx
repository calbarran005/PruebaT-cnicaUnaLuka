import { requireUser } from "@/features/auth/session";
import { MonthlyChart } from "@/features/dashboard/components/MonthlyChart";
import { StatTile } from "@/features/dashboard/components/StatTile";
import { TopProducts } from "@/features/dashboard/components/TopProducts";
import { getMonthlySales, getSummary, getTopProducts } from "@/lib/db/sales";
import { formatDate, formatMoney, formatNumber } from "@/lib/format";

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ top?: string }> }) {
  const user = await requireUser();
  const metric = (await searchParams).top === "total" ? "total" : "units";
  const summary = getSummary();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold">Hola, {user.name}</h1>
        <p className="text-sm text-ink-600">
          Ventas al {formatDate(summary.lastDate)}. Incluye pedidos completados y activos.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatTile label="Total de ventas" value={formatMoney(summary.total)} />
        <StatTile label="Pedidos" value={formatNumber(summary.orders)} />
        <StatTile label="Unidades vendidas" value={formatNumber(summary.units)} />
      </div>

      <MonthlyChart data={getMonthlySales()} note={`El último mes está incompleto: datos hasta el ${formatDate(summary.lastDate)}.`} />
      <TopProducts products={getTopProducts(metric)} metric={metric} />
    </div>
  );
}
