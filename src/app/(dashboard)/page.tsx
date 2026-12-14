import { Card } from "@/components/ui/Card";
import { requireUser } from "@/features/auth/session";

export default async function HomePage() {
  const user = await requireUser();

  return (
    <Card>
      <h1 className="text-2xl font-extrabold">Hola, {user.name}</h1>
      <p className="mt-2 text-ink-600">El panel de ventas se construirá en la siguiente etapa.</p>
    </Card>
  );
}
