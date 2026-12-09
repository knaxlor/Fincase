import React, { useId } from 'react';
import type { LanguageMode } from '../types/simulator';

interface CoinDifficultyRatingProps {
  level: 1 | 2 | 3 | 4 | 5;
  language: LanguageMode;
  size?: 'sm' | 'md';
}

export const CoinDifficultyRating: React.FC<CoinDifficultyRatingProps> = ({
  level,
  language,
  size = 'sm',
}) => {
  const uid = useId().replace(/:/g, '');
  const gradId = `coin-gold-${uid}`;

  const ariaLabel =
    language === 'tr'
      ? `Zorluk: ${level} / 5`
      : language === 'az'
        ? `Çətinlik: ${level} / 5`
        : `Difficulty: ${level} of 5`;

  const coinSizeClass = size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5';

  return (
    <span
      role="img"
      aria-label={ariaLabel}
      title={ariaLabel}
      className="inline-flex items-center gap-0.5 rounded-md bg-white/[0.05] px-1.5 py-1 border border-white/[0.06]"
    >
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="48%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
        </defs>
      </svg>

      {([1, 2, 3, 4, 5] as const).map((idx) => {
        const filled = idx <= level;
        return (
          <svg
            key={idx}
            viewBox="0 0 16 16"
            className={`${coinSizeClass} shrink-0 transition-transform ${
              filled ? 'drop-shadow-[0_0_4px_rgba(245,158,11,0.35)]' : 'opacity-25'
            }`}
            aria-hidden="true"
          >
            {filled ? (
              <>
                <circle
                  cx="8"
                  cy="8"
                  r="6.8"
                  fill={`url(#${gradId})`}
                  stroke="#92400E"
                  strokeWidth="0.9"
                />
                <circle
                  cx="8"
                  cy="8"
                  r="4.7"
                  fill="none"
                  stroke="#FEF3C7"
                  strokeOpacity="0.65"
                  strokeWidth="0.85"
                />
                <path
                  d="M8 5.2 L9.8 8 L8 10.8 L6.2 8 Z"
                  fill="#FEF3C7"
                  fillOpacity="0.85"
                />
              </>
            ) : (
              <>
                <circle
                  cx="8"
                  cy="8"
                  r="6.6"
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="1.15"
                />
                <circle
                  cx="8"
                  cy="8"
                  r="4.2"
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="0.7"
                  strokeDasharray="1.8 1.4"
                />
              </>
            )}
          </svg>
        );
      })}
    </span>
  );
};
