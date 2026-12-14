import { requireUser } from "@/features/auth/session";
import { MonthlyChart } from "@/features/dashboard/components/MonthlyChart";
import { SellerSales } from "@/features/dashboard/components/SellerSales";
import { StatTile } from "@/features/dashboard/components/StatTile";
import { TopProducts } from "@/features/dashboard/components/TopProducts";
import { getMonthlySales, getSalesBySeller, getSummary, getTopProducts } from "@/lib/db/sales";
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
          Ventas al {formatDate(summary.lastDate)}.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 [&>*:first-child]:col-span-2 sm:[&>*:first-child]:col-span-1">
        <StatTile label="Total de ventas" value={formatMoney(summary.total)} />
        <StatTile label="N° de pedidos" value={formatNumber(summary.orders)} />
        <StatTile label="N° de unidades vendidas" value={formatNumber(summary.units)} />
      </div>

      <MonthlyChart data={getMonthlySales()} note={`El último mes está incompleto: datos hasta el ${formatDate(summary.lastDate)}.`} />
      <SellerSales sellers={getSalesBySeller()} />
      <TopProducts products={getTopProducts(metric)} metric={metric} />
    </div>
  );
}
