import { useEffect, useRef } from 'react';
import type { PlayerStatus } from '../hooks/useRadioPlayer';

interface StudioVisualizerProps {
  status: PlayerStatus;
  volume: number;
  isMuted: boolean;
}

const BAR_COUNT = 36;

export function StudioVisualizer({ status, volume, isMuted }: StudioVisualizerProps) {
  const barsRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const effectiveGain = isMuted ? 0.15 : Math.max(0.25, volume);

    if (status !== 'playing' || prefersReducedMotion) {
      barsRef.current.forEach((bar, i) => {
        if (!bar) return;
        const restingHeight =
          status === 'playing'
            ? 0.32 + Math.sin(i * 0.55) * 0.22
            : 0.14 + Math.sin(i * 0.45) * 0.06;
        bar.style.transform = `scaleY(${restingHeight.toFixed(3)})`;
      });
      return;
    }

    let frameId = 0;
    let startTime = performance.now();

    const animate = (now: number) => {
      const t = (now - startTime) * 0.004;
      for (let i = 0; i < BAR_COUNT; i++) {
        const bar = barsRef.current[i];
        if (!bar) continue;
        // Multi-harmonic studio broadcast envelope (stronger in low-mid speech/music bands)
        const envelope = Math.sin((i / (BAR_COUNT - 1)) * Math.PI) * 0.55 + 0.45;
        const waveA = Math.sin(t * 1.9 + i * 0.42);
        const waveB = Math.cos(t * 2.8 - i * 0.73);
        const waveC = Math.sin(t * 4.1 + i * 1.15) * 0.45;
        const raw = 0.22 + ((waveA + waveB + waveC + 2.45) / 4.9) * 0.78 * envelope;
        const scaled = Math.max(0.12, Math.min(1, raw * effectiveGain));
        bar.style.transform = `scaleY(${scaled.toFixed(3)})`;
      }
      frameId = window.requestAnimationFrame(animate);
    };

    frameId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frameId);
  }, [isMuted, status, volume]);

  return (
    <div
      className="flex h-11 w-full items-end gap-[3px] overflow-hidden"
      aria-hidden="true"
    >
      {Array.from({ length: BAR_COUNT }).map((_, index) => (
        <span
          key={index}
          ref={(el) => {
            barsRef.current[index] = el;
          }}
          className={`h-full flex-1 origin-bottom rounded-t-sm transition-opacity duration-200 ${
            status === 'playing'
              ? index % 7 === 0
                ? 'bg-amber-400/90'
                : 'bg-blue-400/85'
              : 'bg-slate-600/60'
          }`}
          style={{ transform: 'scaleY(0.16)' }}
        />
      ))}
    </div>
  );
}
