import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { usePlayer } from '../contexts/PlayerContext';
import Sidebar from '../components/Sidebar';
import SongCard from '../components/SongCard';
import Player from '../components/Player';
import SkeletonCards from '../components/SkeletonCards';
import AddToPlaylistModal from '../components/AddToPlaylistModal';
import { Search, LogOut, Home } from 'lucide-react';
import { toast } from 'sonner';
import skeletonCompCard from "../components/SkeletonCompCard";
import SkeletonCompCard from '../components/SkeletonCompCard';

export default function HomePage() {
  const { user, logout } = useAuth();
  const { playSong } = usePlayer();
  const [songs, setSongs] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSongForPlaylist, setSelectedSongForPlaylist] = useState(null);

  async function fetchAll(searchTerm = '') {
    setLoading(true);
    setError(null);
    try {
      const [songsRes, albumsRes, playlistsRes] = await Promise.all([
        api.get('/songs', { params: searchTerm ? { search: searchTerm } : {} }),
        api.get('/albums'),
        api.get('/playlists'),
      ]);
      setSongs(songsRes.data.data || []);
      setAlbums(albumsRes.data.data || []);
      setPlaylists(playlistsRes.data || []);
    } catch {
      setError('Não foi possível conectar ao servidor Laravel.');
      toast.error('Falha ao carregar catálogo de músicas.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchAll();
  }, []);

  async function handleCreatePlaylist() {
    const name = window.prompt('Nome da nova playlist:');
    if (!name) return;
    try {
      const { data } = await api.post('/playlists', { name });
      setPlaylists((prev) => [...prev, data]);
      toast.success(`Playlist "${data.name}" criada!`);
    } catch {
      toast.error('Erro ao criar playlist.');
    }
  }

  async function handleConfirmAddSong(playlist, song) {
    try {
      await api.post(`/playlists/${playlist.id}/songs`, { song_id: song.id });
      toast.success(`"${song.title}" adicionada à playlist "${playlist.name}"!`);
      fetchAll(search);
    } catch {
      toast.error('Erro ao adicionar música à playlist.');
    }
  }

  async function handleCreateAndAdd(playlistName, song) {
    try {
      const { data: newPlaylist } = await api.post('/playlists', { name: playlistName });
      await api.post(`/playlists/${newPlaylist.id}/songs`, { song_id: song.id });
      toast.success(`Playlist "${newPlaylist.name}" criada com "${song.title}"!`);
      fetchAll(search);
    } catch {
      toast.error('Erro ao criar playlist.');
    }
  }

  function handleSearchSubmit(e) {
    e.preventDefault();
    fetchAll(search);
  }

  return (
    <div className="h-screen bg-black text-white flex flex-col overflow-hidden">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar playlists={playlists} onCreatePlaylist={handleCreatePlaylist} />

        <main className="flex-1 bg-linear-to-b from-zinc-900 to-zinc-950 md:m-3 md:rounded-xl overflow-y-auto p-4 md:p-6">
          {/* Header Responsivo */}
          <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <form onSubmit={handleSearchSubmit} className="relative w-full sm:max-w-md">
              <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="O que você quer ouvir?"
                className="w-full bg-zinc-800 text-white rounded-full pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </form>

            <div className="flex items-center justify-between sm:justify-end gap-3">
              <span className="text-sm font-semibold text-zinc-300">Olá, {user?.name}</span>
              <button
                onClick={logout}
                className="md:hidden bg-zinc-800 p-2 rounded-full text-zinc-300 hover:text-red-400"
                title="Sair"
              >
                <LogOut size={18} />
              </button>
            </div>
          </header>

          {/* Atalhos Rápidos de Álbuns */}
          {!loading && !error && albums.length > 0 && (
            <section className="mb-8">
              <h2 className="text-xl md:text-2xl font-bold mb-4">Álbuns em Destaque</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {albums.slice(0, 6).map((album) => (
                  <div
                    key={album.id}
                    onClick={() => album.songs?.[0] && playSong(album.songs[0], album.songs)}
                    className="flex items-center gap-3 bg-zinc-800/70 hover:bg-zinc-700/80 rounded-lg overflow-hidden cursor-pointer transition-colors"
                  >
                    <img
                      src={album.cover_image || 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUYNO-PEf4kugGw03LES_2Pu0y-0a8g3CLNA__xAWAPg&s=10'}
                      alt={album.title}
                      className="w-16 h-16 object-cover shrink-0"
                    />
                    <div className="pr-3 truncate">
                      <p className="font-bold text-sm truncate">{album.title}</p>
                      <p className="text-xs text-zinc-400 truncate">{album.artist?.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Lista de Músicas */}
          <section>
            <h2 className="text-xl md:text-2xl font-bold mb-4">Feito para Você</h2>

            {loading ? (
              <div>
              <SkeletonCompCard/>
              <SkeletonCards quantity={8} />
              </div>
            ) : error ? (
              <div className="bg-red-950/50 border border-red-700 rounded-xl p-6 text-center">
                <p className="font-bold text-red-300 text-lg">{error}</p>
                <button
                  onClick={() => fetchAll()}
                  className="mt-4 bg-green-500 text-black font-bold px-5 py-2 rounded-full"
                >
                  Tentar novamente
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {songs.map((song) => (
                  <SongCard
                    key={song.id}
                    song={song}
                    songsList={songs}
                    onAddToPlaylist={(s) => setSelectedSongForPlaylist(s)}
                  />
                ))}
              </div>
            )}
          </section>
        </main>
      </div>

      {/* Modal de Seleção de Playlist */}
      <AddToPlaylistModal
        song={selectedSongForPlaylist}
        playlists={playlists}
        onClose={() => setSelectedSongForPlaylist(null)}
        onSelectPlaylist={handleConfirmAddSong}
        onCreateAndAdd={handleCreateAndAdd}
      />

      {/* Navegação Inferior Mobile */}
      <nav className="flex md:hidden bg-zinc-950 border-t border-zinc-800 justify-around py-2 text-xs text-zinc-400">
        <Link to="/" className="flex flex-col items-center gap-1 text-white">
          <Home size={18} /> Início
        </Link>
        <Link to="/buscar" className="flex flex-col items-center gap-1">
          <Search size={18} /> Buscar
        </Link>
      </nav>

      <Player />
    </div>
  );
}