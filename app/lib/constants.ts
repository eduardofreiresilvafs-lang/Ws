export const APP_NAME = 'Wesley Alemão';
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';
export const PIX_KEY = process.env.NEXT_PUBLIC_PIX_KEY || '+5511999999999';
export const PIX_RECEIVER = process.env.NEXT_PUBLIC_PIX_RECEIVER || 'WESLEY ALEMAO';
// PREÇO PADRÃO POR NÚMERO: R$ 10,00 (configurável via env ou painel admin)
export const PRICE_PER_NUMBER = Number(process.env.NEXT_PUBLIC_PRICE_PER_NUMBER || '10');

export const CAMPAIGN_FEATURED = {
  id: 1,
  title: 'RAM 2500 LARAMIE + R$ 50.000,00',
  prize: 'R$ 450.000,00',
  numbers_total: 1000000,
  numbers_sold: 650000,
  price: PRICE_PER_NUMBER,
  image:
    'https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&q=80&w=1000',
};

export const WINNERS = [
  {
    id: 1,
    name: 'Carlos Eduardo',
    prize: 'RAM 2500 Laramie',
    number: '123456',
    city: 'São Paulo - SP',
    date: '28/12/2026',
  },
  {
    id: 2,
    name: 'Fernanda Lima',
    prize: 'R$ 10.000,00',
    number: '654321',
    city: 'Rio de Janeiro - RJ',
    date: '27/12/2026',
  },
  {
    id: 3,
    name: 'Roberto Silva',
    prize: 'iPhone 15 Pro Max',
    number: '001122',
    city: 'Curitiba - PR',
    date: '25/12/2026',
  },
];

export const PAST_CAMPAIGNS = [
  {
    id: 101,
    title: 'HILUX SRX 2024',
    prize: 'R$ 300.000,00',
    status: 'CONCLUÍDO',
    date: '20/12/2026',
    image:
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 102,
    title: 'GOLF GTI MK7',
    prize: 'R$ 150.000,00',
    status: 'CONCLUÍDO',
    date: '15/12/2026',
    image:
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=400',
  },
];

export const NAV_TABS = [
  { id: 'loja', label: 'Loja' },
  { id: 'campanhas', label: 'Campanhas' },
  { id: 'titulos', label: 'Meus Títulos' },
  { id: 'carteira', label: 'Carteira' },
];

export const FOOTER_LINKS = [
  { label: 'Termos de Uso', href: '/termo-uso' },
  { label: 'Privacidade', href: '/privacidade' },
  { label: 'Regulamento', href: '/regulamento' },
  { label: 'Contato', href: '/contato' },
];
