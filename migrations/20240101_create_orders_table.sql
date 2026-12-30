-- Migração: Cria tabela de pedidos/pedidos para o sistema de campanhas
-- Esta tabela armazena o status dos pagamentos e dados dos usuários

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  external_id text not null unique, -- ID externo gerado pelo sistema (ex: order_123)
  status text not null default 'PENDENTE', -- PENDENTE, CONFIRMADO, CANCELADO
  amount numeric(10,2) not null default 0, -- Valor pago em reais
  paid_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time default timezone('utc'::text, now())
);

-- Comentário para documentação
comment on table public.orders is 'Tabela de controle de pedidos e pagamentos do sistema de campanhas';

-- Create index for faster lookups by external_id (usado no webhook)
create index if not exists idx_orders_external_id on public.orders(external_id);

-- Create index for user lookups
create index if not exists idx_orders_user_id on public.orders(user_id);

-- Habilitar RLS (Row Level Security) - importante para segurança
alter table public.orders enable row level security;

-- Políticas de acesso (exemplos):
-- Usuários podem ver seus próprios pedidos
create policy "Users can view own orders" on public.orders
  for select using (auth.uid() = user_id);

-- Administradores podem gerenciar todos os pedidos
-- (Você pode criar uma política separada usando um role 'admin' ou JWT claims)
