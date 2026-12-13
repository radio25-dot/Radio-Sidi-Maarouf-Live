import { useCallback, useEffect, useRef, useState } from 'react';
import {
  FOUNDER_NAME,
  LOCATION_LABEL,
  STATION_NAME,
  STREAM_URL,
} from '../data/radioContent';

export type PlayerStatus = 'idle' | 'connecting' | 'playing' | 'paused' | 'error';

export type SleepTimerMinutes = null | 15 | 30 | 60;

const VOLUME_STORAGE_KEY = 'rsm_player_volume_v1';

function readStoredVolume(): number {
  try {
    const raw = window.localStorage.getItem(VOLUME_STORAGE_KEY);
    if (!raw) return 0.85;
    const parsed = Number.parseFloat(raw);
    if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 1) {
      return parsed;
    }
  } catch {
    // Ignore storage access errors in private browsing
  }
  return 0.85;
}

export function formatDuration(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (hrs > 0) {
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  }
  return `${pad(mins)}:${pad(secs)}`;
}

export function useRadioPlayer(currentShowTitle: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [status, setStatus] = useState<PlayerStatus>('idle');
  const [volume, setVolumeState] = useState<number>(() => readStoredVolume());
  const [isMuted, setIsMuted] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [sleepTimerMinutes, setSleepTimerMinutes] = useState<SleepTimerMinutes>(null);
  const [sleepRemainingSeconds, setSleepRemainingSeconds] = useState<number | null>(null);
  const [errorDetail, setErrorDetail] = useState<string | null>(null);

  // Initialize single cross-platform HTML5 Audio instance
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'none';
    audio.volume = readStoredVolume();
    // Important: Do NOT set crossOrigin="anonymous" unless CORS headers are guaranteed,
    // so the live MP3 stream plays cleanly across iOS Safari, Android, and desktop browsers.
    audio.setAttribute('playsinline', 'true');
    audioRef.current = audio;

    const handleLoadStart = () => {
      setStatus((prev) => (prev === 'paused' ? 'paused' : 'connecting'));
      setErrorDetail(null);
    };

    const handlePlaying = () => {
      setStatus('playing');
      setErrorDetail(null);
    };

    const handleWaiting = () => {
      setStatus('connecting');
    };

    const handlePause = () => {
      setStatus((prev) => (prev === 'error' ? 'error' : 'paused'));
    };

    const handleError = () => {
      setStatus('error');
      setErrorDetail(
        'Le flux audio est momentanément inaccessible ou bloqué par le réseau.'
      );
    };

    audio.addEventListener('loadstart', handleLoadStart);
    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('stalled', handleWaiting);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('loadstart', handleLoadStart);
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('stalled', handleWaiting);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('error', handleError);
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, []);

  const playStream = useCallback(async (forceFreshEdge = false) => {
    const audio = audioRef.current;
    if (!audio) return;

    setErrorDetail(null);
    setStatus('connecting');

    try {
      const targetUrl = forceFreshEdge
        ? `${STREAM_URL}?live=${Date.now()}`
        : STREAM_URL;

      if (!audio.src || forceFreshEdge || audio.src !== STREAM_URL) {
        audio.src = targetUrl;
        audio.load();
      }
      await audio.play();
    } catch (err) {
      const message =
        err instanceof Error && err.name === 'NotAllowedError'
          ? 'Appuyez de nouveau sur Lecture pour autoriser le son sur cet appareil.'
          : 'Impossible de joindre le flux en direct. Vérifiez votre connexion ou réessayez.';
      setStatus('error');
      setErrorDetail(message);
    }
  }, []);

  const pauseStream = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setStatus('paused');
  }, []);

  const togglePlay = useCallback(() => {
    if (status === 'playing' || status === 'connecting') {
      pauseStream();
    } else {
      // Always connect to fresh live edge when resuming from idle/paused/error
      void playStream(status !== 'idle');
    }
  }, [pauseStream, playStream, status]);

  const reconnectStream = useCallback(() => {
    setElapsedSeconds(0);
    void playStream(true);
  }, [playStream]);

  const setVolume = useCallback((nextVolume: number) => {
    const clamped = Math.max(0, Math.min(1, nextVolume));
    setVolumeState(clamped);
    if (audioRef.current) {
      audioRef.current.volume = clamped;
      audioRef.current.muted = clamped === 0;
    }
    setIsMuted(clamped === 0);
    try {
      window.localStorage.setItem(VOLUME_STORAGE_KEY, String(clamped));
    } catch {
      // Ignore storage error
    }
  }, []);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextMuted = !isMuted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && volume === 0) {
      setVolume(0.75);
    }
  }, [isMuted, setVolume, volume]);

  const selectSleepTimer = useCallback((minutes: SleepTimerMinutes) => {
    setSleepTimerMinutes(minutes);
    setSleepRemainingSeconds(minutes ? minutes * 60 : null);
  }, []);

  // Listening session timer
  useEffect(() => {
    if (status !== 'playing') return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [status]);

  // Sleep timer countdown
  useEffect(() => {
    if (sleepRemainingSeconds === null || status !== 'playing') return;
    if (sleepRemainingSeconds <= 0) {
      pauseStream();
      setSleepTimerMinutes(null);
      setSleepRemainingSeconds(null);
      return;
    }
    const timer = window.setInterval(() => {
      setSleepRemainingSeconds((prev) => {
        if (prev === null) return null;
        if (prev <= 1) {
          pauseStream();
          setSleepTimerMinutes(null);
          return null;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [pauseStream, sleepRemainingSeconds, status]);

  // Media Session API for lock-screen, Bluetooth, CarPlay, Android Auto & desktop media keys
  useEffect(() => {
    if (!('mediaSession' in navigator)) return;

    navigator.mediaSession.metadata = new MediaMetadata({
      title: currentShowTitle,
      artist: `${STATION_NAME} · ${FOUNDER_NAME}`,
      album: LOCATION_LABEL,
      artwork: [
        { src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
        { src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png' },
      ],
    });

    navigator.mediaSession.playbackState =
      status === 'playing' ? 'playing' : status === 'paused' ? 'paused' : 'none';

    navigator.mediaSession.setActionHandler('play', () => {
      void playStream(true);
    });
    navigator.mediaSession.setActionHandler('pause', () => {
      pauseStream();
    });
    navigator.mediaSession.setActionHandler('stop', () => {
      pauseStream();
    });

    return () => {
      navigator.mediaSession.setActionHandler('play', null);
      navigator.mediaSession.setActionHandler('pause', null);
      navigator.mediaSession.setActionHandler('stop', null);
    };
  }, [currentShowTitle, pauseStream, playStream, status]);

  return {
    status,
    volume,
    isMuted,
    elapsedSeconds,
    sleepTimerMinutes,
    sleepRemainingSeconds,
    errorDetail,
    togglePlay,
    reconnectStream,
    setVolume,
    toggleMute,
    selectSleepTimer,
  };
}
