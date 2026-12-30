'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase-browser';
import { Campaign } from '@/types';
import { Loader2, Plus, Edit, Trash2 } from 'lucide-react';

export default function AdminDashboard() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCampaigns() {
      const { data } = await supabase.from('campaigns').select('*').order('created_at', { ascending: false });
      if (data) setCampaigns(data);
      setLoading(false);
    }
    fetchCampaigns();
  }, []);

  if (loading) return <div className="min-h-screen bg-black text-white flex items-center justify-center">Carregando admin...</div>;

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-black uppercase italic">Dashboard Admin</h1>
          <button className="flex items-center gap-2 bg-red-600 px-4 py-2 rounded-lg font-black text-sm uppercase hover:bg-red-700">
            <Plus size={16} /> Nova Campanha
          </button>
        </div>

        <div className="bg-[#121212] rounded-2xl border border-white/5 overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-black/40 text-gray-400 uppercase font-bold text-[10px]">
              <tr>
                <th className="p-4">Campanha</th>
                <th className="p-4">Status</th>
                <th className="p-4">Preço</th>
                <th className="p-4">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {campaigns.map((c) => (
                <tr key={c.id}>
                  <td className="p-4 font-bold">{c.title}</td>
                  <td className="p-4">
                    <span className="bg-green-600/20 text-green-500 px-2 py-1 rounded text-[10px] font-bold uppercase">
                      {c.status}
                    </span>
                  </td>
                  <td className="p-4">R$ {(c.price_per_number / 100).toFixed(2)}</td>
                  <td className="p-4 flex gap-2">
                    <button className="p-2 hover:bg-white/10 rounded"><Edit size={16} /></button>
                    <button className="p-2 hover:bg-red-900/20 text-red-500 rounded"><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}