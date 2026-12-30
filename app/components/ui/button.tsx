import * as React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

export function Button({ className, variant = 'default', size = 'default', ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-xl font-black uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 disabled:pointer-events-none disabled:opacity-50',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}

const variants = {
  default: 'bg-red-600 text-white hover:bg-red-700 shadow-lg shadow-red-600/20',
  destructive: 'bg-red-600 text-white hover:bg-red-700',
  outline:
    'border border-white/10 bg-transparent hover:bg-white/5 hover:text-white',
  secondary:
    'bg-[#121212] text-white hover:bg-[#1a1a1a] border border-white/10',
  ghost: 'hover:bg-white/10 text-white',
  link: 'text-red-600 underline-offset-4 hover:underline',
};

const sizes = {
  default: 'h-12 px-4 py-2 text-[11px] tracking-widest',
  sm: 'h-9 rounded-md px-3 text-[10px]',
  lg: 'h-14 px-8 text-sm',
  icon: 'h-10 w-10',
};
