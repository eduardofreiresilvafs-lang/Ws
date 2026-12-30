'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { supabase } from '@/lib/supabase-browser';

const schema = z.object({
  full_name: z.string().min(2, 'Nome completo é obrigatório'),
  cpf: z.string().regex(/^\d{11}$/, 'CPF deve ter 11 dígitos'),
  phone: z.string().regex(/^(\+55\s?)?(\d{2})?(\d{9,10})$/, 'Telefone inválido'),
  password: z.string().min(8, 'Senha deve ter ao menos 8 caracteres'),
});

type FormData = z.infer<typeof schema>;

export default function Cadastro() {
  const { supabase, loading } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setError(null);
    setSuccess(false);
    try {
      const { error } = await supabase.auth.signUp({
        email: data.full_name.split(' ').join('.'), // simplificação
        password: data.password,
        options: {
          data: {
            full_name: data.full_name,
            cpf: data.cpf,
            phone: data.phone,
          },
        },
      });

      if (error) throw error;
      setSuccess(true);
    } catch (err) {
      setError('Erro ao cadastrar. Tente novamente.');
    }
  };

  if (loading) return <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">Carregando...</div>;

  return (
    <div className="min-h-screen bg-black text-white p-4">
      <div className="max-w-md mx-auto bg-[#121212] rounded-2xl p-8 shadow-xl">
        <h1 className="text-2xl font-black mb-6 text-center uppercase italic">Crie sua conta</h1>

        {error && <div className="mb-4 text-red-400">{error}</div>}
        {success && <div className="mb-4 text-green-400">Cadastro realizado com sucesso! Faça login.</div>}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">
              Nome completo
            </label>
            <input
              type="text"
              {...register('full_name')}
              className="w-full bg-black/40 p-3 rounded-xl border border-white/10 text-white focus:border-red-600 focus:outline-none transition-colors"
              placeholder="Ex: João Silva"
            />
            {errors.full_name && <p className="text-red-400 text-xs">{errors.full_name.message}</p>}
          </div>

          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">
              CPF (11 dígitos)
            </label>
            <input
              type="text"
              {...register('cpf')}
              className="w-full bg-black/40 p-3 rounded-xl border border-white/10 text-white focus:border-red-600 focus:outline-none transition-colors"
              placeholder="Ex: 12345678900"
            />
            {errors.cpf && <p className="text-red-400 text-xs">{errors.cpf.message}</p>}
          </div>

          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">
              Telefone
            </label>
            <input
              type="text"
              {...register('phone')}
              className="w-full bg-black/40 p-3 rounded-xl border border-white/10 text-white focus:border-red-600 focus:outline-none transition-colors"
              placeholder="Ex: (11) 99999-8888"
            />
            {errors.phone && <p className="text-red-400 text-xs">{errors.phone.message}</p>}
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
            className="w-full py-4 bg-green-600 hover:bg-green-700 text-white font-black rounded-2xl transition-all shadow-xl shadow-green-900/20"
            disabled={success}
          >
            Criar Conta
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm">
            Já tem conta? <Link href="/login" className="text-red-400 hover:text-red-500">Fazer login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}