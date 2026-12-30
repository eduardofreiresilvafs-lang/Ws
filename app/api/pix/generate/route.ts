export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const amount = searchParams.get('amount') || '10.00'; // Padrão R$ 10,00
  const txid = searchParams.get('txid') || 'WESLEYALEMAO';

  // Payload PIX estático para testes/sandbox (substitua pela API real do gateway)
  // Em produção, a chamada POST cria a cobrança via API do Asaas/MercadoPago e retorna o QR Code real.
  const pixPayload = `00020126360014BR.GOV.BCB.PIX0114+55119999999995204000053039865405${Number(amount).toFixed(2)}5802BR5925WESLEY ALEMAO6009SAO PAULO62070503***6304E2D1`;

  return Response.json({
    success: true,
    pixCode: pixPayload,
    amount: Number(amount),
    txid,
    expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(), // 15 minutos
  });
}
