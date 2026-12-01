import { RotateCcw, Search, X } from 'lucide-react';
import { TICKET_PRIORITIES, TICKET_STATUSES } from '../constants/tickets';
import type { TicketFiltersState, TicketPriority, TicketStatus } from '../types/ticket';

interface TicketFiltersProps {
  filters: TicketFiltersState;
  onChange: (next: TicketFiltersState) => void;
  onClear: () => void;
  hasActiveFilters: boolean;
  filteredCount: number;
  totalCount: number;
}

/** Barra de busca por texto e filtros combinados por status e prioridade. */
export function TicketFilters({
  filters,
  onChange,
  onClear,
  hasActiveFilters,
  filteredCount,
  totalCount,
}: TicketFiltersProps) {
  return (
    <section
      aria-label="Busca e filtros de chamados"
      className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs sm:px-6"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={filters.search}
            onChange={(event) => onChange({ ...filters, search: event.target.value })}
            placeholder="Buscar por título, descrição, solicitante, categoria ou ID..."
            aria-label="Buscar chamados por texto"
            className="w-full rounded-xl border border-slate-300 bg-slate-50/50 py-2 pr-9 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
          />
          {filters.search && (
            <button
              type="button"
              onClick={() => onChange({ ...filters, search: '' })}
              aria-label="Limpar busca"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-200/60 hover:text-slate-600"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Filtrar por status"
            value={filters.status}
            onChange={(event) =>
              onChange({ ...filters, status: event.target.value as TicketStatus | 'Todos' })
            }
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
          >
            <option value="Todos">Todos os status</option>
            {TICKET_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <select
            aria-label="Filtrar por prioridade"
            value={filters.priority}
            onChange={(event) =>
              onChange({
                ...filters,
                priority: event.target.value as TicketPriority | 'Todas',
              })
            }
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
          >
            <option value="Todas">Todas as prioridades</option>
            {TICKET_PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                Prioridade {priority}
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClear}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Limpar filtros
            </button>
          )}
        </div>
      </div>

      {hasActiveFilters && (
        <p className="mt-2.5 text-xs text-slate-500">
          Exibindo <span className="font-semibold text-slate-700">{filteredCount}</span> de{' '}
          <span className="font-semibold text-slate-700">{totalCount}</span> chamados
        </p>
      )}
    </section>
  );
}
