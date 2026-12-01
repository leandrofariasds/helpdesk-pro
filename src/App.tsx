import { useEffect, useMemo, useState } from 'react';
import { Header } from './components/Header';
import { SummaryCards } from './components/SummaryCards';
import { TicketFilters } from './components/TicketFilters';
import { TicketForm } from './components/TicketForm';
import { TicketList } from './components/TicketList';
import type { Ticket, TicketFiltersState, TicketFormData, TicketStatus } from './types/ticket';
import {
  generateNextTicketId,
  loadTickets,
  resetTickets,
  saveTickets,
} from './utils/ticketStorage';

const INITIAL_FILTERS: TicketFiltersState = {
  search: '',
  status: 'Todos',
  priority: 'Todas',
};

export function App() {
  const [tickets, setTickets] = useState<Ticket[]>(() => loadTickets());
  const [filters, setFilters] = useState<TicketFiltersState>(INITIAL_FILTERS);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTicket, setEditingTicket] = useState<Ticket | null>(null);

  useEffect(() => {
    saveTickets(tickets);
  }, [tickets]);

  const hasActiveFilters =
    filters.search.trim() !== '' || filters.status !== 'Todos' || filters.priority !== 'Todas';

  const filteredTickets = useMemo(() => {
    const query = filters.search.trim().toLowerCase();

    return tickets.filter((ticket) => {
      if (filters.status !== 'Todos' && ticket.status !== filters.status) {
        return false;
      }
      if (filters.priority !== 'Todas' && ticket.priority !== filters.priority) {
        return false;
      }
      if (!query) {
        return true;
      }

      return (
        ticket.id.toLowerCase().includes(query) ||
        ticket.title.toLowerCase().includes(query) ||
        ticket.description.toLowerCase().includes(query) ||
        ticket.requester.toLowerCase().includes(query) ||
        ticket.category.toLowerCase().includes(query)
      );
    });
  }, [tickets, filters]);

  const handleOpenNewTicket = () => {
    setEditingTicket(null);
    setIsFormOpen(true);
  };

  const handleOpenEditTicket = (ticket: Ticket) => {
    setEditingTicket(ticket);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingTicket(null);
  };

  const handleSaveTicket = (formData: TicketFormData) => {
    if (editingTicket) {
      setTickets((current) =>
        current.map((ticket) =>
          ticket.id === editingTicket.id ? { ...ticket, ...formData } : ticket,
        ),
      );
    } else {
      setTickets((current) => {
        const newTicket: Ticket = {
          id: generateNextTicketId(current),
          ...formData,
          status: 'Aberto',
          createdAt: new Date().toISOString(),
        };
        return [newTicket, ...current];
      });
    }

    handleCloseForm();
  };

  const handleChangeStatus = (id: string, nextStatus: TicketStatus) => {
    setTickets((current) =>
      current.map((ticket) =>
        ticket.id === id ? { ...ticket, status: nextStatus } : ticket,
      ),
    );
  };

  const handleDeleteTicket = (id: string) => {
    setTickets((current) => current.filter((ticket) => ticket.id !== id));
  };

  const handleResetData = () => {
    const restored = resetTickets();
    setTickets(restored);
    setFilters(INITIAL_FILTERS);
    handleCloseForm();
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Header onOpenNewTicket={handleOpenNewTicket} onResetData={handleResetData} />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-6 sm:space-y-8 sm:px-6 sm:py-8 lg:px-8">
        <SummaryCards
          tickets={tickets}
          selectedStatus={filters.status}
          onSelectStatus={(status) =>
            setFilters((current) => ({ ...current, status }))
          }
        />

        <TicketFilters
          filters={filters}
          onChange={setFilters}
          onClear={() => setFilters(INITIAL_FILTERS)}
          hasActiveFilters={hasActiveFilters}
          filteredCount={filteredTickets.length}
          totalCount={tickets.length}
        />

        <TicketList
          tickets={filteredTickets}
          hasActiveFilters={hasActiveFilters}
          onClearFilters={() => setFilters(INITIAL_FILTERS)}
          onChangeStatus={handleChangeStatus}
          onEdit={handleOpenEditTicket}
          onDelete={handleDeleteTicket}
        />
      </main>

      <footer className="border-t border-slate-200/80 bg-white/60 py-4 text-center text-xs text-slate-500">
        HelpDesk Pro • Sistema de Gestão de Chamados e Atendimento
      </footer>

      {isFormOpen && (
        <TicketForm
          initialTicket={editingTicket}
          onSave={handleSaveTicket}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
}

export default App;
