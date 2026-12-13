import { Loader2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { STATION_NAME } from '../data/radioContent';
import type { PlayerStatus } from '../hooks/useRadioPlayer';

interface StickyMiniPlayerProps {
  status: PlayerStatus;
  isMuted: boolean;
  showTitle: string;
  onTogglePlay: () => void;
  onToggleMute: () => void;
}

export function StickyMiniPlayer({
  status,
  isMuted,
  showTitle,
  onTogglePlay,
  onToggleMute,
}: StickyMiniPlayerProps) {
  if (status === 'idle') {
    return null;
  }

  return (
    <aside
      aria-label="Barre d'écoute rapide"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-800 bg-[#0B132B]/95 text-white backdrop-blur-md"
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={
              status === 'playing' || status === 'connecting'
                ? 'Mettre en pause'
                : 'Reprendre la lecture'
            }
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white transition-colors hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-blue-400"
          >
            {status === 'connecting' ? (
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            ) : status === 'playing' ? (
              <Pause className="h-5 w-5 fill-current" aria-hidden="true" />
            ) : (
              <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
            )}
          </button>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">{showTitle}</p>
            <p className="truncate text-xs text-slate-300">
              {STATION_NAME} ·{' '}
              {status === 'playing'
                ? 'En direct'
                : status === 'connecting'
                  ? 'Connexion...'
                  : status === 'error'
                    ? 'Flux interrompu'
                    : 'En pause'}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Réactiver le son' : 'Couper le son'}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
          >
            {isMuted ? (
              <VolumeX className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Volume2 className="h-5 w-5" aria-hidden="true" />
            )}
          </button>

          <a
            href="#ecouter"
            className="hidden h-10 items-center rounded-lg border border-white/15 px-3.5 text-xs font-medium text-slate-100 transition-colors hover:bg-white/10 sm:inline-flex whitespace-nowrap shrink-0"
          >
            Console studio
          </a>
        </div>
      </div>
    </aside>
  );
}
