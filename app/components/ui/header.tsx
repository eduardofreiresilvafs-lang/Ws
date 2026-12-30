'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Menu,
  ShoppingCart,
  User,
  Wallet,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface HeaderProps {
  className?: string;
  onMenuClick?: () => void;
}

export function Header({ className, onMenuClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileUserMenu, setMobileUserMenu] = useState(false);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 bg-[#121212] border-b border-white/5 px-4 py-3 flex items-center justify-between shadow-lg',
        className
      )}
    >
      <div className="flex items-center gap-3">
        <button
          onClick={() => {
            setMobileMenuOpen(!mobileMenuOpen);
            onMenuClick?.();
          }}
          className="p-1 hover:bg-white/10 rounded-full transition-colors"
        >
          <Menu size={24} className="text-red-500" />
        </button>
        <h1 className="text-xl font-black tracking-tighter text-white uppercase italic cursor-pointer">
          WESLEY <span className="text-red-600">ALEMÃO</span>
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex flex-col items-end mr-2">
          <span className="text-[10px] text-gray-500 uppercase font-bold">
            Saldo
          </span>
          <span className="text-sm font-bold text-green-500">R$ 0,00</span>
        </div>
        <button
          className="relative p-2 bg-[#1a1a1a] rounded-xl hover:bg-[#252525] transition-all border border-white/5"
        >
          <Wallet size={20} className="text-yellow-500" />
        </button>
        <button className="p-2 bg-red-600 rounded-xl hover:bg-red-700 transition-all shadow-lg shadow-red-600/20">
          <User size={20} className="text-white" />
        </button>
      </div>
    </header>
  );
}

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const tabs = [
    { icon: ShoppingCart, label: 'Loja', id: 'loja' },
    { icon: ChevronRight, label: 'Campanhas', id: 'campanhas' },
    { icon: ChevronRight, label: 'Meus Títulos', id: 'titulos' },
    { icon: ChevronRight, label: 'Carteira', id: 'carteira' },
  ];

  return (
    <div
      className={cn(
        'fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm flex flex-col',
        open ? 'translate-x-0' : '-translate-x-full transition-transform duration-300'
      )}
      onClick={onClose}
    >
      <div className="flex items-center justify-between p-4 border-b border-white/5">
        <h1 className="text-xl font-black uppercase italic">
          MENU { '< '}
        </h1>
        <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-lg">
          <span className="text-[10px] font-bold uppercase">Fechar</span>
        </button>
      </div>
      <nav className="flex-1 py-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={onClose}
            className="w-full py-4 flex items-center gap-4 px-6 transition-colors hover:bg-red-500/10 border-b border-white/5"
          >
            <tab.icon size={22} className="text-gray-500" />
            <span className="text-[11px] font-bold uppercase text-gray-400">{tab.label}</span>
            <ChevronRight size={14} className="text-gray-600 shrink-0" />
          </button>
        ))}
      </nav>
    </div>
  );
}
