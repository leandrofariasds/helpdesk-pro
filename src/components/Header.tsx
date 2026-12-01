import { Headset, Plus, RotateCcw } from 'lucide-react';

interface HeaderProps {
  onOpenNewTicket: () => void;
  onResetData: () => void;
}

/** Cabeçalho principal da aplicação HelpDesk Pro com ações globais. */
export function Header({ onOpenNewTicket, onResetData }: HeaderProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <Headset className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              HelpDesk Pro
            </h1>
            <p className="text-xs text-slate-500 sm:text-sm">
              Sistema de Gestão de Chamados e Atendimento
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onResetData}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 sm:text-sm"
          >
            <RotateCcw className="h-4 w-4 text-slate-500" aria-hidden="true" />
            Resetar dados iniciais
          </button>

          <button
            type="button"
            onClick={onOpenNewTicket}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none sm:text-sm"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Novo Chamado
          </button>
        </div>
      </div>
    </header>
  );
}
