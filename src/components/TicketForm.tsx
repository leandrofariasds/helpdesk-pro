import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { TICKET_CATEGORIES, TICKET_PRIORITIES } from '../constants/tickets';
import type { Ticket, TicketCategory, TicketFormData, TicketPriority } from '../types/ticket';

interface TicketFormProps {
  initialTicket: Ticket | null;
  onSave: (data: TicketFormData) => void;
  onClose: () => void;
}

/** Modal de criação e edição de chamados com validação em português. */
export function TicketForm({ initialTicket, onSave, onClose }: TicketFormProps) {
  const [title, setTitle] = useState(initialTicket?.title ?? '');
  const [description, setDescription] = useState(initialTicket?.description ?? '');
  const [category, setCategory] = useState<TicketCategory>(
    initialTicket?.category ?? 'Sistemas',
  );
  const [priority, setPriority] = useState<TicketPriority>(
    initialTicket?.priority ?? 'Média',
  );
  const [requester, setRequester] = useState(initialTicket?.requester ?? '');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();
    const trimmedRequester = requester.trim();

    if (!trimmedTitle || !trimmedDescription || !trimmedRequester) {
      setErrorMessage('Preencha título, solicitante e descrição para salvar o chamado.');
      return;
    }

    onSave({
      title: trimmedTitle,
      description: trimmedDescription,
      category,
      priority,
      requester: trimmedRequester,
    });
  };

  const isEditing = initialTicket !== null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ticket-form-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 id="ticket-form-title" className="text-lg font-semibold text-slate-900">
              {isEditing ? `Editar Chamado ${initialTicket.id}` : 'Abrir Novo Chamado'}
            </h2>
            <p className="text-xs text-slate-500">
              {isEditing
                ? 'Atualize as informações do atendimento selecionado.'
                : 'O chamado será criado com status inicial "Aberto".'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar formulário"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5" noValidate>
          {errorMessage && (
            <div
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
            >
              {errorMessage}
            </div>
          )}

          <div>
            <label htmlFor="ticket-title" className="block text-sm font-medium text-slate-700">
              Título <span className="text-rose-500">*</span>
            </label>
            <input
              id="ticket-title"
              type="text"
              value={title}
              onChange={(event) => {
                setTitle(event.target.value);
                if (errorMessage) setErrorMessage('');
              }}
              placeholder="Ex.: Falha ao acessar o sistema de faturamento"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
              autoFocus
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="ticket-requester"
                className="block text-sm font-medium text-slate-700"
              >
                Solicitante <span className="text-rose-500">*</span>
              </label>
              <input
                id="ticket-requester"
                type="text"
                value={requester}
                onChange={(event) => {
                  setRequester(event.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                placeholder="Ex.: Ana Paula Silva"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="ticket-category"
                className="block text-sm font-medium text-slate-700"
              >
                Categoria
              </label>
              <select
                id="ticket-category"
                value={category}
                onChange={(event) => setCategory(event.target.value as TicketCategory)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
              >
                {TICKET_CATEGORIES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="ticket-priority" className="block text-sm font-medium text-slate-700">
              Prioridade
            </label>
            <select
              id="ticket-priority"
              value={priority}
              onChange={(event) => setPriority(event.target.value as TicketPriority)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
            >
              {TICKET_PRIORITIES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="ticket-description"
              className="block text-sm font-medium text-slate-700"
            >
              Descrição <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="ticket-description"
              rows={3}
              value={description}
              onChange={(event) => {
                setDescription(event.target.value);
                if (errorMessage) setErrorMessage('');
              }}
              placeholder="Descreva o problema ou solicitação com detalhes..."
              className="mt-1.5 w-full resize-y rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none"
            >
              {isEditing ? 'Salvar Alterações' : 'Criar Chamado'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
