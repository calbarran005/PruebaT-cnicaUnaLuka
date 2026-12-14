import { Card } from "@/components/ui/Card";

export function StatTile({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <Card>
      <p className="text-sm font-semibold text-ink-600">{label}</p>
      <p className="mt-1 text-2xl sm:text-3xl font-extrabold">{value}</p>
      {hint && <p className="mt-1 text-xs text-ink-600">{hint}</p>}
    </Card>
  );
}
