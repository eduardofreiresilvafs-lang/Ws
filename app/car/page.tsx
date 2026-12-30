'use client';

import { useState, useEffect } from 'react';
import { LayoutDashboard, Users, ShoppingCart, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { cn } from '@/lib/utils';

export default function CarteiraPage() {
  const [saldo, setSaldo] = useState(0);
  const [movimentacoes, setMovimentacoes] = useState<any[]>([]);
  const [compras, setCompras] = useState<any[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function carregarDados() {
      // TODO: Implementar autenticação real (Supabase Auth)
      // Por enquanto, simulando com user_id fixo para demonstração
      const userId = '00000000-0000-0000-0000-000000000000'; // Substituir pelo user real logado

      try {
        // Carregar pedidos/pagamentos do usuário
        const { data: orders, error } = await supabase
          .from('orders')
          .select('*')
          .eq('user_id', userId)
          .order('created_at', { ascending: false });

        if (error) throw error;

        // Simular cálculo de saldo baseado nos status
        const totalConfirmado = orders?.filter(o => o.status === 'CONFIRMADO')?.reduce((sum, o) => sum + (o.amount || 0), 0) || 0;
        const totalPendente = orders?.filter(o => o.status === 'PENDENTE')?.reduce((sum, o) => sum + (o.amount || 0), 0) || 0;

        setSaldo(totalConfirmado);
        setMovimentacoes(orders || []);
        setCompras(orders || []);
        setCarregando(false);
      } catch (err) {
        console.error('Erro ao carregar carteira:', err);
        setCarregando(false);
      }
    }

    carregarDados();
  }, []);

  if (carregando) {
    return (
      <div className="min-h-screen bg-black text-white p-8">
        <p className="text-lg">Carregando dados da carteira...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <header className="mb-8">
        <h2 className="text-2xl font-black uppercase italic">MINHA CARTEIRA</h2>
        <p className="text-gray-400 text-sm uppercase tracking-wider">
          Controle de pagamentos e títulos adquiridos
        </p>
      </header>

      {/* Saldo */}
      <div className="bg-[#121212] p-6 rounded-3xl border border-white/10 mb-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Saldo Disponível</p>
            <p className="text-4xl font-black text-red-600">{saldo.toFixed(2).replace('.', ',')}</p>
          </div>
          <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-500"><path d="M12 2v20M8 12h16M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2Z"/></svg>
          </div>
        </div>
      </div>

      {/* Histórico de Movimentações */}
      <section>
        <h3 className="text-lg font-black uppercase italic mb-4">Histórico de Movimentações</h3>

        {movimentacoes.length === 0 ? (
          <p className="text-gray-500">Nenhuma movimentação encontrada.</p>
        ) : (
          <div className="space-y-3 max-h-[400px] overflow-y-auto scrollbar-hide">
            {movimentacoes.map((mov) => (
              <div
                key={mov.id}
                className={`flex items-center gap-3 px-3 py-2 rounded-2xl border border-white/5 ${
                  mov.status === 'CONFIRMADO' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
                } transition-colors`}
              >
                <div className="w-10 h-10 rounded-xl ${
                  mov.status === 'CONFIRMADO' ? 'bg-green-500' : 'bg-red-600'
                } flex items-center justify-center font-black text-xs">
                  {mov.status.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-black truncate">{mov.external_id || 'Pedido #'}</p>
                  <p className="text-[9px] text-gray-500 uppercase">R$ {mov.amount?.toFixed(2).replace('.', ',')}</p>
                </div>
                <span className="text-[9px] font-bold uppercase ${
                  mov.status === 'CONFIRMADO' ? 'text-green-400' : 'text-red-400'
                }">{mov.status}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Compras Realizadas (Linha do tempo) */}
      <section>
        <h3 className="text-lg font-black uppercase italic mb-4">Minhas Compras</h3>

        {compras.length === 0 ? (
          <p className="text-gray-500">Nenhuma compra registrada ainda.</p>
        ) : (
          <div className="space-y-3 max-h-[400px] overflow-y-auto scrollbar-hide">
            {compras.map((compra) => (
              <div
                key={compra.id}
                className="flex items-center gap-3 px-3 py-2 rounded-2xl border border-white/5 bg-[#161616] transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-600 to-red-900 flex items-center justify-center font-black text-xs">
                  {compra.id.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-black truncate text-sm">{compra.external_id || 'N/A'}</p>
                  <p className="text-[9px] text-gray-500 uppercase">R$ {compra.amount?.toFixed(2).replace('.', ',')}</p>
                </div>
                <span className="text-[9px] font-bold uppercase text-red-400">{compra.status}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
