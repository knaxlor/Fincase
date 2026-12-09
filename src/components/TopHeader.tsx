import React from 'react';
import {
  BookOpen,
  ArrowLeft,
  Landmark,
  Briefcase,
  Moon,
  Sun,
  Palette,
  Volume2,
  VolumeX,
  Ship,
  Crown,
  Store,
  Newspaper,
} from 'lucide-react';
import type {
  AppearanceMode,
  LanguageMode,
  ScenarioThemeId,
  SecondaryLanguage,
} from '../types/simulator';
import type { RoleThemeStyles } from '../utils/themes';

interface TopHeaderProps {
  language: LanguageMode;
  dualSecondary: SecondaryLanguage;
  onLanguageChange: (mode: LanguageMode) => void;
  appearance: AppearanceMode;
  onAppearanceChange: (mode: AppearanceMode) => void;
  soundMuted: boolean;
  onToggleSound: () => void;
  learnedCount: number;
  onOpenGlossary: () => void;
  showBackButton?: boolean;
  onBackToHub?: () => void;
  theme: RoleThemeStyles;
  activeThemeId?: ScenarioThemeId | null;
}

const UkFlagIcon: React.FC = () => (
  <svg viewBox="0 0 24 16" className="h-4 w-5 rounded-[3px] shadow-xs shrink-0" aria-hidden="true">
    <rect width="24" height="16" fill="#012169" />
    <path d="M0,0 L24,16 M24,0 L0,16" stroke="#FFFFFF" strokeWidth="3.2" />
    <path d="M0,0 L24,16 M24,0 L0,16" stroke="#C8102E" strokeWidth="1.6" />
    <path d="M12,0 V16 M0,8 H24" stroke="#FFFFFF" strokeWidth="5" />
    <path d="M12,0 V16 M0,8 H24" stroke="#C8102E" strokeWidth="2.8" />
  </svg>
);

const TrFlagIcon: React.FC = () => (
  <svg viewBox="0 0 24 16" className="h-4 w-5 rounded-[3px] shadow-xs shrink-0" aria-hidden="true">
    <rect width="24" height="16" fill="#E30A17" />
    <circle cx="9.6" cy="8" r="4.1" fill="#FFFFFF" />
    <circle cx="10.8" cy="8" r="3.25" fill="#E30A17" />
    <polygon
      points="15.1,8 16.5,8.45 15.65,7.25 15.65,8.75 16.5,7.55"
      fill="#FFFFFF"
      transform="translate(-0.7,0)"
    />
  </svg>
);

const AzFlagIcon: React.FC = () => (
  <svg viewBox="0 0 24 16" className="h-4 w-5 rounded-[3px] shadow-xs shrink-0" aria-hidden="true">
    <rect width="24" height="5.33" y="0" fill="#0092BC" />
    <rect width="24" height="5.34" y="5.33" fill="#E4002B" />
    <rect width="24" height="5.33" y="10.67" fill="#00AF66" />
    <circle cx="11.3" cy="8" r="2.05" fill="#FFFFFF" />
    <circle cx="11.95" cy="8" r="1.62" fill="#E4002B" />
    <circle cx="13.7" cy="8" r="0.85" fill="#FFFFFF" />
  </svg>
);

const SplitUkTrFlagIcon: React.FC = () => (
  <svg
    viewBox="0 0 24 16"
    className="h-4 w-6 rounded-[3px] shadow-xs shrink-0 ring-1 ring-white/15"
    aria-hidden="true"
  >
    <defs>
      <clipPath id="dual-flag-uk-half">
        <polygon points="0,0 14.8,0 9.2,16 0,16" />
      </clipPath>
      <clipPath id="dual-flag-tr-half">
        <polygon points="14.8,0 24,0 24,16 9.2,16" />
      </clipPath>
    </defs>

    {/* Left Half: UK Union Jack */}
    <g clipPath="url(#dual-flag-uk-half)">
      <rect width="24" height="16" fill="#012169" />
      <path d="M-2,0 L16,16 M16,0 L-2,16" stroke="#FFFFFF" strokeWidth="3" />
      <path d="M-2,0 L16,16 M16,0 L-2,16" stroke="#C8102E" strokeWidth="1.45" />
      <path d="M7,0 V16 M0,8 H16" stroke="#FFFFFF" strokeWidth="4.4" />
      <path d="M7,0 V16 M0,8 H16" stroke="#C8102E" strokeWidth="2.4" />
    </g>

    {/* Right Half: Turkish Flag */}
    <g clipPath="url(#dual-flag-tr-half)">
      <rect width="24" height="16" fill="#E30A17" />
      <circle cx="16.4" cy="8.5" r="3.45" fill="#FFFFFF" />
      <circle cx="17.45" cy="8.5" r="2.75" fill="#E30A17" />
      <polygon
        points="20.7,8.5 21.85,8.88 21.15,7.88 21.15,9.12 21.85,8.12"
        fill="#FFFFFF"
        transform="translate(-0.55,0)"
      />
    </g>

    {/* Crisp Diagonal Split Seam */}
    <line
      x1="14.8"
      y1="0"
      x2="9.2"
      y2="16"
      stroke="#FFFFFF"
      strokeOpacity="0.9"
      strokeWidth="0.95"
    />
  </svg>
);

export const TopHeader: React.FC<TopHeaderProps> = ({
  language,
  dualSecondary,
  onLanguageChange,
  appearance,
  onAppearanceChange,
  soundMuted,
  onToggleSound,
  learnedCount,
  onOpenGlossary,
  showBackButton = false,
  onBackToHub,
  theme,
  activeThemeId,
}) => {
  const dualTitle =
    dualSecondary === 'az' ? 'Dual (EN + AZ)' : 'Dual (EN + TR)';

  return (
    <header
      className={`sticky top-0 z-30 border-b backdrop-blur-md transition-colors duration-300 pt-safe ${theme.headerBg} ${theme.headerBorder}`}
    >
      <div className="mx-auto flex max-w-[800px] items-center justify-between gap-1 sm:gap-2 px-2.5 sm:px-4 py-2">
        {/* Left: Minimal Brand / Back */}
        <div className="flex items-center gap-1 sm:gap-1.5 min-w-0 shrink-0">
          {showBackButton && onBackToHub && (
            <button
              type="button"
              onClick={onBackToHub}
              aria-label="Back to Scenarios"
              className={`inline-flex h-11 w-9 sm:w-11 shrink-0 items-center justify-center rounded-xl border transition-all active:scale-[0.96] cursor-pointer ${theme.secondaryBtn}`}
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onBackToHub}
            aria-label="FINCASE Home"
            className="flex items-center gap-2 min-h-[44px] pr-0.5 text-left active:scale-[0.98] transition-transform cursor-pointer"
          >
            <div
              className={`flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl border ${
                showBackButton ? 'hidden sm:flex' : 'flex'
              } ${theme.accentBadge}`}
            >
              {activeThemeId === 'central-bank-mpc' ? (
                <Landmark className="h-4 w-4" />
              ) : activeThemeId === 'dutch-golden-age' ? (
                <Ship className="h-4 w-4" />
              ) : activeThemeId === 'medieval-treasury' ? (
                <Crown className="h-4 w-4" />
              ) : activeThemeId === 'turkish-sme' ? (
                <Store className="h-4 w-4" />
              ) : activeThemeId === 'great-depression-1929' ? (
                <Newspaper className="h-4 w-4" />
              ) : (
                <Briefcase className="h-4 w-4" />
              )}
            </div>
            <span className="hidden sm:inline text-base font-bold tracking-wider text-white">
              FINCASE
            </span>
          </button>
        </div>

        {/* Right: Appearance Switcher + Sound Toggle + Flag Language Selector + Glossary */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          {/* 3-Mode Global Appearance Switcher (Dark / Light / Colorful) */}
          <div
            role="group"
            aria-label="Appearance Mode"
            className="inline-flex items-center rounded-xl border border-white/10 bg-black/35 p-0.5"
          >
            <button
              type="button"
              onClick={() => onAppearanceChange('dark')}
              aria-label="Dark Mode"
              title="Dark Mode"
              aria-pressed={appearance === 'dark'}
              className={`inline-flex h-11 w-[28px] sm:w-9 items-center justify-center rounded-lg transition-all active:scale-[0.94] cursor-pointer ${
                appearance === 'dark'
                  ? theme.activePill
                  : 'text-slate-400 opacity-75 hover:opacity-100'
              }`}
            >
              <Moon className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onAppearanceChange('light')}
              aria-label="Light Mode"
              title="Light Mode"
              aria-pressed={appearance === 'light'}
              className={`inline-flex h-11 w-[28px] sm:w-9 items-center justify-center rounded-lg transition-all active:scale-[0.94] cursor-pointer ${
                appearance === 'light'
                  ? theme.activePill
                  : 'text-slate-400 opacity-75 hover:opacity-100'
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onAppearanceChange('colorful')}
              aria-label="Colorful Mode"
              title="Colorful Mode"
              aria-pressed={appearance === 'colorful'}
              className={`inline-flex h-11 w-[28px] sm:w-9 items-center justify-center rounded-lg transition-all active:scale-[0.94] cursor-pointer ${
                appearance === 'colorful'
                  ? theme.activePill
                  : 'text-slate-400 opacity-75 hover:opacity-100'
              }`}
            >
              <Palette className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Language Flag Switcher */}
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-xl border border-white/10 bg-black/35 p-0.5"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-label="English"
              title="English"
              aria-pressed={language === 'en'}
              className={`inline-flex h-11 w-[30px] sm:w-9 items-center justify-center rounded-lg transition-all active:scale-[0.94] cursor-pointer ${
                language === 'en'
                  ? theme.activePill
                  : 'opacity-65 hover:opacity-100'
              }`}
            >
              <UkFlagIcon />
            </button>

            <button
              type="button"
              onClick={() => onLanguageChange('tr')}
              aria-label="Türkçe"
              title="Türkçe"
              aria-pressed={language === 'tr'}
              className={`inline-flex h-11 w-[30px] sm:w-9 items-center justify-center rounded-lg transition-all active:scale-[0.94] cursor-pointer ${
                language === 'tr'
                  ? theme.activePill
                  : 'opacity-65 hover:opacity-100'
              }`}
            >
              <TrFlagIcon />
            </button>

            <button
              type="button"
              onClick={() => onLanguageChange('az')}
              aria-label="Azərbaycan dili"
              title="Azərbaycan dili"
              aria-pressed={language === 'az'}
              className={`inline-flex h-11 w-[30px] sm:w-9 items-center justify-center rounded-lg transition-all active:scale-[0.94] cursor-pointer ${
                language === 'az'
                  ? theme.activePill
                  : 'opacity-65 hover:opacity-100'
              }`}
            >
              <AzFlagIcon />
            </button>

            <button
              type="button"
              onClick={() => onLanguageChange('dual')}
              aria-label={dualTitle}
              title={dualTitle}
              aria-pressed={language === 'dual'}
              className={`inline-flex h-11 w-[33px] sm:w-10 items-center justify-center rounded-lg transition-all active:scale-[0.94] cursor-pointer ${
                language === 'dual'
                  ? theme.activePill
                  : 'opacity-65 hover:opacity-100'
              }`}
            >
              <SplitUkTrFlagIcon />
            </button>
          </div>

          {/* Sound Effects Mute / Unmute */}
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundMuted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
            title={soundMuted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
            aria-pressed={!soundMuted}
            className={`inline-flex h-11 w-8 sm:w-10 items-center justify-center rounded-xl border transition-all active:scale-[0.96] cursor-pointer ${theme.secondaryBtn}`}
          >
            {soundMuted ? (
              <VolumeX className="h-3.5 w-3.5 sm:h-4 sm:w-4 opacity-60" />
            ) : (
              <Volume2 className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${theme.accentText}`} />
            )}
          </button>

          {/* Glossary Button */}
          <button
            type="button"
            onClick={onOpenGlossary}
            aria-label="Glossary"
            title="Glossary"
            className={`inline-flex h-11 items-center gap-1 sm:gap-1.5 rounded-xl border px-2 sm:px-3 text-xs font-semibold transition-all active:scale-[0.96] cursor-pointer ${theme.secondaryBtn}`}
          >
            <BookOpen className={`h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 ${theme.accentText}`} />
            <span className="tabular-nums text-[11px] font-semibold">
              {learnedCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
