import Link from "next/link";
import { Card } from "@/components/ui/Card";
import type { SellerSales as Seller } from "@/lib/db/sales";
import { formatMoney, formatNumber } from "@/lib/format";

export function SellerSales({ sellers }: { sellers: Seller[] }) {
  const total = sellers.reduce((sum, s) => sum + s.total, 0) || 1;
  const max = Math.max(...sellers.filter((s) => s.code).map((s) => s.total), 1);

  return (
    <Card>
      <h2 className="font-bold">Ventas por vendedor</h2>
      <p className="text-xs text-ink-600">Toca un vendedor para ver sus pedidos.</p>

      <ul className="mt-4 space-y-3">
        {sellers.map((s) => {
          const content = (
            <>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <p className="min-w-0 truncate">{s.name ?? "Sin vendedor (web, marketplaces y bots)"}</p>
                <p className="shrink-0 font-bold tabular-nums">{formatMoney(s.total)}</p>
              </div>
              {s.code && <div className="mt-1 h-2 rounded-r bg-brand-600" style={{ width: `${(s.total / max) * 100}%` }} />}
              <p className="mt-0.5 text-xs text-ink-600">
                {formatNumber(s.orders)} pedidos · {formatNumber(s.units)} unidades · {((s.total / total) * 100).toFixed(1)} % del total
              </p>
            </>
          );
          return (
            <li key={s.code ?? "none"} className={s.code ? "" : "border-t border-line pt-3"}>
              {s.code ? (
                <Link href={`/pedidos?seller=${s.code}`} className="block rounded-lg hover:bg-brand-50">
                  {content}
                </Link>
              ) : (
                content
              )}
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
