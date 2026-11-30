import { NavLink } from 'react-router-dom';
import { Home, Search, Library, PlusCircle, LogOut, Music2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import logo from '../assets/logo.png';

export default function Sidebar({ playlists = [], onCreatePlaylist }) {
  const { logout } = useAuth();

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition-colors ${
      isActive ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white'
    }`;

  return (
    <aside className="hidden md:flex md:w-64 lg:w-72 flex-col bg-black p-3 gap-3 select-none">
      {/* Logo */}
      <div className="bg-zinc-900 rounded-xl p-4 flex items-center gap-3">
        <div className="w-30 h-9 rounded-full flex items-center justify-center text-black font-black">
         <img src={logo} alt="logo do aplicativo fiecfy" />
        </div>
      </div>

      {/* Navegação Principal */}
      <nav className="bg-zinc-900 rounded-xl p-2 flex flex-col gap-1">
        <NavLink to="/" className={linkClass}>
          <Home size={20} /> Início
        </NavLink>
        <NavLink to="/buscar" className={linkClass}>
          <Search size={20} /> Buscar
        </NavLink>
      </nav>

      {/* Sua Biblioteca */}
      <div className="bg-zinc-900 rounded-xl p-4 flex-1 flex flex-col overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-zinc-300 font-bold">
            <Library size={20} />
            <span>Sua Biblioteca</span>
          </div>
          <button
            onClick={onCreatePlaylist}
            title="Nova Playlist"
            className="text-zinc-400 hover:text-green-500 transition-colors cursor-pointer"
          >
            <PlusCircle size={22} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {playlists.length === 0 ? (
            <p className="text-xs text-zinc-500">Crie sua primeira playlist no botão +</p>
          ) : (
            playlists.map((pl) => (
              <NavLink
                key={pl.id}
                to={`/playlist/${pl.id}`}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-800 transition-colors"
              >
                <img
                  src={pl.img_url_playlist || 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUYNO-PEf4kugGw03LES_2Pu0y-0a8g3CLNA__xAWAPg&s=10'}
                  alt={pl.name}
                  className="w-10 h-10 rounded object-cover"
                />
                <div className="truncate">
                  <p className="text-sm font-semibold text-white truncate">{pl.name}</p>
                  <p className="text-xs text-zinc-400">{pl.songs?.length || 0} músicas</p>
                </div>
              </NavLink>
            ))
          )}
        </div>

        <button
          onClick={logout}
          className="mt-4 flex items-center gap-2 text-sm text-zinc-400 hover:text-red-400 transition-colors pt-3 border-t border-zinc-800 cursor-pointer"
        >
          <LogOut size={18} /> Sair da conta
        </button>
      </div>
    </aside>
  );
}