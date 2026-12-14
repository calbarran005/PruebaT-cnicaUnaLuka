import Image from "next/image";

/** Logo blanco oficial: usar solo sobre fondo rojo. */
export function Brand() {
  return (
    <span className="inline-flex items-center gap-2">
      <Image src="/logo-unaluka.svg" alt="Unaluka" width={120} height={32} className="h-7 w-auto sm:h-8" priority unoptimized />
      <span className="rounded-full bg-unaluka-yellow px-2 py-0.5 text-xs font-bold text-ink-900">Ventas</span>
    </span>
  );
}
