import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { garageConfig } from '../../data/cars';

/**
 * Automatic Background Music Player
 * 1. Attempts instant autoplay as soon as the website loads.
 * 2. If the browser's autoplay policy temporarily blocks unmuted audio on initial load,
 *    it automatically starts playing on the very first user interaction (scroll, mouse move, touch, key press, or click)
 *    without requiring the visitor to click the music button.
 */
export default function MusicPlayer() {
  const { music } = garageConfig;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const userManuallyPausedRef = useRef(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.55;
    audio.loop = true;

    const tryAutoPlay = () => {
      if (userManuallyPausedRef.current || !audioRef.current) return;

      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          removeUnlockListeners();
        })
        .catch(() => {
          // Browser blocked initial unmuted autoplay; will unlock automatically on first gesture
        });
    };

    const unlockEvents: (keyof WindowEventMap)[] = [
      'pointerdown',
      'mousedown',
      'touchstart',
      'wheel',
      'scroll',
      'keydown',
      'mousemove',
    ];

    const removeUnlockListeners = () => {
      unlockEvents.forEach((evt) => {
        window.removeEventListener(evt, tryAutoPlay);
      });
    };

    // 1. Try playing immediately upon page load
    tryAutoPlay();

    // 2. Attach listeners so any slightest activity (scroll/move/touch) triggers playback immediately
    unlockEvents.forEach((evt) => {
      window.addEventListener(evt, tryAutoPlay, { passive: true });
    });

    return () => {
      removeUnlockListeners();
    };
  }, [music.src]);

  const toggleMuteOrPause = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      userManuallyPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
    } else {
      userManuallyPausedRef.current = false;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  return (
    <>
      {/* Native HTML5 Audio Element with autoplay & preload */}
      <audio ref={audioRef} src={music.src} autoPlay loop preload="auto" />

      {/* Minimal Floating Audio Status Pill (Bottom-Right) */}
      <button
        type="button"
        onClick={toggleMuteOrPause}
        aria-label={isPlaying ? 'Matikan musik latar' : 'Nyalakan musik latar'}
        className="fixed bottom-5 right-5 z-[85] flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-[#120708]/85 hover:bg-[#8A0303]/90 backdrop-blur-xl border border-[#8A0303]/60 shadow-[0_10px_30px_rgba(0,0,0,0.85)] text-[#F5F0F0] transition-all select-none"
      >
        {/* Animated Equalizer Bars */}
        <div className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
          {[0, 1, 2, 3].map((bar) => (
            <span
              key={bar}
              className={`w-0.5 rounded-full bg-[#E11D2E] transition-all duration-200 ${
                isPlaying ? 'animate-pulse' : 'h-1 opacity-40'
              }`}
              style={{
                height: isPlaying ? `${6 + ((bar * 5) % 10)}px` : '4px',
                animationDelay: `${bar * 120}ms`,
              }}
            />
          ))}
        </div>

        <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-[#F5F0F0]">
          {isPlaying ? 'AUDIO ON' : 'AUDIO OFF'}
        </span>

        {isPlaying ? (
          <Volume2 className="w-3.5 h-3.5 text-[#E11D2E]" />
        ) : (
          <VolumeX className="w-3.5 h-3.5 text-[#B8A9A9]" />
        )}
      </button>
    </>
  );
}
