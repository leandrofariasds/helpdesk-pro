import { AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import type { ComponentType } from 'react';
import type { Ticket, TicketStatus } from '../types/ticket';

interface SummaryCardsProps {
  tickets: Ticket[];
  selectedStatus: TicketStatus | 'Todos';
  onSelectStatus: (status: TicketStatus | 'Todos') => void;
}

interface CardDefinition {
  status: TicketStatus;
  label: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
  iconContainerClass: string;
  accentBarClass: string;
  activeRingClass: string;
  activeBadgeClass: string;
}

const SUMMARY_CARDS: CardDefinition[] = [
  {
    status: 'Aberto',
    label: 'Abertos',
    description: 'Aguardando início do atendimento',
    icon: AlertCircle,
    iconContainerClass: 'bg-amber-50 text-amber-600 ring-1 ring-amber-200/70',
    accentBarClass: 'bg-amber-500',
    activeRingClass: 'border-amber-400 ring-2 ring-amber-200',
    activeBadgeClass: 'bg-amber-100 text-amber-800',
  },
  {
    status: 'Em Andamento',
    label: 'Em Andamento',
    description: 'Em análise pela equipe técnica',
    icon: Clock,
    iconContainerClass: 'bg-blue-50 text-blue-600 ring-1 ring-blue-200/70',
    accentBarClass: 'bg-blue-500',
    activeRingClass: 'border-blue-400 ring-2 ring-blue-200',
    activeBadgeClass: 'bg-blue-100 text-blue-800',
  },
  {
    status: 'Resolvido',
    label: 'Resolvidos',
    description: 'Atendimentos concluídos',
    icon: CheckCircle2,
    iconContainerClass: 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/70',
    accentBarClass: 'bg-emerald-500',
    activeRingClass: 'border-emerald-400 ring-2 ring-emerald-200',
    activeBadgeClass: 'bg-emerald-100 text-emerald-800',
  },
];

/** Cards clicáveis de indicadores com a contagem e filtro rápido de chamados por status. */
export function SummaryCards({
  tickets,
  selectedStatus,
  onSelectStatus,
}: SummaryCardsProps) {
  const countsByStatus = tickets.reduce<Record<TicketStatus, number>>(
    (acc, ticket) => {
      acc[ticket.status] += 1;
      return acc;
    },
    { Aberto: 0, 'Em Andamento': 0, Resolvido: 0 },
  );

  return (
    <section aria-label="Indicadores de chamados">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
        {SUMMARY_CARDS.map((card) => {
          const Icon = card.icon;
          const count = countsByStatus[card.status];
          const isActive = selectedStatus === card.status;

          return (
            <button
              key={card.status}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectStatus(isActive ? 'Todos' : card.status)}
              className={`group relative cursor-pointer overflow-hidden rounded-2xl border bg-white p-5 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${
                isActive ? card.activeRingClass : 'border-slate-200/90'
              }`}
            >
              <div className={`absolute inset-x-0 top-0 h-1 ${card.accentBarClass}`} />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-slate-600">{card.label}</p>
                    {isActive && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${card.activeBadgeClass}`}
                      >
                        Filtro ativo
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                    {count}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {isActive ? 'Clique novamente para mostrar todos' : card.description}
                  </p>
                </div>
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-105 ${card.iconContainerClass}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
