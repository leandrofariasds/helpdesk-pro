import type { TicketCategory, TicketPriority, TicketStatus } from '../types/ticket';

export const TICKET_CATEGORIES: TicketCategory[] = [
  'Infraestrutura',
  'Acesso e Segurança',
  'Sistemas',
  'Hardware',
  'E-mail e Comunicação',
  'Outros',
];

export const TICKET_PRIORITIES: TicketPriority[] = ['Alta', 'Média', 'Baixa'];

export const TICKET_STATUSES: TicketStatus[] = ['Aberto', 'Em Andamento', 'Resolvido'];

export const NEXT_STATUS_ACTION: Record<
  TicketStatus,
  { next: TicketStatus; label: string } | null
> = {
  Aberto: { next: 'Em Andamento', label: 'Iniciar Atendimento' },
  'Em Andamento': { next: 'Resolvido', label: 'Marcar como Resolvido' },
  Resolvido: null,
};
