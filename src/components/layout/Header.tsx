"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { logout } from "@/features/auth/actions";
import { ROLE_LABELS, type User } from "@/lib/roles";
import { Brand } from "./Brand";

export function Header({ user }: { user: User }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: "Panel" },
    { href: "/pedidos", label: "Pedidos" },
  ];
  if (user.role === "admin") links.push({ href: "/usuarios", label: "Usuarios" });

  const navLinks = links.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      onClick={() => setOpen(false)}
      aria-current={pathname === link.href || pathname.startsWith(`${link.href}/`) ? "page" : undefined}
      className="rounded-full px-4 py-2 text-sm font-bold transition hover:bg-white/15 aria-[current]:bg-white aria-[current]:text-brand-700"
    >
      {link.label}
    </Link>
  ));

  const account = (
    <div className="flex items-center gap-3">
      <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-white/20 text-sm font-extrabold">
        {user.name.charAt(0).toUpperCase()}
      </span>
      <div className="min-w-0 leading-tight">
        <p className="truncate text-sm font-bold">{user.name}</p>
        <p className="truncate text-xs opacity-80">{ROLE_LABELS[user.role]}</p>
      </div>
    </div>
  );

  const logoutForm = (
    <form action={logout}>
      <Button type="submit" variant="accent" className="w-full">
        Salir
      </Button>
    </form>
  );

  return (
    <header className="sticky top-0 z-40 border-b-4 border-unaluka-yellow bg-brand-600 text-white shadow-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4">
        <Link href="/" onClick={() => setOpen(false)}>
          <Brand />
        </Link>
        <nav aria-label="Principal" className="hidden gap-1 md:flex">
          {navLinks}
        </nav>
        <div className="ml-auto hidden items-center gap-4 md:flex">
          {account}
          {logoutForm}
        </div>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="ml-auto grid size-11 cursor-pointer place-items-center rounded-full hover:bg-white/15 md:hidden"
        >
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="space-y-4 border-t border-white/20 px-4 py-4 md:hidden">
          <nav aria-label="Principal" className="flex flex-col gap-1">
            {navLinks}
          </nav>
          <div className="border-t border-white/20 pt-4">{account}</div>
          {logoutForm}
        </div>
      )}
    </header>
  );
}
