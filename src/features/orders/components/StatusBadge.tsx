const STYLES: Record<string, string> = {
  Completada: "bg-emerald-100 text-emerald-800",
  Activa: "bg-unaluka-yellow/40 text-ink-900",
  Cancelada: "bg-brand-100 text-brand-800",
  Borrador: "bg-canvas text-ink-600",
};

export function StatusBadge({ status }: { status: string }) {
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${STYLES[status] ?? "bg-canvas"}`}>{status}</span>;
}
