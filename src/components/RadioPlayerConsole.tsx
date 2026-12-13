import {
  AlertCircle,
  Check,
  Clock,
  ExternalLink,
  Loader2,
  Pause,
  Play,
  Radio,
  RefreshCw,
  Share2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useState } from 'react';
import {
  LOCATION_LABEL,
  STATION_NAME,
  STREAM_URL,
  type CurrentShowInfo,
} from '../data/radioContent';
import {
  formatDuration,
  type PlayerStatus,
  type SleepTimerMinutes,
} from '../hooks/useRadioPlayer';
import { StudioVisualizer } from './StudioVisualizer';

interface RadioPlayerConsoleProps {
  status: PlayerStatus;
  volume: number;
  isMuted: boolean;
  elapsedSeconds: number;
  sleepTimerMinutes: SleepTimerMinutes;
  sleepRemainingSeconds: number | null;
  errorDetail: string | null;
  currentShow: CurrentShowInfo;
  onTogglePlay: () => void;
  onReconnect: () => void;
  onVolumeChange: (val: number) => void;
  onToggleMute: () => void;
  onSelectSleepTimer: (mins: SleepTimerMinutes) => void;
}

const SLEEP_OPTIONS: { label: string; value: SleepTimerMinutes }[] = [
  { label: 'Désactivée', value: null },
  { label: '15 min', value: 15 },
  { label: '30 min', value: 30 },
  { label: '60 min', value: 60 },
];

export function RadioPlayerConsole({
  status,
  volume,
  isMuted,
  elapsedSeconds,
  sleepTimerMinutes,
  sleepRemainingSeconds,
  errorDetail,
  currentShow,
  onTogglePlay,
  onReconnect,
  onVolumeChange,
  onToggleMute,
  onSelectSleepTimer,
}: RadioPlayerConsoleProps) {
  const [copiedShare, setCopiedShare] = useState(false);
  const [showSleepMenu, setShowSleepMenu] = useState(false);

  const statusMeta = (() => {
    switch (status) {
      case 'playing':
        return {
          label: 'En direct · Diffusion active',
          icon: <Radio className="h-4 w-4 text-amber-400" aria-hidden="true" />,
          textColor: 'text-amber-300',
        };
      case 'connecting':
        return {
          label: 'Connexion au studio...',
          icon: <Loader2 className="h-4 w-4 animate-spin text-blue-300" aria-hidden="true" />,
          textColor: 'text-blue-200',
        };
      case 'paused':
        return {
          label: 'Écoute en pause',
          icon: <Pause className="h-4 w-4 text-slate-300" aria-hidden="true" />,
          textColor: 'text-slate-300',
        };
      case 'error':
        return {
          label: 'Flux momentanément indisponible',
          icon: <AlertCircle className="h-4 w-4 text-rose-400" aria-hidden="true" />,
          textColor: 'text-rose-300',
        };
      default:
        return {
          label: 'Prêt pour le direct',
          icon: <Radio className="h-4 w-4 text-blue-300" aria-hidden="true" />,
          textColor: 'text-slate-200',
        };
    }
  })();

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareData = {
      title: STATION_NAME,
      text: `Écoutez ${STATION_NAME} en direct depuis ${LOCATION_LABEL}.`,
      url: shareUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Fallback to clipboard copy if user dismissed native share
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedShare(true);
      window.setTimeout(() => setCopiedShare(false), 2400);
    } catch {
      // Clipboard blocked in restricted iframe context
    }
  };

  return (
    <section
      id="ecouter"
      aria-label="Lecteur audio en direct de Radio Sidi Maârouf"
      className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0B132B] p-6 text-slate-50 shadow-xl sm:p-8"
    >
      {/* Top Broadcast Meta Line (no pills, clean separators) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="flex items-center gap-2.5">
          {statusMeta.icon}
          <span className={`text-sm font-medium tracking-wide ${statusMeta.textColor}`}>
            {statusMeta.label}
          </span>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs tabular-nums text-slate-300">
          <span>Casablanca {currentShow.casablancaTime}</span>
          <span aria-hidden="true" className="text-slate-600">
            ·
          </span>
          <span>MP3 Stéréo</span>
        </div>
      </div>

      {/* Main Play & Show Info Row */}
      <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={
              status === 'playing' || status === 'connecting'
                ? 'Mettre en pause Radio Sidi Maârouf'
                : 'Écouter Radio Sidi Maârouf en direct'
            }
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition-transform duration-150 hover:scale-[1.03] hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 active:scale-95"
          >
            {status === 'connecting' ? (
              <Loader2 className="h-7 w-7 animate-spin" aria-hidden="true" />
            ) : status === 'playing' ? (
              <Pause className="h-7 w-7 fill-current" aria-hidden="true" />
            ) : (
              <Play className="ml-0.5 h-7 w-7 fill-current" aria-hidden="true" />
            )}
          </button>

          <div className="min-w-0">
            <p className="text-xs font-medium tracking-wide text-slate-300">
              {currentShow.slot}
            </p>
            <h2 className="mt-1 font-display text-xl font-semibold leading-snug text-white sm:text-2xl">
              {currentShow.title}
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              {STATION_NAME} · Fondée par Aziz Mustaphi
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-4 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
          <span className="text-xs text-slate-400">Durée d’écoute</span>
          <span className="font-mono text-lg font-medium tabular-nums text-white">
            {formatDuration(elapsedSeconds)}
          </span>
        </div>
      </div>

      {/* Studio Harmonic Spectrum Meter */}
      <div className="mt-6 rounded-xl border border-white/10 bg-slate-950/55 px-4 py-3">
        <StudioVisualizer status={status} volume={volume} isMuted={isMuted} />
      </div>

      {/* Error Recovery Feedback */}
      {status === 'error' && errorDetail && (
        <div
          role="alert"
          className="mt-4 flex flex-col gap-3 rounded-xl border border-rose-500/30 bg-rose-950/40 p-4 text-sm text-rose-100 sm:flex-row sm:items-center sm:justify-between"
        >
          <p>{errorDetail}</p>
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={onReconnect}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 transition-colors hover:bg-slate-200 whitespace-nowrap"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Réessayer
            </button>
            <a
              href={STREAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-rose-200 underline underline-offset-4 hover:text-white whitespace-nowrap"
            >
              Flux direct
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      {/* Bottom Studio Controls Bar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
        {/* Volume Control */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Réactiver le son' : 'Couper le son'}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-blue-400"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Volume2 className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
          <label htmlFor="studio-volume-range" className="sr-only">
            Volume de la radio
          </label>
          <input
            id="studio-volume-range"
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={isMuted ? 0 : volume}
            onChange={(e) => onVolumeChange(Number.parseFloat(e.target.value))}
            className="studio-slider w-28 sm:w-36"
          />
          <span className="w-10 font-mono text-xs tabular-nums text-slate-300">
            {Math.round((isMuted ? 0 : volume) * 100)}%
          </span>
        </div>

        {/* Utility Actions: Reconnect, Sleep Timer, Share */}
        <div className="relative flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onReconnect}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            Actualiser
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowSleepMenu((prev) => !prev)}
              aria-expanded={showSleepMenu}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0"
            >
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {sleepRemainingSeconds !== null
                ? `Arrêt ${formatDuration(sleepRemainingSeconds)}`
                : sleepTimerMinutes
                  ? `Minuterie ${sleepTimerMinutes}m`
                  : 'Minuterie'}
            </button>

            {showSleepMenu && (
              <div
                role="menu"
                aria-label="Minuterie de mise en veille"
                className="absolute right-0 bottom-12 z-20 w-44 rounded-xl border border-slate-700 bg-slate-900 p-1.5 shadow-2xl"
              >
                {SLEEP_OPTIONS.map((option) => (
                  <button
                    key={option.label}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      onSelectSleepTimer(option.value);
                      setShowSleepMenu(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                      sleepTimerMinutes === option.value
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-200 hover:bg-white/10'
                    }`}
                  >
                    <span>{option.label}</span>
                    {sleepTimerMinutes === option.value && (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0"
          >
            {copiedShare ? (
              <>
                <Check className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                Lien copié
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                Partager
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
