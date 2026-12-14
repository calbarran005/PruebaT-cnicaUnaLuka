import Link from "next/link";
import { notFound } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { requireUser } from "@/features/auth/session";
import { StatusBadge } from "@/features/orders/components/StatusBadge";
import { getOrder } from "@/lib/db/orders";
import { formatDate, formatMoney, formatNumber } from "@/lib/format";

interface Props {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ from?: string }>;
}

export default async function OrderPage({ params, searchParams }: Props) {
  await requireUser();
  const result = getOrder(decodeURIComponent((await params).id));
  if (!result) notFound();

  const { order, lines, control } = result;
  const { from } = await searchParams;
  const unique = (values: (string | null)[]) => [...new Set(values.filter(Boolean))].join(", ") || "—";
  const details = [
    ["Fecha", formatDate(order.date)],
    ["Cliente", order.client ?? "—"],
    ["Vendedor", order.seller ?? "Sin vendedor"],
    ["Canal", order.channel ?? "—"],
    ["Medio de pago", unique(lines.map((l) => l.payment))],
    ["Distrito", unique(lines.map((l) => l.district))],
  ];

  return (
    <div className="space-y-6">
      <div>
        <Link href={from ? `/pedidos?${from}` : "/pedidos"} className="text-sm font-bold text-brand-700 hover:underline">
          ← Volver a pedidos
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-extrabold">{order.id}</h1>
          <StatusBadge status={order.status} />
        </div>
      </div>

      <Card>
        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {details.map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs font-semibold text-ink-600">{label}</dt>
              <dd className="text-sm break-words">{value}</dd>
            </div>
          ))}
        </dl>
      </Card>

      <Card>
        <h2 className="font-bold">Productos</h2>
        <ul className="mt-2 divide-y divide-line">
          {lines.map((line, i) => (
            <li key={i} className="flex justify-between gap-4 py-3 text-sm">
              <div className="min-w-0">
                <p>{line.product}</p>
                <p className="text-xs text-ink-600">
                  {line.sku ?? "Sin SKU"} · {formatNumber(line.quantity)} × {formatMoney(line.price ?? 0)}
                </p>
              </div>
              <p className="shrink-0 font-bold tabular-nums">{formatMoney(line.total ?? 0)}</p>
            </li>
          ))}
        </ul>
        <p className="border-t border-line pt-3 text-right font-extrabold">Total: {formatMoney(order.total)}</p>
      </Card>

      <Card>
        <h2 className="font-bold">Registro en el control de Comercial</h2>
        {control.length === 0 ? (
          <p className="mt-2 text-sm text-ink-600">Este pedido no figura en el control.</p>
        ) : (
          <ul className="mt-2 divide-y divide-line">
            {control.map((entry, i) => (
              <li key={i} className="flex flex-wrap justify-between gap-2 py-2 text-sm">
                <p>
                  {entry.seller} · {entry.date ? formatDate(entry.date) : "sin fecha"} · DNI {entry.dni ?? "—"}
                  {entry.note && <span className="ml-2 font-bold text-brand-700">Nota: {entry.note}</span>}
                </p>
                <p className="font-bold tabular-nums">{formatMoney(entry.amount ?? 0)}</p>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
