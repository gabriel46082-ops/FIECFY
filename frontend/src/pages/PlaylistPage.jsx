import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { usePlayer } from '../contexts/PlayerContext';
import { formatDateBR, formatDuration } from '../utils/formatters';
import Sidebar from '../components/Sidebar';
import Player from '../components/Player';
import SpotifyPlayButton from '../components/SpotifyPlayButton';
import { ArrowLeft, Trash2, Music, Clock, Home, Search } from 'lucide-react';
import { toast } from 'sonner';

export default function PlaylistPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentSong, isPlaying, playSong } = usePlayer();

  const [playlist, setPlaylist] = useState(null);
  const [allPlaylists, setAllPlaylists] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadPlaylist() {
    setLoading(true);
    try {
      const [plRes, listRes] = await Promise.all([
        api.get(`/playlists/${id}`),
        api.get('/playlists'),
      ]);
      setPlaylist(plRes.data);
      setAllPlaylists(listRes.data || []);
    } catch {
      toast.error('Playlist não encontrada.');
      navigate('/');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPlaylist();
  }, [id]);

  async function handleRemoveSong(songId) {
    try {
      const { data } = await api.delete(`/playlists/${id}/songs/${songId}`);
      setPlaylist(data);
      toast.success('Música removida da playlist.');
    } catch {
      toast.error('Erro ao remover música.');
    }
  }

  async function handleDeletePlaylist() {
    if (!window.confirm(`Deseja realmente excluir a playlist "${playlist.name}"?`)) return;
    try {
      await api.delete(`/playlists/${id}`);
      toast.success('Playlist excluída!');
      navigate('/');
    } catch {
      toast.error('Erro ao excluir playlist.');
    }
  }

  const songs = playlist?.songs || [];
  const isPlaylistPlaying = songs.some((s) => s.id === currentSong?.id) && isPlaying;

  return (
    <div className="h-screen bg-black text-white flex flex-col overflow-hidden">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar playlists={allPlaylists} onCreatePlaylist={() => navigate('/')} />

        <main className="flex-1 bg-linear-to-b from-emerald-950/60 via-zinc-900 to-zinc-950 md:m-3 md:rounded-xl overflow-y-auto p-4 md:p-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-white mb-6"
          >
            <ArrowLeft size={18} /> Voltar para o início
          </Link>

          {loading ? (
            <div className="animate-pulse space-y-4">
              <div className="h-44 w-44 bg-zinc-800 rounded-xl" />
              <div className="h-8 w-64 bg-zinc-800 rounded" />
              <div className="h-4 w-40 bg-zinc-800 rounded" />
            </div>
          ) : playlist && (
            <>
              {/* Cabeçalho da Playlist */}
              <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6 mb-8 text-center sm:text-left">
                <img
                  src={playlist.img_url_playlist || 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUYNO-PEf4kugGw03LES_2Pu0y-0a8g3CLNA__xAWAPg&s=10'}
                  alt={playlist.name}
                  className="w-40 h-40 md:w-52 md:h-52 rounded-xl object-cover shadow-2xl"
                />
                <div className="flex-1 space-y-2">
                  <span className="text-xs uppercase tracking-widest font-bold text-green-400">
                    Playlist
                  </span>
                  <h1 className="text-3xl md:text-5xl font-black tracking-tight">
                    {playlist.name}
                  </h1>
                  {playlist.description && (
                    <p className="text-zinc-400 text-sm">{playlist.description}</p>
                  )}
                  <p className="text-xs text-zinc-400">
                    Criada em {formatDateBR(playlist.created_at)} • {songs.length} música(s)
                  </p>
                </div>
              </div>

              {/* Barra de Ações */}
              <div className="flex items-center gap-4 mb-6">
                {songs.length > 0 && (
                  <SpotifyPlayButton
                    isPlaying={isPlaylistPlaying}
                    onClick={() => playSong(songs[0], songs)}
                  />
                )}
                <button
                  onClick={handleDeletePlaylist}
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-700 text-sm text-zinc-300 hover:border-red-500 hover:text-red-400 transition-colors cursor-pointer"
                >
                  <Trash2 size={16} /> Excluir Playlist
                </button>
              </div>

              {/* Lista de Faixas */}
              {songs.length === 0 ? (
                <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-8 text-center text-zinc-400">
                  <Music size={36} className="mx-auto mb-2 text-zinc-600" />
                  <p>Esta playlist ainda está vazia.</p>
                  <p className="text-xs mt-1">
                    Volte para a tela inicial e clique no ícone <strong>+</strong> de qualquer música para adicioná-la aqui.
                  </p>
                </div>
              ) : (
                <div className="bg-zinc-900/60 rounded-xl overflow-hidden border border-zinc-800/60">
                  <div className="hidden sm:grid grid-cols-12 px-4 py-3 text-xs font-semibold text-zinc-400 border-b border-zinc-800">
                    <span className="col-span-1">Número</span>
                    <span className="col-span-6">Título</span>
                    <span className="col-span-3">Álbum</span>
                    <span className="col-span-1 flex justify-end">
                      <Clock size={14} />
                    </span>
                    <span className="col-span-1 text-right">Ação</span>
                  </div>

                  {songs.map((song, index) => {
                    const active = currentSong?.id === song.id;
                    return (
                      <div
                        key={song.id}
                        className="grid grid-cols-12 items-center px-4 py-3 hover:bg-zinc-800/70 transition-colors gap-2"
                      >
                        <span
                          onClick={() => playSong(song, songs)}
                          className={`col-span-1 text-sm cursor-pointer ${
                            active ? 'text-green-500 font-bold' : 'text-zinc-400'
                          }`}
                        >
                          {index + 1}
                        </span>

                        <div
                          onClick={() => playSong(song, songs)}
                          className="col-span-8 sm:col-span-6 flex items-center gap-3 min-w-0 cursor-pointer"
                        >
                          <img
                            src={song.cover_image || 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUYNO-PEf4kugGw03LES_2Pu0y-0a8g3CLNA__xAWAPg&s=10'}
                            alt={song.title}
                            className="w-10 h-10 rounded object-cover shrink-0"
                          />
                          <div className="truncate">
                            <p className={`text-sm font-semibold truncate ${active ? 'text-green-500' : 'text-white'}`}>
                              {song.title}
                            </p>
                            <p className="text-xs text-zinc-400 truncate">
                              {song.album?.artist?.name || 'Artista'}
                            </p>
                          </div>
                        </div>

                        <span className="hidden sm:block sm:col-span-3 text-xs text-zinc-400 truncate">
                          {song.album?.title || '-'}
                        </span>

                        <span className="col-span-2 sm:col-span-1 text-xs text-zinc-400 text-right">
                          {formatDuration(song.duration)}
                        </span>

                        <div className="col-span-1 flex justify-end">
                          <button
                            onClick={() => handleRemoveSong(song.id)}
                            title="Remover da playlist"
                            className="text-zinc-500 hover:text-red-400 p-1 cursor-pointer"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* Navegação Inferior Mobile */}
      <nav className="flex md:hidden bg-zinc-950 border-t border-zinc-800 justify-around py-2 text-xs text-zinc-400">
        <Link to="/" className="flex flex-col items-center gap-1">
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