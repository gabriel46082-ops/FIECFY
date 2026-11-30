import { createContext, useContext, useState } from 'react';
import api from '../services/api';
import { toast } from 'sonner';

const AuthContext = createContext({});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('fiecfy_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('fiecfy_token'));

  async function login(email, password) {
    const { data } = await api.post('/login', { email, password });
    localStorage.setItem('fiecfy_token', data.token);
    localStorage.setItem('fiecfy_user', JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
    toast.success(`Bem-vindo de volta, ${data.user.name}!`);
  }

  async function register(name, email, password) {
    const { data } = await api.post('/register', { name, email, password });
    localStorage.setItem('fiecfy_token', data.token);
    localStorage.setItem('fiecfy_user', JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
    toast.success('Conta criada! E-mail de boas-vindas enviado.');
  }

  function logout() {
    api.post('/logout').catch(() => {});
    localStorage.removeItem('fiecfy_token');
    localStorage.removeItem('fiecfy_user');
    setToken(null);
    setUser(null);
    toast.info('Você saiu da sua conta.');
  }

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated: !!token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);