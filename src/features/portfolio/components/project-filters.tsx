'use client';
import { useId, useRef, useState, type ReactNode } from 'react';
import {
  CodeXml,
  ChevronLeft,
  ChevronRight,
  Gamepad2,
  LayoutGrid,
  Monitor,
  Search,
  X,
  type LucideIcon,
} from 'lucide-react';
import {
  projectCategories,
  type ProjectCategory,
} from '@/content/projects/model';
import { secondary } from './editorial';

type Filter = 'all' | ProjectCategory;
const filterIcons: Record<Filter, LucideIcon> = {
  all: LayoutGrid,
  game: Gamepad2,
  web: CodeXml,
  software: Monitor,
};
const filters: { key: Filter; label: string }[] = [
  { key: 'all', label: 'Todos' },
  ...Object.entries(projectCategories).map(([key, label]) => ({
    key: key as ProjectCategory,
    label,
  })),
];

type CatalogItem = {
  slug: string;
  title: string;
  category: ProjectCategory;
  card: ReactNode;
};
const pageSize = 6;

function normalizeName(value: string) {
  return value.normalize('NFD').replace(/\p{M}/gu, '').trim().toLowerCase();
}

export function ProjectFilters({ items }: { items: CatalogItem[] }) {
  const [active, setActive] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const catalogId = useId();
  const catalogStart = useRef<HTMLDivElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const term = normalizeName(query);
  const matches = items.filter(
    (p) =>
      (active === 'all' || p.category === active) &&
      normalizeName(p.title).includes(term),
  );
  const totalPages = Math.ceil(matches.length / pageSize);
  const visible = matches.slice((page - 1) * pageSize, page * pageSize);

  function selectFilter(filter: Filter) {
    setActive(filter);
    setPage(1);
  }

  function changePage(nextPage: number) {
    setPage(nextPage);
    catalogStart.current?.focus({ preventScroll: true });
    catalogStart.current?.scrollIntoView({ block: 'start' });
  }

  function search(value: string) {
    setQuery(value);
    setPage(1);
  }

  function clearSearch() {
    search('');
    searchInput.current?.focus();
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Filtrar proyectos por categoría"
          className="flex flex-wrap gap-2"
        >
          {filters.map(({ key, label }) => {
            const Icon = filterIcons[key];
            return (
              <button
                type="button"
                key={key}
                onClick={() => selectFilter(key)}
                aria-pressed={active === key}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-rule bg-surface px-3.5 text-sm font-medium text-ink motion-safe:transition-colors hover:border-accent hover:text-accent aria-pressed:border-action aria-pressed:bg-accent-soft aria-pressed:text-accent"
              >
                <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                {label}
              </button>
            );
          })}
        </div>
        <div className="flex min-h-11 w-full items-center gap-2 rounded-md border border-control-border bg-surface px-3 text-muted focus-within:border-accent sm:w-72">
          <Search size={17} aria-hidden="true" className="shrink-0" />
          <input
            ref={searchInput}
            type="search"
            aria-label="Buscar proyectos por nombre"
            aria-controls={catalogId}
            placeholder="Buscar por nombre"
            value={query}
            onChange={(event) => search(event.target.value)}
            className="min-w-0 flex-1 bg-transparent py-2 text-base text-ink outline-none placeholder:text-muted sm:text-sm [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={clearSearch}
              aria-label="Limpiar búsqueda"
              className="grid size-8 cursor-pointer place-items-center rounded-sm hover:text-accent focus-visible:outline-accent"
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
      <span role="status" className="sr-only">
        {matches.length} proyectos en esta selección.
        {totalPages > 1 && ` Página ${page} de ${totalPages}.`}
      </span>
      <div
        ref={catalogStart}
        tabIndex={-1}
        role="group"
        aria-label="Resultados del catálogo"
        id={catalogId}
        className="scroll-mt-24"
      >
        {visible.length ? (
          <ul
            key={`${active}-${page}`}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
          >
            {visible.map((project) => (
              <li key={project.slug}>{project.card}</li>
            ))}
          </ul>
        ) : (
          <div className="rounded-lg border border-dashed border-rule bg-surface p-8">
            <p className="text-muted">
              {term
                ? `Ningún proyecto coincide con «${query.trim()}» en esta selección.`
                : 'Todavía no hay proyectos publicados en esta categoría.'}
            </p>
            <button
              type="button"
              onClick={term ? clearSearch : () => selectFilter('all')}
              className="mt-3 min-h-10 cursor-pointer font-semibold text-accent hover:underline"
            >
              {term ? 'Limpiar búsqueda' : 'Ver todos los proyectos'}
            </button>
          </div>
        )}
      </div>
      {totalPages > 1 && (
        <nav
          aria-label="Paginación de proyectos"
          className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-5"
        >
          <p className="text-sm font-semibold text-muted">
            Página {page} de {totalPages}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-controls={catalogId}
              disabled={page === 1}
              onClick={() => changePage(page - 1)}
              className={`${secondary} cursor-pointer disabled:cursor-default disabled:opacity-45`}
            >
              <ChevronLeft size={17} aria-hidden="true" /> Anterior
            </button>
            <button
              type="button"
              aria-controls={catalogId}
              disabled={page === totalPages}
              onClick={() => changePage(page + 1)}
              className={`${secondary} cursor-pointer disabled:cursor-default disabled:opacity-45`}
            >
              Siguiente <ChevronRight size={17} aria-hidden="true" />
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
