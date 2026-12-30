'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import Link from 'next/link';
import { Wallet, ArrowUpRight, ArrowDownLeft, History, ChevronRight } from 'lucide-react';

interface WalletData {
  balance: number;
}

interface Transaction {
  id: string;
  amount: number;
  status: string;
  created_at: string;
  campaign?: { title: string };
}

export default function Carteira() {
  const { user, supabase, loading: authLoading } = useAuth();
  const [wallet, setWallet] = useState<WalletData | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    async function fetchData() {
      setLoading(true);
      const { data: walletData } = await supabase
        .from('wallets')
        .select('balance')
        .eq('user_id', user.id)
        .single();
      if (walletData) setWallet(walletData);

      const { data: txs } = await supabase
        .from('transactions')
        .select('id, amount, status, created_at, campaign_id, campaigns (title)')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(20);
      if (txs) setTransactions(txs as any);
      setLoading(false);
    }
    fetchData();
  }, [user, supabase]);

  if (authLoading || loading) {
    return <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">Carregando...</div>;
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
        <div className="bg-[#121212] p-8 rounded-2xl text-center">
          <h2 className="text-xl font-black mb-4">Faça login para acessar sua carteira</h2>
          <Link href="/login" className="text-red-400 hover:text-red-500 font-bold">Entrar</Link>
        </div>
      </div>
    );
  }

  const formatCurrency = (cents: number) => `R$ ${(cents / 100).toFixed(2).replace('.', ',')}`;

  return (
    <div className="min-h-screen bg-black text-white p-4 pb-24">
      <header className="sticky top-0 z-50 bg-[#121212] border-b border-white/5 px-4 py-3 flex items-center justify-between">
        <h1 className="text-xl font-black uppercase italic">Carteira</h1>
      </header>

      <main className="max-w-2xl mx-auto space-y-6 pt-4">
        {/* Saldo */}
        <div className="bg-gradient-to-br from-red-600/20 to-red-900/10 rounded-3xl p-8 border border-red-600/30 shadow-xl shadow-red-900/10">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Saldo Disponível</span>
            <Wallet className="text-yellow-500" size={24} />
          </div>
          <div className="text-5xl font-black text-yellow-500 tracking-tighter">
            {wallet ? formatCurrency(wallet.balance) : 'R$ 0,00'}
          </div>
          <div className="mt-6 flex gap-3">
            <Link
              href="/carteira/depositar"
              className="flex-1 py-3 bg-red-600 hover:bg-red-700 text-white font-black rounded-xl text-center text-sm transition-all shadow-lg shadow-red-900/20 flex items-center justify-center gap-2"
            >
              <ArrowDownLeft size={16} /> Depositar
            </Link>
            <Link
              href="/carteira/sacar"
              className="flex-1 py-3 bg-[#121212] hover:bg-[#1a1a1a] text-white font-black rounded-xl text-center text-sm transition-all border border-white/10 flex items-center justify-center gap-2"
            >
              <ArrowUpRight size={16} /> Sacar
            </Link>
          </div>
        </div>

        {/* Histórico */}
        <div className="bg-[#121212] rounded-3xl border border-white/5 overflow-hidden">
          <div className="p-4 border-b border-white/5 flex items-center justify-between">
            <h2 className="font-black uppercase tracking-tight flex items-center gap-2">
              <History size={20} /> Movimentações
            </h2>
          </div>
          {transactions.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              Nenhuma movimentação encontrada.
            </div>
          ) : (
            <ul className="divide-y divide-white/5">
              {transactions.map((tx) => (
                <li key={tx.id} className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        tx.status === 'approved' ? 'bg-green-600/20' : 'bg-yellow-600/20'
                      }`}
                    >
                      {tx.status === 'approved' ? (
                        <ArrowDownLeft size={18} className="text-green-500" />
                      ) : (
                        <History size={18} className="text-yellow-500" />
                      )}
                    </div>
                    <div>
                      <p className="font-black text-sm truncate max-w-xs">
                        {tx.campaigns ? (tx.campaigns as any).title : 'Transação'}
                      </p>
                      <p className="text-[10px] text-gray-500 uppercase">
                        {new Date(tx.created_at).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-sm font-black ${
                        tx.status === 'approved' ? 'text-green-500' : 'text-yellow-500'
                      }`}
                    >
                      {tx.status === 'approved' ? '+' : ''}{formatCurrency(tx.amount)}
                    </span>
                    <ChevronRight className="text-gray-500" size={16} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
}