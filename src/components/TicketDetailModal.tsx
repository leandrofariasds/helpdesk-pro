import {
  Check,
  Clock,
  MessageSquarePlus,
  Pencil,
  Send,
  Tag,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
  PRIORITY_STYLES,
  STATUS_STYLES,
  TICKET_CATEGORIES,
  TICKET_PRIORITIES,
  TICKET_STATUSES,
} from '../constants/ticketStyles';
import type {
  Ticket,
  TicketCategory,
  TicketPriority,
  TicketStatus,
} from '../types/ticket';

interface TicketDetailModalProps {
  ticket: Ticket | null;
  onClose: () => void;
  onUpdateTicket: (
    ticketId: string,
    updates: Partial<
      Pick<Ticket, 'title' | 'description' | 'priority' | 'status' | 'category'>
    >,
  ) => void;
  onAddComment: (ticketId: string, text: string) => void;
  onDeleteTicket: (ticketId: string) => void;
}

/** Modal interativo para visualizar, editar, comentar e excluir um chamado. */
export function TicketDetailModal({
  ticket,
  onClose,
  onUpdateTicket,
  onAddComment,
  onDeleteTicket,
}: TicketDetailModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(ticket?.title ?? '');
  const [draftDescription, setDraftDescription] = useState(
    ticket?.description ?? '',
  );
  const [draftCategory, setDraftCategory] = useState<TicketCategory>(
    ticket?.category ?? 'Sistema',
  );
  const [commentText, setCommentText] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (!ticket) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [ticket, onClose]);

  if (!ticket) return null;

  const priorityStyle = PRIORITY_STYLES[ticket.priority];
  const statusStyle = STATUS_STYLES[ticket.status];

  function handleStartEditing() {
    if (!ticket) return;
    setDraftTitle(ticket.title);
    setDraftDescription(ticket.description);
    setDraftCategory(ticket.category);
    setIsEditing(true);
  }

  function handleSaveEdits(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ticket) return;
    const trimmedTitle = draftTitle.trim();
    if (!trimmedTitle) return;

    onUpdateTicket(ticket.id, {
      title: trimmedTitle,
      description: draftDescription.trim() || 'Sem descrição detalhada.',
      category: draftCategory,
    });
    setIsEditing(false);
  }

  function handleSubmitComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ticket) return;
    const trimmed = commentText.trim();
    if (!trimmed) return;

    onAddComment(ticket.id, trimmed);
    setCommentText('');
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-ticket-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-semibold text-slate-700">
                {ticket.id}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${priorityStyle.badge}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${priorityStyle.dot}`} />
                Prioridade {ticket.priority}
              </span>
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyle}`}
              >
                {ticket.status}
              </span>
            </div>

            {!isEditing && (
              <h2
                id="detail-ticket-title"
                className="mt-2 text-base font-semibold text-slate-900 sm:text-lg"
              >
                {ticket.title}
              </h2>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-1">
            {!isEditing && (
              <button
                type="button"
                onClick={handleStartEditing}
                title="Editar título e descrição"
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Editar</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar detalhes"
              className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
          {isEditing ? (
            <form
              id="detail-ticket-title"
              onSubmit={handleSaveEdits}
              className="space-y-4 rounded-xl border border-indigo-200 bg-indigo-50/40 p-4"
            >
              <div>
                <label
                  htmlFor="edit-title"
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Título
                </label>
                <input
                  id="edit-title"
                  type="text"
                  required
                  value={draftTitle}
                  onChange={(event) => setDraftTitle(event.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-category"
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Categoria
                </label>
                <select
                  id="edit-category"
                  value={draftCategory}
                  onChange={(event) =>
                    setDraftCategory(event.target.value as TicketCategory)
                  }
                  className="w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                >
                  {TICKET_CATEGORIES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="edit-description"
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  Descrição
                </label>
                <textarea
                  id="edit-description"
                  rows={3}
                  value={draftDescription}
                  onChange={(event) => setDraftDescription(event.target.value)}
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false);
                    setDraftTitle(ticket.title);
                    setDraftDescription(ticket.description);
                    setDraftCategory(ticket.category);
                  }}
                  className="cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                >
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  Salvar alterações
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-4 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  Solicitante: <strong className="font-medium text-slate-800">{ticket.requester}</strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Tag className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  Categoria: <strong className="font-medium text-slate-800">{ticket.category}</strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  Aberto em: <strong className="font-medium text-slate-800">{ticket.createdAt}</strong>
                </span>
              </div>

              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
                <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                  Descrição
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  {ticket.description}
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 p-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="detail-status-select"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                Status do atendimento
              </label>
              <select
                id="detail-status-select"
                value={ticket.status}
                onChange={(event) =>
                  onUpdateTicket(ticket.id, {
                    status: event.target.value as TicketStatus,
                  })
                }
                className="w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
              >
                {TICKET_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="detail-priority-select"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                Prioridade
              </label>
              <select
                id="detail-priority-select"
                value={ticket.priority}
                onChange={(event) =>
                  onUpdateTicket(ticket.id, {
                    priority: event.target.value as TicketPriority,
                  })
                }
                className="w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
              >
                {TICKET_PRIORITIES.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <MessageSquarePlus className="h-4 w-4 text-slate-500" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-slate-900">
                Histórico de Atendimento ({ticket.comments.length})
              </h3>
            </div>

            {ticket.comments.length === 0 ? (
              <p className="rounded-xl border border-dashed border-slate-200 px-4 py-3 text-xs text-slate-500">
                Nenhum comentário registrado ainda. Adicione uma atualização abaixo.
              </p>
            ) : (
              <ul className="space-y-2.5">
                {ticket.comments.map((comment) => (
                  <li
                    key={comment.id}
                    className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-slate-800">
                        {comment.author}
                      </span>
                      <span className="text-slate-400">{comment.createdAt}</span>
                    </div>
                    <p className="mt-1 text-sm text-slate-700">{comment.text}</p>
                  </li>
                ))}
              </ul>
            )}

            <form onSubmit={handleSubmitComment} className="flex gap-2">
              <input
                type="text"
                value={commentText}
                onChange={(event) => setCommentText(event.target.value)}
                placeholder="Adicionar nota de atendimento..."
                aria-label="Adicionar nota de atendimento"
                className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!commentText.trim()}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Enviar</span>
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50/70 px-6 py-3.5">
          {confirmDelete ? (
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-rose-700">
                Confirmar exclusão?
              </span>
              <button
                type="button"
                onClick={() => onDeleteTicket(ticket.id)}
                className="cursor-pointer rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
              >
                Sim, excluir
              </button>
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancelar
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-rose-600 transition-colors hover:bg-rose-50"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Excluir chamado</span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 sm:text-sm"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
