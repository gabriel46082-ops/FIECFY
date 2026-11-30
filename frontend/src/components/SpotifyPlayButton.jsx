import { Play, Pause } from 'lucide-react';
import styles from './SpotifyPlayButton.module.css';

export default function SpotifyPlayButton({ isPlaying, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={styles.playBtn}
      aria-label={isPlaying ? 'Pausar' : 'Tocar'}
    >
      {isPlaying ? <Pause size={22} fill="black" /> : <Play size={22} fill="black" className="ml-0.5" />}
    </button>
  );
}