import { createClient } from '@supabase/supabase-js';

// Usamos a SERVICE_ROLE_KEY para operações administrativas (server-side)
// NUNCA exponha esta chave no front-end
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Simulação de validação de webhook do gateway
    // Adapte o `body` conforme o formato do seu gateway (Asaas/MercadoPago/etc)
    const externalTransactionId = body.id;
    const status = body.status;

    if (status === 'PAID') {
      // 1. Encontrar a transação no banco
      const { data: transaction, error: fetchError } = await supabaseAdmin
        .from('transactions')
        .select('*')
        .eq('transaction_id', externalTransactionId)
        .single();

      if (fetchError || !transaction) throw new Error('Transação não encontrada');

      // 2. Atualizar transação
      await supabaseAdmin
        .from('transactions')
        .update({ status: 'approved', paid_at: new Date().toISOString() })
        .eq('id', transaction.id);

      // 3. (OPCIONAL) Gerar números de sorteio (ex: criar registros na tabela tickets)
      // Aqui você implementaria a lógica de atribuir números aleatórios ou sequenciais

      return new Response(JSON.stringify({ success: true }), { status: 200 });
    }

    return new Response(JSON.stringify({ message: 'Ignorado' }), { status: 200 });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
