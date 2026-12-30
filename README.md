# WESLEY ALEMÃO - Sistema de Campanhas Premiáveis

Projeto completo de campanhas premiáveis com front-end Next.js, Supabase, autenticação e pagamentos PIX.

## Pré-requisitos

- Node.js 18+
- Projeto no Supabase (ou outro banco compatível)
- Variáveis de ambiente configuradas

## Configuração

Crie um arquivo `.env.local` com as seguintes variáveis:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_WHATSAPP_NUMBER=5511999999999
```

Para o Supabase, execute o schema em `migrations/001_initial_schema.sql` no SQL Editor.

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse: http://localhost:3000

## Deploy (Vercel)

1. Crie um repositório com o código.
2. Importe o projeto no Vercel.
3. Adicione as variáveis de ambiente.
4. Deploy automático.

Alternativa: use o comando `vercel` no diretório com o código.

## Funcionalidades

- Página inicial com banner, ganhadores e histórico
- Página de compra com seletor de quantidade e cálculo (R$ 10,00 por número)
- Página de pagamento PIX com QR Code
- Autenticação (cadastro, login)
- Carteira com saldo e transações
- Painel administrativo (em desenvolvimento)
- Webhook para confirmação de pagamentos

## Nota sobre dados

Todos os dados de exemplo são fictícios. Para operar campanhas reais, verifique as autorizações legais e LGPD no Brasil.
