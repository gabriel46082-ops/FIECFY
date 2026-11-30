import SpotifyPlayButton from './SpotifyPlayButton';
import { usePlayer } from '../contexts/PlayerContext';
import { Plus } from 'lucide-react';

export default function SongCard({ song, songsList, onAddToPlaylist }) {
  const { currentSong, isPlaying, playSong } = usePlayer();
  const active = currentSong?.id === song.id && isPlaying;

  return (
    <div className="group bg-zinc-900/80 hover:bg-zinc-800 p-4 rounded-xl transition-all flex flex-col gap-3 relative border border-zinc-800/60">
      <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-zinc-800">
        <img
          src={song.cover_image || 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-52DFdzMA94yFDj2gPoUMksEbOHY9lalQ0aMktVRZ3g&s=10'}
          alt={song.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute bottom-2 right-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 translate-y-0 md:translate-y-2 md:group-hover:translate-y-0 transition-all">
          <SpotifyPlayButton isPlaying={active} onClick={() => playSong(song, songsList)} />
        </div>
      </div>

      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-bold text-white text-sm md:text-base truncate">{song.title}</h3>
          <p className="text-xs text-zinc-400 truncate">
            {song.album?.artist?.name || 'Artista'} • {song.duration_formatted}
          </p>
        </div>
        {onAddToPlaylist && (
          <button
            onClick={() => onAddToPlaylist(song)}
            title="Adicionar à playlist"
            className="text-zinc-400 hover:text-green-500 p-1 cursor-pointer shrink-0"
          >
            <Plus size={18} />
          </button>
        )}
      </div>
    </div>
  );
}