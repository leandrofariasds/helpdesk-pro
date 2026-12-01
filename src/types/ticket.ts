export type TicketPriority = 'Alta' | 'Média' | 'Baixa';

export type TicketStatus = 'Aberto' | 'Em Andamento' | 'Resolvido';

export type TicketCategory =
  | 'Infraestrutura'
  | 'Acesso e Segurança'
  | 'Sistemas'
  | 'Hardware'
  | 'E-mail e Comunicação'
  | 'Outros';

export interface Ticket {
  id: string;
  title: string;
  description: string;
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
  requester: string;
  createdAt: string;
}

export interface TicketFormData {
  title: string;
  description: string;
  category: TicketCategory;
  priority: TicketPriority;
  requester: string;
}

export interface TicketFiltersState {
  search: string;
  status: TicketStatus | 'Todos';
  priority: TicketPriority | 'Todas';
}
