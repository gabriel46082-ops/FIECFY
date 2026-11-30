import { useState } from 'react';
import { X, Plus, Music, Check } from 'lucide-react';

export default function AddToPlaylistModal({
  song,
  playlists,
  onClose,
  onSelectPlaylist,
  onCreateAndAdd,
}) {
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const [creating, setCreating] = useState(false);

  if (!song) return null;

  async function handleCreateSubmit(e) {
    e.preventDefault();
    if (!newPlaylistName.trim()) return;
    setCreating(true);
    try {
      await onCreateAndAdd(newPlaylistName.trim(), song);
      setNewPlaylistName('');
      onClose();
    } finally {
      setCreating(false);
    }
  }

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-2xl text-white flex flex-col gap-5"
      >
        {/* Cabeçalho do Modal */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={song.cover_image || 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUYNO-PEf4kugGw03LES_2Pu0y-0a8g3CLNA__xAWAPg&s=10'}
              alt={song.title}
              className="w-12 h-12 rounded-lg object-cover shrink-0"
            />
            <div className="truncate">
              <p className="text-xs text-green-400 font-bold uppercase tracking-wider">
                Adicionar à playlist
              </p>
              <h3 className="font-bold text-base truncate">{song.title}</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-white p-1 rounded-full cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Lista de Playlists Existentes */}
        <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
          {playlists.length === 0 ? (
            <p className="text-sm text-zinc-400 text-center py-4">
              Você ainda não tem playlists. Crie uma abaixo!
            </p>
          ) : (
            playlists.map((pl) => {
              const alreadyAdded = pl.songs?.some((s) => s.id === song.id);
              return (
                <button
                  key={pl.id}
                  type="button"
                  disabled={alreadyAdded}
                  onClick={() => {
                    onSelectPlaylist(pl, song);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl bg-zinc-800/70 hover:bg-zinc-800 disabled:opacity-60 transition-colors text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={pl.img_url_playlist || 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUYNO-PEf4kugGw03LES_2Pu0y-0a8g3CLNA__xAWAPg&s=10'}
                      alt={pl.name}
                      className="w-10 h-10 rounded-lg object-cover shrink-0"
                    />
                    <div className="truncate">
                      <p className="font-semibold text-sm truncate">{pl.name}</p>
                      <p className="text-xs text-zinc-400">
                        {pl.songs?.length || 0} música(s)
                      </p>
                    </div>
                  </div>

                  {alreadyAdded ? (
                    <span className="flex items-center gap-1 text-xs text-green-500 font-semibold shrink-0">
                      <Check size={16} /> Adicionada
                    </span>
                  ) : (
                    <Plus size={18} className="text-zinc-400 shrink-0" />
                  )}
                </button>
              );
            })
          )}
        </div>

        {/* Criar Nova Playlist e Já Adicionar */}
        <form onSubmit={handleCreateSubmit} className="pt-3 border-t border-zinc-800 flex gap-2">
          <div className="relative flex-1">
            <Music size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={newPlaylistName}
              onChange={(e) => setNewPlaylistName(e.target.value)}
              placeholder="Ou crie uma nova playlist..."
              className="w-full bg-zinc-800 border border-zinc-700 rounded-full pl-9 pr-3 py-2 text-sm text-white focus:outline-none focus:border-green-500"
            />
          </div>
          <button
            type="submit"
            disabled={creating || !newPlaylistName.trim()}
            className="bg-green-500 hover:bg-green-400 disabled:opacity-40 text-black font-bold text-sm px-4 py-2 rounded-full cursor-pointer shrink-0"
          >
            {creating ? '...' : 'Criar'}
          </button>
        </form>
      </div>
    </div>
  );
}