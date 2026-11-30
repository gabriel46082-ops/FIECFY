import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner';
import logo from '../assets/logo.png';

export default function LoginPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('aluno@fiecfy.com');
  const [password, setPassword] = useState('123456');
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      if (isRegister) {
        await register(name, email, password);
      } else {
        await login(email, password);
      }
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erro ao autenticar. Verifique seus dados.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_D-ZYvAyuhsX9TXl3uyN-DBu-TemzUmvpQHf0xxgUgeYMtjuTJHg4qQc&s=10)] bg-repeat-round from-zinc-900 to-black text-white flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-black border border-zinc-800 p-8 rounded-2xl shadow-2xl flex flex-col gap-5"
      >
        <div className="flex flex-col items-center gap-2">
          <div className="w-40 h-12 rounded-full flex items-center justify-center text-black">
            <img src={logo} alt="logo do aplicativo fiecfy" />
          </div>
          <h1 className="text-2xl font-extrabold">
            {isRegister ? 'Criar conta no fiecfy' : 'Entrar no fiecfy'}
          </h1>
        </div>

        {isRegister && (
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-zinc-300">Nome completo</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Seu nome"
              className="bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-green-500"
            />
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-zinc-300">E-mail</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="aluno@fiecfy.com"
            className="bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-green-500"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-zinc-300">Senha</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="••••••"
            className="bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-green-500"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-green-500 hover:bg-green-400 disabled:opacity-50 text-black font-bold py-3.5 rounded-full transition-transform hover:scale-[1.02] cursor-pointer mt-2"
        >
          {loading ? 'Carregando...' : isRegister ? 'Cadastrar' : 'Entrar'}
        </button>

        <button
          type="button"
          onClick={() => setIsRegister(!isRegister)}
          className="text-sm text-zinc-400 hover:text-white text-center cursor-pointer"
        >
          {isRegister ? 'Já tem conta? Faça login' : 'Não tem conta? Inscreva-se grátis'}
        </button>
      </form>
    </div>
  );
}