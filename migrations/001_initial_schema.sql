-- Schema inicial para plataforma de campanhas premiáveis
-- Executar no SQL Editor do Supabase

-- Tabela de campanhas
CREATE TABLE campaigns (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  banner_url TEXT NOT NULL,
  prize_value BIGINT NOT NULL DEFAULT 0, -- em centavos
  total_numbers INTEGER NOT NULL DEFAULT 0,
  price_per_number BIGINT NOT NULL DEFAULT 1000, -- em centavos, padrão R$ 10,00
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'draft', 'cancelled')),
  draw_date TIMESTAMPTZ,
  draw_method TEXT,
  draw_identifier TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Habilitar RLS
ALTER TABLE campaigns ENABLE ROW LEVEL SECURITY;

-- Políticas: campanhas ativas visíveis para todos
CREATE POLICY "Campanhas ativas são públicas" ON campaigns
  FOR SELECT USING (status = 'active');

-- Políticas: apenas admin pode inserir/atualizar/deletar
CREATE POLICY "Admin gerencia campanhas" ON campaigns
  FOR ALL USING (auth.jwt() ->> 'role' = 'admin');

-- Tabela de perfis de usuários (estende auth.users do Supabase)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT NOT NULL,
  cpf TEXT UNIQUE,
  phone TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Usuários veem seu próprio perfil" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Usuários editam seu próprio perfil" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Admin gerencia perfis" ON profiles
  FOR ALL USING (auth.jwt() ->> 'role' = 'admin');

-- Tabela de carteira dos usuários
CREATE TABLE wallets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  balance BIGINT NOT NULL DEFAULT 0, -- em centavos
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE wallets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Usuários veem sua própria carteira" ON wallets
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Admin gerencia carteiras" ON wallets
  FOR ALL USING (auth.jwt() ->> 'role' = 'admin');

-- Tabela de transações/pagamentos
CREATE TABLE transactions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  campaign_id UUID REFERENCES campaigns(id) ON DELETE CASCADE NOT NULL,
  amount BIGINT NOT NULL, -- em centavos
  quantity INTEGER NOT NULL DEFAULT 1,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'expired')),
  payment_method TEXT NOT NULL DEFAULT 'pix',
  pix_code TEXT,
  pix_qr_code TEXT,
  transaction_id TEXT UNIQUE,
  paid_at TIMESTAMPTZ,
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Usuários veem suas próprias transações" ON transactions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Admin gerencia transações" ON transactions
  FOR ALL USING (auth.jwt() ->> 'role' = 'admin');

-- Tabela de títulos/números comprados
CREATE TABLE tickets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  transaction_id UUID REFERENCES transactions(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  campaign_id UUID REFERENCES campaigns(id) ON DELETE CASCADE NOT NULL,
  number TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'reserved' CHECK (status IN ('reserved', 'confirmed', 'cancelled')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE tickets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Usuários veem seus próprios títulos" ON tickets
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Admin gerencia títulos" ON tickets
  FOR ALL USING (auth.jwt() ->> 'role' = 'admin');

-- Tabela de ganhadores
CREATE TABLE winners (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  campaign_id UUID REFERENCES campaigns(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  ticket_number TEXT NOT NULL,
  prize_value BIGINT NOT NULL, -- em centavos
  location TEXT NOT NULL,
  draw_date TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE winners ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Ganhadores são públicos" ON winners
  FOR SELECT USING (true);

CREATE POLICY "Admin gerencia ganhadores" ON winners
  FOR ALL USING (auth.jwt() ->> 'role' = 'admin');

-- Tabela de configurações admin
CREATE TABLE admin_settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  whatsapp_number TEXT,
  company_name TEXT DEFAULT 'Wesley Alemão',
  terms_url TEXT,
  privacy_url TEXT,
  regulation_url TEXT,
  min_age INTEGER DEFAULT 18,
  certification_info TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE admin_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Configurações são públicas" ON admin_settings
  FOR SELECT USING (true);

CREATE POLICY "Admin gerencia configurações" ON admin_settings
  FOR ALL USING (auth.jwt() ->> 'role' = 'admin');

-- Inserir configurações padrão
INSERT INTO admin_settings (whatsapp_number, company_name, min_age)
VALUES ('5511999999999', 'Wesley Alemão', 18);

-- Inserir campanha de exemplo (dados fictícios para desenvolvimento)
INSERT INTO campaigns (title, description, banner_url, prize_value, total_numbers, price_per_number, status, draw_date, draw_method)
VALUES (
  'RAM 2500 LARAMIE + R$ 50.000,00',
  'Campanha especial de fim de ano com caminhonete RAM 2500 Laramie e prêmio em dinheiro.',
  'https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&q=80&w=1000',
  45000000, -- R$ 450.000,00
  1000000,
  1000, -- R$ 10,00
  'active',
  NOW() + INTERVAL '30 days',
  'Loteria Federal'
);