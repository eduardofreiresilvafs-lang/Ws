/**
 * TESTE DE SIMULAÇÃO DE PAGAMENTO PIX
 *
 * Este script simula o recebimento de um webhook de pagamento confirmado.
 * Execute primeiro: npm run dev (para subir o servidor Next.js)
 * Depois rode: node tests/test-payment.js
 */

async function testWebhook() {
  const mockPayload = {
    status: 'PAID',
    external_id: 'order_test_12345',
    transaction_id: 'txn_test_abc_123',
    amount: 15.00,
    user_id: 'user_test_001'
  };

  console.log('========================================');
  console.log('TESTE DE PAGAMENTO - WEBHOOK PIX');
  console.log('========================================');
  console.log('Payload enviado:', mockPayload);
  console.log('----------------------------------------');

  try {
    const response = await fetch('http://localhost:3000/api/webhook', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(mockPayload)
    });

    const data = await response.json();
    console.log('Status HTTP:', response.status);
    console.log('Resposta do servidor:', JSON.stringify(data, null, 2));

    if (response.ok) {
      console.log('\n✅ TESTE PASSOU: Webhook recebido com sucesso!');
    } else {
      console.log('\n❌ TESTE FALHOU: Servidor respondeu com erro');
    }
  } catch (error) {
    console.error('\n❌ ERRO: Não foi possível conectar ao servidor.');
    console.error('Certifique-se de que o Next.js está rodando (npm run dev)');
    console.error('Erro:', error.message);
  }

  console.log('========================================\n');
}

testWebhook();
