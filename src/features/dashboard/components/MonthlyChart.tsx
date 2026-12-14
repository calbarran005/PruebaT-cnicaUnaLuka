import { Card } from "@/components/ui/Card";
import type { MonthlySales } from "@/lib/db/sales";
import { formatMoney, formatMonth, formatNumber } from "@/lib/format";

/** Variación frente al mes anterior, ej. "+12.3 %". */
function change(current: number, previous?: number): string {
  if (!previous) return "—";
  const percent = ((current - previous) / previous) * 100;
  return `${percent > 0 ? "+" : ""}${percent.toFixed(1)} %`;
}

export function MonthlyChart({ data, note }: { data: MonthlySales[]; note?: string }) {
  const max = Math.max(...data.map((d) => d.total), 1);

  return (
    <Card>
      <h2 className="font-bold">Ventas mes a mes</h2>
      {note && <p className="text-xs text-ink-600">{note}</p>}

      <div className="mt-6 flex items-end gap-2 border-b border-line sm:gap-6">
        {data.map((d) => (
          <div key={d.month} tabIndex={0} className="group relative flex h-56 flex-1 flex-col items-center justify-end outline-none">
            <div role="tooltip" className="pointer-events-none absolute top-0 z-10 hidden group-first:left-0 group-last:right-0 rounded-lg bg-ink-900 px-3 py-2 text-xs whitespace-nowrap text-white group-hover:block group-focus:block">
              <p className="font-bold">{formatMoney(d.total)}</p>
              <p>{formatNumber(d.orders)} pedidos</p>
            </div>
            <span className="mb-1 text-[11px] whitespace-nowrap sm:text-xs font-semibold text-ink-700">{(d.total / 1_000_000).toFixed(2)} M</span>
            <div
              className="w-full max-w-14 rounded-t bg-brand-600 group-hover:bg-brand-700 group-focus:bg-brand-700"
              style={{ height: `${(d.total / max) * 75}%` }}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-2 sm:gap-6">
        {data.map((d) => (
          <p key={d.month} className="flex-1 text-center text-xs text-ink-600">
            <span className="sm:hidden">{formatMonth(d.month).slice(0, 3)}</span>
            <span className="hidden sm:inline">{formatMonth(d.month)}</span>
          </p>
        ))}
      </div>

      <details className="mt-4 text-sm">
        <summary className="cursor-pointer font-semibold text-brand-700">Ver como tabla</summary>
        <table className="mt-3 w-full text-xs tabular-nums sm:text-sm">
          <thead className="text-left text-ink-600">
            <tr>
              <th className="py-1">Mes</th>
              <th className="text-right">Ventas</th>
              <th className="text-right">Pedidos</th>
              <th className="text-right">Variación</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d, i) => (
              <tr key={d.month} className="border-t border-line">
                <td className="py-1">{formatMonth(d.month)}</td>
                <td className="text-right">{formatMoney(d.total)}</td>
                <td className="text-right">{formatNumber(d.orders)}</td>
                <td className="text-right">{change(d.total, data[i - 1]?.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </Card>
  );
}
