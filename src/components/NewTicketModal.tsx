import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
  TICKET_CATEGORIES,
  TICKET_PRIORITIES,
  TICKET_STATUSES,
} from '../constants/ticketStyles';
import type {
  TicketCategory,
  TicketPriority,
  TicketStatus,
} from '../types/ticket';

export interface NewTicketInput {
  title: string;
  description: string;
  requester: string;
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
}

interface NewTicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (input: NewTicketInput) => void;
}

/** Modal com formulário completo para abertura de um novo chamado. */
export function NewTicketModal({ isOpen, onClose, onCreate }: NewTicketModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [requester, setRequester] = useState('');
  const [category, setCategory] = useState<TicketCategory>('Sistema');
  const [priority, setPriority] = useState<TicketPriority>('Média');
  const [status, setStatus] = useState<TicketStatus>('Aberto');

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    onCreate({
      title: trimmedTitle,
      description:
        description.trim() || 'Sem detalhes adicionais informados na abertura.',
      requester: requester.trim() || 'Equipe Interna',
      category,
      priority,
      status,
    });

    setTitle('');
    setDescription('');
    setRequester('');
    setCategory('Sistema');
    setPriority('Média');
    setStatus('Aberto');
    onClose();
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-ticket-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 id="new-ticket-title" className="text-base font-semibold text-slate-900">
              Novo Chamado
            </h2>
            <p className="text-xs text-slate-500">
              Preencha as informações para registrar na fila de atendimento
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
          <div>
            <label
              htmlFor="ticket-title"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Título do chamado *
            </label>
            <input
              id="ticket-title"
              type="text"
              required
              autoFocus
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Ex.: Erro ao gerar relatório de vendas"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="ticket-requester"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                Solicitante
              </label>
              <input
                id="ticket-requester"
                type="text"
                value={requester}
                onChange={(event) => setRequester(event.target.value)}
                placeholder="Nome do colaborador"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="ticket-category"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                Categoria
              </label>
              <select
                id="ticket-category"
                value={category}
                onChange={(event) => setCategory(event.target.value as TicketCategory)}
                className="w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
              >
                {TICKET_CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="ticket-priority"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                Prioridade
              </label>
              <select
                id="ticket-priority"
                value={priority}
                onChange={(event) => setPriority(event.target.value as TicketPriority)}
                className="w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
              >
                {TICKET_PRIORITIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="ticket-status"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                Status inicial
              </label>
              <select
                id="ticket-status"
                value={status}
                onChange={(event) => setStatus(event.target.value as TicketStatus)}
                className="w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
              >
                {TICKET_STATUSES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="ticket-description"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Descrição
            </label>
            <textarea
              id="ticket-description"
              rows={3}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Descreva o problema, impacto e passos para reproduzir..."
              className="w-full resize-none rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 sm:text-sm"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="cursor-pointer rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-indigo-700 sm:text-sm"
            >
              Criar Chamado
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
