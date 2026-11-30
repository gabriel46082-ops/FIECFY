export default function LoginForm() {
  // 1. O React assume a custódia dos dados através dos Estados
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  // 2. Intercepta o envio do formulário sem recarregar a SPA

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
      <form
        
        className="w-full max-w-md bg-zinc-900 p-8 rounded-2xl flex flex-col gap-6 border border-zinc-800"
      >
        <h1 className="text-2xl font-bold text-center">Entrar no Spotify</h1>

        {/* Input de E-mail Controlado */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-bold text-zinc-300">E-mail ou nome de usuário</label>
          <input
            type="email"
            value={email} // 1. Amarração do Valor
            onChange={(e) => setEmail(e.target.value)} // 2. Disparo do Setter via e.target.value
            placeholder="Nome de usuário ou e-mail"
            required
            className="bg-zinc-800 text-whith  transition-all placeholder-zinc-500"
          />
        </div>

        {/* Input de Senha Controlado */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-bold text-zinc-300">Senha</label>
          <input
            type="password"
            value={senha} // 1. Amarração do Valor
            onChange={(e) => setSenha(e.target.value)} // 2. Disparo do Setter via e.target.value
            placeholder="Senha"
            required
            className="bg-zinc-800 text-white px-4 py-3 rounded-md transition-all placeholder-zinc-500"
          />
        </div>

        {/* Botão de Envio */}
        <button
          type="submit"
          className="bg-green-500 text-black font-bold py-3 rounded-full hover:scale-105 hover:bg-green-400 transition-all cursor-pointer mt-2"
        >
          Entrar
        </button>
      </form>
    </div>
  );
}


