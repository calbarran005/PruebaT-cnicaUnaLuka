import Link from "next/link";
import { Card } from "@/components/ui/Card";
import type { ProductMetric, ProductSales } from "@/lib/db/sales";
import { formatMoney, formatNumber } from "@/lib/format";

const TABS: { metric: ProductMetric; label: string; href: string }[] = [
  { metric: "units", label: "Por unidades", href: "/" },
  { metric: "total", label: "Por importe", href: "/?top=total" },
];

export function TopProducts({ products, metric }: { products: ProductSales[]; metric: ProductMetric }) {
  const max = Math.max(...products.map((p) => p[metric]), 1);

  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-bold">Top 10 productos</h2>
          <p className="text-xs text-ink-600">Por SKU, sin contar servicios de envío o importación.</p>
        </div>
        <nav aria-label="Orden del ranking" className="flex gap-1">
          {TABS.map((tab) => (
            <Link
              key={tab.metric}
              href={tab.href}
              scroll={false}
              aria-current={tab.metric === metric ? "true" : undefined}
              className="rounded-full px-3 py-1.5 text-xs font-bold text-ink-700 hover:bg-brand-50 aria-[current]:bg-unaluka-yellow aria-[current]:text-ink-900"
            >
              {tab.label}
            </Link>
          ))}
        </nav>
      </div>

      <ol className="mt-4 space-y-3">
        {products.map((p) => (
          <li key={p.sku} title={`${p.name}\n${formatNumber(p.units)} unidades · ${formatMoney(p.total)}`}>
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <p className="line-clamp-3 min-w-0 sm:line-clamp-1">
                <span className="mr-2 block font-mono sm:inline text-xs text-ink-600">{p.sku}</span>
                {p.name}
              </p>
              <p className="shrink-0 font-bold tabular-nums">
                {metric === "units" ? `${formatNumber(p.units)} u.` : formatMoney(p.total)}
              </p>
            </div>
            <div className="mt-1 h-2 rounded-r bg-brand-600" style={{ width: `${(p[metric] / max) * 100}%` }} />
          </li>
        ))}
      </ol>
    </Card>
  );
}
