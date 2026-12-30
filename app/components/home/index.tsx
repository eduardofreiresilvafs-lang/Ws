import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { NAV_TABS, WINNERS, PAST_CAMPAIGNS } from '@/lib/constants';
import { cn } from '@/lib/utils';

export function NavTabs({ activeTab, setActiveTab }: { activeTab: string; setActiveTab: (id: string) => void }) {
  return (
    <nav className="flex bg-[#121212] border-b border-white/5 sticky top-[57px] z-40">
      {NAV_TABS.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex-1 py-3 flex flex-col items-center gap-1 transition-all border-b-2 border-transparent ${
            activeTab === tab.id
              ? 'text-red-500 border-b-red-500 bg-red-500/5'
              : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
          }`}
        >
          <span className="text-[10px] font-bold uppercase">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="px-4 py-8 text-center space-y-6 border-t border-white/10 mt-auto">
      <div className="flex flex-col items-center gap-4">
        <h1 className="text-2xl font-black tracking-tighter text-white uppercase italic opacity-50">
          WESLEY <span className="text-red-600">ALEMÃO</span>
        </h1>
        <div className="flex items-center gap-2 px-3 py-1 bg-[#121212] border border-white/5 rounded-full">
          <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">
            Plataforma 100% Segura
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 text-[10px] font-bold uppercase tracking-widest text-gray-500">
        <Link href="/termo-uso" className="hover:text-white transition-colors">
          Termos de Uso
        </Link>
        <Link href="/privacidade" className="hover:text-white transition-colors">
          Privacidade
        </Link>
        <Link href="/regulamento" className="hover:text-white transition-colors">
          Regulamento
        </Link>
        <Link href="/contato" className="hover:text-white transition-colors">
          Contato
        </Link>
      </div>

      <div className="pt-6 border-t border-white/5 space-y-3">
        <div className="text-[9px] text-gray-600 font-medium leading-relaxed max-w-sm mx-auto">
          PROIBIDO PARA MENORES DE 18 ANOS. JOGUE COM RESPONSABILIDADE. ESTA PLATAFORMA ATUA APENAS COMO
          INTERMEDIÁRIA DE CAMPANHAS PROMOCIONAIS.
        </div>
        <div className="text-[9px] text-gray-700 font-bold uppercase tracking-[0.2em]">
          © 2026 WESLEYALEMAO.COM - TODOS OS DIREITOS RESERVADOS
        </div>
      </div>
    </footer>
  );
}

export function FeaturedBanner({
  campaign,
  onPurchase,
}: {
  campaign: any;
  onPurchase: () => void;
}) {
  return (
    <section className="p-4">
      <div className="relative group overflow-hidden rounded-3xl bg-[#121212] border border-white/5 shadow-2xl">
        <div className="aspect-[16/9] w-full overflow-hidden">
          <img
            src={campaign.image}
            alt={campaign.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute top-4 left-4 flex gap-2">
            <span className="bg-green-600 text-white text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-wider animate-pulse">
              Disponível
            </span>
            <span className="bg-black/60 backdrop-blur-md text-white text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-wider border border-white/10">
              Prêmio Principal
            </span>
          </div>
        </div>
        <div className="p-5">
          <h2 className="text-xl font-black mb-1 leading-tight tracking-tight uppercase">
            {campaign.title}
          </h2>
          <div className="flex items-end gap-2 mb-4">
            <span className="text-3xl font-black text-red-600 tracking-tighter">R$ {campaign.price.toFixed(2)}</span>
            <span className="text-xs text-gray-500 mb-1 font-bold uppercase tracking-widest">Preço por número</span>
          </div>
          <div className="space-y-3">
            <div className="bg-black/40 p-3 rounded-2xl border border-white/5">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">
                <span>Progresso</span>
                <span className="text-white">
                  {Math.round((campaign.numbers_sold / campaign.numbers_total) * 100)}% Concluído
                </span>
              </div>
              <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-red-600 to-red-400"
                  style={{ width: `${(campaign.numbers_sold / campaign.numbers_total) * 100}%` }}
                />
              </div>
            </div>
            <button
              onClick={onPurchase}
              className="w-full py-4 bg-green-600 hover:bg-green-700 text-white font-black rounded-2xl transition-all shadow-xl shadow-green-900/20 flex items-center justify-center gap-2 text-lg transform active:scale-95"
            >
              GARANTIR MEUS NÚMEROS
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WinnersSection() {
  return (
    <section className="px-4 py-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-black uppercase italic tracking-tighter">
          <span className="text-red-600">Ganhadores</span> Reais
        </h3>
        <Link
          href="/ganhadores"
          className="text-[10px] font-bold uppercase text-gray-500 flex items-center gap-1 hover:text-white transition-colors"
        >
          Ver todos <ChevronRight size={12} />
        </Link>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
        {WINNERS.map((winner) => (
          <div
            key={winner.id}
            className="min-w-[280px] snap-center bg-[#121212] rounded-2xl border border-white/5 p-4 flex items-center gap-4 hover:border-red-600/30 transition-colors"
          >
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-red-600 to-red-900 flex items-center justify-center font-black text-2xl text-white shadow-lg">
              {winner.name.charAt(0)}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-1 mb-0.5">
                <span className="font-black text-sm uppercase tracking-tight truncate">{winner.name}</span>
              </div>
              <div className="text-[10px] text-gray-500 font-bold uppercase truncate">{winner.prize}</div>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-[9px] bg-white/5 text-gray-400 px-1.5 py-0.5 rounded font-mono">
                  #{winner.number}
                </span>
                <span className="text-[9px] text-gray-600 font-bold uppercase">{winner.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function PastCampaignsSection() {
  return (
    <section className="px-4 py-4">
      <h3 className="text-lg font-black uppercase italic tracking-tighter mb-4">
        Campanhas <span className="text-gray-500">Anteriores</span>
      </h3>
      <div className="space-y-3">
        {PAST_CAMPAIGNS.map((camp) => (
          <div
            key={camp.id}
            className="flex bg-[#121212] rounded-2xl border border-white/5 overflow-hidden hover:bg-[#161616] transition-colors group"
          >
            <div className="w-24 h-24 shrink-0 overflow-hidden">
              <img src={camp.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" alt="" />
            </div>
            <div className="p-3 flex flex-col justify-center flex-1">
              <span className="text-[9px] text-red-600 font-black uppercase tracking-widest mb-0.5">{camp.status}</span>
              <h4 className="font-black text-sm uppercase tracking-tight truncate">{camp.title}</h4>
              <div className="flex justify-between items-end mt-1">
                <span className="text-[10px] text-gray-500 font-bold uppercase">{camp.prize}</span>
                <span className="text-[9px] text-gray-600 font-bold uppercase">{camp.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function WhatsAppCard() {
  return (
    <section className="p-4">
      <a
        href={`https://wa.me/5511999999999`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full bg-[#25D366] hover:bg-[#128C7E] transition-all p-5 rounded-3xl flex items-center justify-between group shadow-xl shadow-green-900/10"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="M22 12c0-4.9-3.88-8.88-8.66-9.41c-3.99-.44-7.72.41-10.44 3.14c-2.31 2.31-2.84 5.76-1.88 9.06c.72 2.47 3.26 4.59 6.32 4.8c2.38.18 4.72-.69 6.64-2.8c1.38-1.47 2.12-3.42 1.84-5.59z"/><line x1="16" y1="2" x2="16" y2="22"/><line x1="8" y1="2" x2="8" y2="22"/><line x1="12" y1="2" x2="12" y2="22"/></svg>
          </div>
          <div className="text-left text-white">
            <div className="font-black uppercase tracking-tight text-lg">Suporte Oficial</div>
            <div className="text-xs font-bold opacity-80 uppercase">Fale com nossa equipe agora</div>
          </div>
        </div>
        <ChevronRight className="text-white opacity-40 group-hover:opacity-100 transition-opacity" />
      </a>
    </section>
  );
}
