import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { requireUser } from "@/features/auth/session";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const user = await requireUser();

  return (
    <>
      <Header user={user} />
      <main className="mx-auto max-w-6xl px-3 py-5 sm:px-4 sm:py-8">{children}</main>
    </>
  );
}
