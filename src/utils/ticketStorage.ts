import { TICKET_CATEGORIES, TICKET_PRIORITIES, TICKET_STATUSES } from '../constants/tickets';
import { MOCK_TICKETS } from '../data/mockTickets';
import type { Ticket, TicketCategory, TicketPriority, TicketStatus } from '../types/ticket';

const STORAGE_KEY = 'helpdesk-pro:tickets:v1';

function isValidTicket(item: unknown): item is Ticket {
  if (typeof item !== 'object' || item === null) {
    return false;
  }

  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.title === 'string' &&
    typeof candidate.description === 'string' &&
    typeof candidate.requester === 'string' &&
    typeof candidate.createdAt === 'string' &&
    TICKET_CATEGORIES.includes(candidate.category as TicketCategory) &&
    TICKET_PRIORITIES.includes(candidate.priority as TicketPriority) &&
    TICKET_STATUSES.includes(candidate.status as TicketStatus)
  );
}

/** Retorna uma cópia nova dos chamados iniciais. */
export function cloneInitialTickets(): Ticket[] {
  return MOCK_TICKETS.map((ticket) => ({ ...ticket }));
}

/** Carrega os chamados persistidos no localStorage ou retorna os dados iniciais. */
export function loadTickets(): Ticket[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return cloneInitialTickets();
    }

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.every(isValidTicket)) {
      return cloneInitialTickets();
    }

    return parsed;
  } catch {
    return cloneInitialTickets();
  }
}

/** Salva a lista de chamados no localStorage. */
export function saveTickets(tickets: Ticket[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
  } catch {
    // Ignora falhas de quota/armazenamento em ambientes restritos.
  }
}

/** Restaura os chamados iniciais no localStorage e retorna a lista restaurada. */
export function resetTickets(): Ticket[] {
  const initial = cloneInitialTickets();
  saveTickets(initial);
  return initial;
}

/** Gera o próximo identificador sequencial no padrão HD-XXX. */
export function generateNextTicketId(tickets: Ticket[]): string {
  const highestNumber = tickets.reduce((max, ticket) => {
    const match = /^HD-(\d+)$/.exec(ticket.id);
    if (!match) {
      return max;
    }
    const parsed = Number.parseInt(match[1], 10);
    return Number.isNaN(parsed) ? max : Math.max(max, parsed);
  }, 100);

  return `HD-${highestNumber + 1}`;
}
