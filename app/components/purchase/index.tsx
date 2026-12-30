'use client';

import Link from 'next/link';
import { useState, useMemo } from 'react';
import { Check, Loader2, QrCode } from 'lucide-react';
import { cn } from '@/lib/utils';
import { CAMPAIGN_FEATURED, PRICE_PER_NUMBER } from '@/lib/constants';

const QUICK_OPTIONS = [10, 20, 50, 100, 200, 500];

export function PurchasePage() {
  const [selectedQty, setSelectedQty] = useState(100);
  const [customQty, setCustomQty] = useState('');
  const [step, setStep] = useState<'selection' | 'pix' | 'confirmation'>('selection');
  const [processing, setProcessing] = useState(false);

  const total = useMemo(() => {
    if (customQty) {
      return Number(customQty) * PRICE_PER_NUMBER;
    }
    return selectedQty * PRICE_PER_NUMBER;
  }, [selectedQty, customQty]);

  const activeQty = customQty ? Number(customQty) : selectedQty;

  const handlePix = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setStep('confirmation');
    }, 2000);
  };

  const pixPayload = `00020126360014BR.GOV.BCB.PIX0114+55119999999995204000053039865405${total.toFixed(2)}5802BR5925WESLEY ALEMAO6009SAO PAULO62070503***6304E2D1`;

  if (step === 'confirmation') {
    return (
      <div className="min-h-screen bg-black text-white font-sans flex items-center justify-center p-4">
        <div className="bg-[#121212] p-10 rounded-3xl border border-white/10 flex flex-col items-center gap-6 max-w-sm text-center">
          <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center">
            <Check size={32} className="text-green-500" />
          </div>
          <div>
            <h2 className="text-2xl font-black uppercase italic text-white">
              Pix Enviado!
            </h2>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-1">
              Realize o pagamento para liberar os números
            </p>
          </div>
          <Link
            href="/"
            className="w-full py-3 bg-red-600 text-white font-black rounded-2xl text-xs tracking-widest hover:bg-red-700 transition-colors"
          >
            VOLTAR AO INÍCIO
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <header className="sticky top-0 z-50 bg-[#121212] border-b border-white/5 px-4 py-3 flex items-center gap-4">
        <button
          onClick={() => (step === 'pix' ? setStep('selection') : undefined)}
          className="p-2 hover:bg-white/10 rounded-full"
        >
          <span className="text-[10px] font-bold uppercase">{step === 'pix' ? '◀' : '◀ Voltar'}</span>
        </button>
        <h1 className="text-lg font-black uppercase italic">
          {step === 'pix' ? 'Pagamento PIX' : 'Finalizar Compra'}
        </h1>
      </header>

      <main className="p-4 max-w-2xl mx-auto space-y-6">
        {step === 'selection' ? (
          <>
            <div className="bg-[#121212] rounded-3xl overflow-hidden border border-white/5">
              <img src={CAMPAIGN_FEATURED.image} className="w-full h-48 object-cover" alt="" />
              <div className="p-4">
                <h2 className="text-xl font-black uppercase">{CAMPAIGN_FEATURED.title}</h2>
                <p className="text-gray-500 text-xs font-bold uppercase">
                  Cotas automáticas • Sorteio pela Loteria Federal
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-black uppercase text-sm text-gray-400">Selecione a quantidade</h3>
              <div className="grid grid-cols-2 gap-3">
                {QUICK_OPTIONS.map((qty) => (
                  <button
                    key={qty}
                    onClick={() => {
                      setSelectedQty(qty);
                      setCustomQty('');
                    }}
                    className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center ${
                      selectedQty === qty && !customQty
                        ? 'border-red-600 bg-red-600/10'
                        : 'border-white/5 bg-[#121212]'
                    }`}
                  >
                    <span className="text-xl font-black">{qty}</span>
                    <span className="text-[10px] font-bold uppercase opacity-60">Números</span>
                    <span className="mt-1 text-xs font-black text-green-500">
                      R$ {(qty * PRICE_PER_NUMBER).toFixed(2)}
                    </span>
                  </button>
                ))}
              </div>

              <div className="bg-[#121212] p-4 rounded-2xl border border-white/5">
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">
                  Quantidade personalizada
                </label>
                <input
                  type="number"
                  min={1}
                  max={1000000}
                  value={customQty}
                  onChange={(e) => setCustomQty(e.target.value)}
                  placeholder="Digite a quantidade"
                  className="w-full bg-black/40 p-3 rounded-xl border border-white/10 text-white font-black focus:border-red-600 focus:outline-none transition-colors"
                />
              </div>

              <div className="bg-[#121212] p-4 rounded-2xl border border-white/5 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold uppercase text-gray-400">
                    {activeQty || 0} números × R$ {PRICE_PER_NUMBER.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold uppercase text-gray-400">Valor Total</span>
                  <span className="text-2xl font-black text-red-600">R$ {total.toFixed(2)}</span>
                </div>
                <button
                  onClick={handlePix}
                  disabled={total <= 0 || processing}
                  className={cn(
                    'w-full py-4 bg-green-600 hover:bg-green-700 text-white font-black rounded-2xl transition-all shadow-xl shadow-green-900/20 flex items-center justify-center gap-2 text-lg disabled:opacity-50',
                    !total && 'cursor-not-allowed'
                  )}
                >
                  {processing ? (
                    <Loader2 size={20} className="animate-spin" />
                  ) : (
                    'PAGAR COM PIX'
                  )}
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="space-y-6">
            <div className="bg-[#121212] p-8 rounded-3xl border border-white/5 flex flex-col items-center text-center space-y-6">
              <div className="space-y-2">
                <h3 className="text-xl font-black uppercase italic">Escaneie o QR Code</h3>
                <p className="text-gray-500 text-xs font-bold uppercase">
                  Aprovação imediata após o pagamento
                </p>
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-2xl shadow-white/5">
                <div className="w-48 h-48 bg-black/10 flex items-center justify-center rounded">
                  <QrCode size={120} className="text-black/40" />
                </div>
              </div>
              <div className="w-full space-y-3">
                <div className="text-sm font-black text-red-600 uppercase">
                  Valor: R$ {total.toFixed(2)}
                </div>
                <div className="bg-black/40 p-4 rounded-2xl border border-white/10 flex flex-col gap-2">
                  <span className="text-[10px] font-bold text-gray-500 uppercase">Pix Copia e Cola</span>
                  <div className="text-[10px] font-mono break-all text-white/70 select-all">
                    {pixPayload}
                  </div>
                </div>
                <button
                  onClick={() => navigator.clipboard.writeText(pixPayload)}
                  className="w-full py-3 bg-white text-black font-black rounded-xl text-sm uppercase tracking-tight hover:bg-gray-200 transition-all"
                >
                  COPIAR CÓDIGO PIX
                </button>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 text-gray-500 font-bold uppercase text-[10px]">
              <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
              Aguardando pagamento...
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
