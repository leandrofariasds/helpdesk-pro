import type { TicketCategory, TicketPriority, TicketStatus } from '../types/ticket';

export const TICKET_PRIORITIES: TicketPriority[] = ['Alta', 'Média', 'Baixa'];

export const TICKET_STATUSES: TicketStatus[] = ['Aberto', 'Em Andamento', 'Resolvido'];

export const TICKET_CATEGORIES: TicketCategory[] = [
  'Acesso',
  'Infraestrutura',
  'Sistema',
  'Hardware',
  'Outros',
];

export const PRIORITY_STYLES: Record<TicketPriority, { badge: string; dot: string }> = {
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

export const STATUS_STYLES: Record<TicketStatus, string> = {
  Aberto: 'bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-200',
  'Em Andamento': 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200',
  Resolvido: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200',
};
