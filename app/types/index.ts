export interface Campaign {
  id: string;
  title: string;
  description: string;
  banner_url: string;
  prize_value: number; // em centavos
  total_numbers: number;
  price_per_number: number; // em centavos - padrão R$ 10,00 = 1000
  status: 'active' | 'completed' | 'draft' | 'cancelled';
  draw_date: string;
  draw_method?: string;
  draw_identifier?: string;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: string;
  email: string;
  full_name: string;
  cpf?: string;
  phone?: string;
  created_at: string;
  updated_at: string;
}

export interface Wallet {
  id: string;
  user_id: string;
  balance: number; // em centavos
  updated_at: string;
}

export interface Transaction {
  id: string;
  user_id: string;
  campaign_id: string;
  amount: number; // em centavos
  quantity: number;
  status: 'pending' | 'approved' | 'rejected' | 'expired';
  payment_method: 'pix';
  pix_code?: string;
  pix_qr_code?: string;
  transaction_id?: string;
  paid_at?: string;
  expires_at: string;
  created_at: string;
  updated_at: string;
}

export interface Ticket {
  id: string;
  transaction_id: string;
  user_id: string;
  campaign_id: string;
  number: string;
  status: 'reserved' | 'confirmed' | 'cancelled';
  created_at: string;
}

export interface Winner {
  id: string;
  campaign_id: string;
  user_id: string;
  ticket_number: string;
  prize_value: number;
  location: string;
  draw_date: string;
  created_at: string;
}

export interface AdminSettings {
  id: string;
  whatsapp_number: string;
  company_name: string;
  terms_url: string;
  privacy_url: string;
  regulation_url: string;
  min_age: number;
  certification_info?: string;
  updated_at: string;
}

export type CampaignStatus = Campaign['status'];
export type TransactionStatus = Transaction['status'];
export type TicketStatus = Ticket['status'];