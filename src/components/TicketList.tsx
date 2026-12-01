import { ArrowRight, Calendar, FolderOpen, Pencil, Tag, Trash2, User } from 'lucide-react';
import { useState } from 'react';
import { NEXT_STATUS_ACTION, TICKET_STATUSES } from '../constants/tickets';
import type { Ticket, TicketPriority, TicketStatus } from '../types/ticket';

interface TicketListProps {
  tickets: Ticket[];
  hasActiveFilters: boolean;
  onClearFilters: () => void;
  onChangeStatus: (id: string, nextStatus: TicketStatus) => void;
  onEdit: (ticket: Ticket) => void;
  onDelete: (id: string) => void;
}

const PRIORITY_STYLES: Record<TicketPriority, { badge: string; dot: string }> = {
  Alta: {
    badge: 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200',
    dot: 'bg-rose-500',
  },
  Média: {
    badge: 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200',
    dot: 'bg-amber-500',
  },
  Baixa: {
    badge: 'bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-200',
    dot: 'bg-slate-400',
  },
};

const STATUS_STYLES: Record<TicketStatus, string> = {
  Aberto: 'bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-200',
  'Em Andamento': 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200',
  Resolvido: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200',
};

function formatDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return '';
  }
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(parsed);
}

/** Lista responsiva de chamados com transição direta de status, edição e exclusão. */
export function TicketList({
  tickets,
  hasActiveFilters,
  onClearFilters,
  onChangeStatus,
  onEdit,
  onDelete,
}: TicketListProps) {
  const [confirmingDeleteId, setConfirmingDeleteId] = useState<string | null>(null);

  return (
    <section
      aria-labelledby="tickets-heading"
      className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-4 sm:px-6">
        <div>
          <h2 id="tickets-heading" className="text-base font-semibold text-slate-900">
            Fila de Chamados
          </h2>
          <p className="text-xs text-slate-500 sm:text-sm">
            Acompanhe detalhes, altere o status diretamente ou gerencie os atendimentos
          </p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
          {tickets.length} {tickets.length === 1 ? 'chamado' : 'chamados'}
        </span>
      </div>

      {tickets.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <FolderOpen className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="mt-4 text-sm font-semibold text-slate-900">
            {hasActiveFilters
              ? 'Nenhum chamado encontrado com os filtros atuais'
              : 'Nenhum chamado cadastrado'}
          </h3>
          <p className="mt-1 max-w-sm text-xs text-slate-500">
            {hasActiveFilters
              ? 'Tente ajustar os termos de busca ou limpar os filtros aplicados.'
              : 'Clique em "Novo Chamado" no topo para registrar o primeiro atendimento.'}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className="mt-4 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              Limpar filtros
            </button>
          )}
        </div>
      ) : (
        <ul className="divide-y divide-slate-100">
          {tickets.map((ticket) => {
            const priorityStyle = PRIORITY_STYLES[ticket.priority];
            const statusStyle = STATUS_STYLES[ticket.status];
            const nextAction = NEXT_STATUS_ACTION[ticket.status];
            const isConfirmingDelete = confirmingDeleteId === ticket.id;
            const formattedDate = formatDate(ticket.createdAt);

            return (
              <li
                key={ticket.id}
                className="flex flex-col gap-4 px-5 py-5 transition-colors hover:bg-slate-50/70 sm:px-6"
              >
                <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-start">
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-medium text-slate-600">
                        {ticket.id}
                      </span>
                      <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
                        {ticket.title}
                      </h3>
                    </div>

                    <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {ticket.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        {ticket.requester}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Tag className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        {ticket.category}
                      </span>
                      {formattedDate && (
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                          {formattedDate}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${priorityStyle.badge}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${priorityStyle.dot}`} />
                      Prioridade {ticket.priority}
                    </span>

                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${statusStyle}`}
                    >
                      {ticket.status}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <label htmlFor={`status-${ticket.id}`} className="text-xs text-slate-500">
                      Status:
                    </label>
                    <select
                      id={`status-${ticket.id}`}
                      aria-label={`Alterar status do chamado ${ticket.id}`}
                      value={ticket.status}
                      onChange={(event) =>
                        onChangeStatus(ticket.id, event.target.value as TicketStatus)
                      }
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                    >
                      {TICKET_STATUSES.map((statusOption) => (
                        <option key={statusOption} value={statusOption}>
                          {statusOption}
                        </option>
                      ))}
                    </select>

                    {nextAction && (
                      <button
                        type="button"
                        onClick={() => onChangeStatus(ticket.id, nextAction.next)}
                        className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-200/80 transition-colors hover:bg-indigo-100"
                      >
                        {nextAction.label}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onEdit(ticket)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
                    >
                      <Pencil className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                      Editar
                    </button>

                    {isConfirmingDelete ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            onDelete(ticket.id);
                            setConfirmingDeleteId(null);
                          }}
                          className="rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-rose-700"
                        >
                          Confirmar
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmingDeleteId(null)}
                          className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50"
                        >
                          Cancelar
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmingDeleteId(ticket.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50/70 px-2.5 py-1 text-xs font-medium text-rose-700 transition-colors hover:bg-rose-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Excluir
                      </button>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
