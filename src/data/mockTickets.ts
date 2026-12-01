import type { Ticket } from '../types/ticket';

export const MOCK_TICKETS: Ticket[] = [
  {
    id: 'HD-101',
    title: 'Erro ao autenticar no portal corporativo via SSO',
    description:
      'Usuários do setor comercial recebem erro 403 ao tentar acessar o portal interno usando login único.',
    category: 'Acesso e Segurança',
    priority: 'Alta',
    status: 'Aberto',
    requester: 'Mariana Costa',
    createdAt: '2026-12-01T08:15:00.000Z',
  },
  {
    id: 'HD-102',
    title: 'Solicitação de acesso ao repositório de relatórios financeiros',
    description:
      'Necessária liberação de perfil somente leitura para acompanhamento do fechamento mensal.',
    category: 'Acesso e Segurança',
    priority: 'Média',
    status: 'Em Andamento',
    requester: 'Rafael Almeida',
    createdAt: '2026-11-30T16:40:00.000Z',
  },
  {
    id: 'HD-103',
    title: 'Lentidão intermitente na emissão de notas fiscais',
    description:
      'O módulo fiscal apresenta tempo de resposta acima de 30 segundos durante horários de pico.',
    category: 'Sistemas',
    priority: 'Alta',
    status: 'Aberto',
    requester: 'Camila Ferreira',
    createdAt: '2026-12-01T09:05:00.000Z',
  },
  {
    id: 'HD-104',
    title: 'Atualização de certificado digital na estação de atendimento',
    description:
      'Renovação do certificado A1 no terminal da recepção antes do vencimento desta semana.',
    category: 'Infraestrutura',
    priority: 'Baixa',
    status: 'Em Andamento',
    requester: 'Lucas Oliveira',
    createdAt: '2026-11-29T14:20:00.000Z',
  },
  {
    id: 'HD-105',
    title: 'Configuração de assinatura padrão no cliente de e-mail',
    description:
      'Aplicação do novo modelo institucional de assinatura com logotipo e ramal atualizado.',
    category: 'E-mail e Comunicação',
    priority: 'Baixa',
    status: 'Resolvido',
    requester: 'Fernanda Souza',
    createdAt: '2026-11-28T11:10:00.000Z',
  },
];
