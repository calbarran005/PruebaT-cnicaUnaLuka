interface PaginationProps {
  page: number;
  pages: number;
  onChange: (page: number) => void;
}

const BUTTON =
  "min-h-9 min-w-9 cursor-pointer rounded-full px-3 text-xs font-bold text-ink-700 hover:bg-brand-50 disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent aria-[current]:bg-brand-600 aria-[current]:text-white";

export function Pagination({ page, pages, onChange }: PaginationProps) {
  if (pages <= 1) return null;

  return (
    <nav aria-label="Paginación" className="flex items-center gap-1">
      <button type="button" className={BUTTON} disabled={page === 1} onClick={() => onChange(page - 1)}>
        Anterior
      </button>
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
        <button key={n} type="button" className={BUTTON} aria-current={n === page ? "page" : undefined} onClick={() => onChange(n)}>
          {n}
        </button>
      ))}
      <button type="button" className={BUTTON} disabled={page === pages} onClick={() => onChange(page + 1)}>
        Siguiente
      </button>
    </nav>
  );
}
