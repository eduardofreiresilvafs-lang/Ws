// Configurações da plataforma - preços e valores
export const PRICING = {
  // Preço padrão por número conforme solicitado: R$ 10,00 = 1000 centavos
  DEFAULT_PRICE_PER_NUMBER: 1000,
};

// Valores rápidos de seleção (em centavos e quantidade)
// Ajustáveis pelo admin futuramente
export const QUICK_QUANTITIES = [10, 50, 100];

export const PAYMENT = {
  METHOD_PIX: 'pix',
  STATUS_PENDING: 'pending',
  STATUS_APPROVED: 'approved',
  STATUS_REJECTED: 'rejected',
  STATUS_EXPIRED: 'expired',
};

export const AUTH = {
  MIN_AGE: 18,
};

export const CAMPANHAS = {
  STATUS_ACTIVE: 'active',
  STATUS_COMPLETED: 'completed',
  STATUS_DRAFT: 'draft',
  STATUS_CANCELLED: 'cancelled',
};

export const TICKETS = {
  STATUS_RESERVED: 'reserved',
  STATUS_CONFIRMED: 'confirmed',
  STATUS_CANCELLED: 'cancelled',
};