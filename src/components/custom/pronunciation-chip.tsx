// @polsia:user-owned — Understated editorial pronunciation mark (no rounded capsule pill).
'use client';

import { Volume2, VolumeX } from 'lucide-react';
import * as React from 'react';
import { cotheraConfig, safePublicHref } from '@/lib/cothera-config';
import { useI18n } from '@/lib/i18n/context';

export function PronunciationChip() {
  const { t, lang } = useI18n();
  const [playing, setPlaying] = React.useState(false);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);
  const safeAudioUrl = safePublicHref(cotheraConfig.pronunciationAudioUrl);
  const hasAudio = Boolean(safeAudioUrl);

  React.useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  function toggleAudio() {
    if (!safeAudioUrl) return;
    if (playing && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setPlaying(false);
      return;
    }
    const audio = new Audio(safeAudioUrl);
    audioRef.current = audio;
    audio.addEventListener('ended', () => setPlaying(false));
    audio.addEventListener('error', () => setPlaying(false));
    setPlaying(true);
    void audio.play().catch(() => setPlaying(false));
  }

  return (
    <div
      className="ct-pronunciation-mark"
      title={t.brand.pronunciationTooltip}
      data-tooltip={t.brand.pronunciationTooltip}
    >
      <span className="ct-pronunciation-text" lang={lang}>
        {t.brand.pronunciationParts.before}
        <mark className="ct-pronunciation-stress">{t.brand.pronunciationParts.stressed}</mark>
        {t.brand.pronunciationParts.after}
      </span>
      {hasAudio ? (
        <button
          type="button"
          className="ct-pronunciation-audio"
          onClick={toggleAudio}
          aria-label={playing ? t.brand.pronunciationStopLabel : t.brand.pronunciationPlayLabel}
          aria-pressed={playing}
        >
          {playing ? (
            <VolumeX size={12} strokeWidth={2} aria-hidden="true" />
          ) : (
            <Volume2 size={12} strokeWidth={2} aria-hidden="true" />
          )}
        </button>
      ) : null}
    </div>
  );
}
