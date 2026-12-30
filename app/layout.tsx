import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './styles/globals.css';
import { cn } from '@/lib/utils';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Wesley Alemão | Campanhas Premiáveis',
  description: 'Sistema oficial de campanhas premiáveis Wesley Alemão',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={cn('min-h-screen bg-black text-white font-sans antialiased', inter.className)}>
        {children}
      </body>
    </html>
  );
}
