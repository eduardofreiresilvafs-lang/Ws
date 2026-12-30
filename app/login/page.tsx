'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';

const schema = z.object({
  email: z.string().email('E-mail inválido'),
  password: z.string().min(1, 'Senha é obrigatória'),
});

type FormData = z.infer<typeof schema>;

export default function Login() {
  const { supabase, loading } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setError(null);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });
      if (error) throw error;
    } catch (err) {
      setError('E-mail ou senha inválidos.');
    }
  };

  if (loading) return <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">Carregando...</div>;

  return (
    <div className="min-h-screen bg-black text-white p-4">
      <div className="max-w-md mx-auto bg-[#121212] rounded-2xl p-8 shadow-xl">
        <h1 className="text-2xl font-black mb-6 text-center uppercase italic">Faça seu login</h1>

        {error && <div className="mb-4 text-red-400">{error}</div>}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">
              E-mail
            </label>
            <input
              type="email"
              {...register('email')}
              className="w-full bg-black/40 p-3 rounded-xl border border-white/10 text-white focus:border-red-600 focus:outline-none transition-colors"
              placeholder="Ex: joao@email.com"
            />
            {errors.email && <p className="text-red-400 text-xs">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">
              Senha
            </label>
            <input
              type="password"
              {...register('password')}
              className="w-full bg-black/40 p-3 rounded-xl border border-white/10 text-white focus:border-red-600 focus:outline-none transition-colors"
            />
            {errors.password && <p className="text-red-400 text-xs">{errors.password.message}</p>}
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-red-600 hover:bg-red-700 text-white font-black rounded-2xl transition-all shadow-xl shadow-red-900/20"
          >
            Entrar
          </button>
        </form>

        <div className="mt-6 text-center space-y-2">
          <p className="text-sm">
            Não tem conta? <Link href="/cadastro" className="text-red-400 hover:text-red-500">Criar conta</Link>
          </p>
          <p className="text-sm text-gray-400">
            <Link href="/recuperar-senha" className="text-red-400 hover:text-red-500">Esqueceu a senha?</Link>
          </p>
        </div>
      </div>
    </div>
  );
}