import { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { usePlayer } from '../contexts/PlayerContext';
import { formatDuration } from '../utils/formatters';

export default function Player() {
  const {
    currentSong,
    isPlaying,
    currentTime,
    duration,
    volume,
    togglePlay,
    playNext,
    playPrev,
    seek,
    changeVolume,
  } = usePlayer();

  const [isSeeking, setIsSeeking] = useState(false);
  const [dragTime, setDragTime] = useState(0);

  const displayTime = isSeeking ? dragTime : currentTime;
  const maxDuration = duration || currentSong?.duration || 0;

  return (
    <footer className="h-20 md:h-24 bg-zinc-950 border-t border-zinc-800 px-3 md:px-6 flex items-center justify-between gap-4">
      {/* Info da Música */}
      <div className="flex items-center gap-3 w-1/3 min-w-0">
        {currentSong ? (
          <>
            <img
              src={currentSong.cover_image || 'https://picsum.photos/seed/music/100/100'}
              alt={currentSong.title}
              className="w-12 h-12 md:w-14 md:h-14 rounded-md object-cover shrink-0"
            />
            <div className="truncate">
              <p className="text-sm md:text-base font-bold text-white truncate">{currentSong.title}</p>
              <p className="text-xs text-zinc-400 truncate">
                {currentSong.album?.artist?.name || 'Artista FIECfy'}
              </p>
            </div>
          </>
        ) : (
          <p className="text-xs md:text-sm text-zinc-500">Selecione uma música para tocar</p>
        )}
      </div>

      {/* Controles Centrais */}
      <div className="flex flex-col items-center w-1/3 max-w-md gap-1.5">
        <div className="flex items-center gap-4 md:gap-6">
          <button onClick={playPrev} className="text-zinc-400 hover:text-white cursor-pointer">
            <SkipBack size={20} />
          </button>
          <button
            onClick={togglePlay}
            className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
          >
            {isPlaying ? <Pause size={20} fill="black" /> : <Play size={20} fill="black" className="ml-0.5" />}
          </button>
          <button onClick={playNext} className="text-zinc-400 hover:text-white cursor-pointer">
            <SkipForward size={20} />
          </button>
        </div>

        <div className="w-full flex items-center gap-2 text-[11px] text-zinc-400">
          <span>{formatDuration(displayTime)}</span>
          <input
            type="range"
            min={0}
            max={maxDuration}
            step={0.1}
            value={displayTime}
            disabled={!currentSong}
            onMouseDown={() => setIsSeeking(true)}
            onTouchStart={() => setIsSeeking(true)}
            onChange={(e) => setDragTime(Number(e.target.value))}
            onMouseUp={(e) => {
              seek(Number(e.target.value));
              setIsSeeking(false);
            }}
            onTouchEnd={(e) => {
              seek(Number(e.target.value));
              setIsSeeking(false);
            }}
            className="w-full accent-green-500 h-1 bg-zinc-700 rounded-lg cursor-pointer"
          />
          <span>{formatDuration(maxDuration)}</span>
        </div>
      </div>

      {/* Volume (Desktop) */}
      <div className="hidden md:flex items-center justify-end gap-2 w-1/3">
        <Volume2 size={18} className="text-zinc-400" />
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(e) => changeVolume(Number(e.target.value))}
          className="w-24 accent-green-500 h-1 bg-zinc-700 rounded-lg cursor-pointer"
        />
      </div>
    </footer>
  );
}