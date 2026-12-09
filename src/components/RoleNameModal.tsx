import React, { useEffect, useRef, useState } from 'react';
import {
  Briefcase,
  ChevronRight,
  Crown,
  Landmark,
  Newspaper,
  Play,
  ScrollText,
  Ship,
  Store,
  User,
  X,
} from 'lucide-react';
import type {
  AppearanceMode,
  LanguageMode,
  Scenario,
  SecondaryLanguage,
} from '../types/simulator';
import { getRoleTheme } from '../utils/themes';
import { pickText } from '../utils/gameLogic';
import { getScenarioBriefing } from '../data/scenarioBriefings';
import {
  formatPlayerSalutation,
  usePlayerName,
} from '../context/PlayerNameContext';
import { CoinDifficultyRating } from './CoinDifficultyRating';
import { CountryFlagSvg } from './CountrySelectionHub';
import { SceneIllustration } from './SceneIllustrations';

interface RoleNameModalProps {
  scenario: Scenario | null;
  language: LanguageMode;
  dualSecondary: SecondaryLanguage;
  appearance: AppearanceMode;
  onCancel: () => void;
  onConfirm: (scenario: Scenario) => void;
}

const MODAL_HEADER_LABELS: Record<
  Scenario['themeId'],
  { en: string; tr: string; az: string }
> = {
  'dutch-golden-age': {
    en: 'AMSTERDAM EXCHANGE CHARTER',
    tr: 'AMSTERDAM BORSASI YETKİSİ',
    az: 'AMSTERDAM BİRJASI İCAZƏSİ',
  },
  'corporate-cfo': {
    en: 'EXECUTIVE APPOINTMENT',
    tr: 'YÖNETİCİ ATAMASI',
    az: 'RƏHBƏR TƏYİNATI',
  },
  'central-bank-mpc': {
    en: 'OFFICIAL MPC MANDATE',
    tr: 'RESMİ PPK KARARNAMESİ',
    az: 'RƏSMİ PPK MANDATI',
  },
  'medieval-treasury': {
    en: 'ROYAL TREASURY SEAL',
    tr: 'KRALİYET HAZİNE MÜHRÜ',
    az: 'KRAL XƏZİNƏ MÖHRÜ',
  },
  'turkish-sme': {
    en: 'MERCHANT LEDGER ENTRY',
    tr: 'İŞLETME DEFTERİ KAYDI',
    az: 'SAHİBKAR QEYDİYYATI',
  },
  'great-depression-1929': {
    en: '1929 EMERGENCY COMMISSION',
    tr: '1929 OLAĞANÜSTÜ GÖREV',
    az: '1929 FÖVQƏLADƏ MANDAT',
  },
};

const ROLE_PLACEHOLDERS: Record<
  Scenario['themeId'],
  { en: string; tr: string; az: string }
> = {
  'dutch-golden-age': {
    en: 'e.g. Barış, Pieter, Willem...',
    tr: 'ör. Barış, Deniz, Kerem...',
    az: 'məs. Barış, Elçin, Kamran...',
  },
  'corporate-cfo': {
    en: 'e.g. Barış, Alex, Selin...',
    tr: 'ör. Barış, Deniz, Kerem...',
    az: 'məs. Barış, Aysel, Rəşad...',
  },
  'central-bank-mpc': {
    en: 'e.g. Dr. Barış, Elena...',
    tr: 'ör. Barış, Leyla, Hakan...',
    az: 'məs. Barış, Leyla, Kamran...',
  },
  'medieval-treasury': {
    en: 'e.g. Barış, Alden, Elena...',
    tr: 'ör. Barış, Alparslan, Defne...',
    az: 'məs. Barış, Tural, Günel...',
  },
  'turkish-sme': {
    en: 'e.g. Barış, Ahmet, Zeynep...',
    tr: 'ör. Barış, Mehmet, Ayşe...',
    az: 'məs. Barış, Elçin, Nigar...',
  },
  'great-depression-1929': {
    en: 'e.g. Barış, Kemal, Clara...',
    tr: 'ör. Barış, Kemal, İsmet...',
    az: 'məs. Barış, Kamal, Murad...',
  },
};

export const RoleNameModal: React.FC<RoleNameModalProps> = ({
  scenario,
  language,
  dualSecondary,
  appearance,
  onCancel,
  onConfirm,
}) => {
  const { playerName, setPlayerName } = usePlayerName();
  const [draftName, setDraftName] = useState(playerName);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!scenario) return;
    setDraftName(playerName);
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 80);
    return () => window.clearTimeout(timer);
  }, [scenario, playerName]);

  useEffect(() => {
    if (!scenario) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [scenario, onCancel]);

  if (!scenario) return null;

  const theme = getRoleTheme(scenario.themeId, appearance);
  const briefing = getScenarioBriefing(scenario);

  const isDutch = scenario.themeId === 'dutch-golden-age';
  const isMpc = scenario.themeId === 'central-bank-mpc';
  const isMedieval = scenario.themeId === 'medieval-treasury';
  const isSme = scenario.themeId === 'turkish-sme';
  const isDepression = scenario.themeId === 'great-depression-1929';

  const headerTag = pickText(
    MODAL_HEADER_LABELS[scenario.themeId],
    language,
    dualSecondary
  );
  const placeholder = pickText(
    ROLE_PLACEHOLDERS[scenario.themeId],
    language,
    dualSecondary
  );

  const primaryLang: 'en' | 'tr' | 'az' =
    language === 'tr' ? 'tr' : language === 'az' ? 'az' : 'en';

  const primarySalutation = formatPlayerSalutation(
    primaryLang,
    draftName,
    scenario.playerTitlePrefix
  );
  const secondarySalutation =
    language === 'dual'
      ? formatPlayerSalutation(
          dualSecondary,
          draftName,
          scenario.playerTitlePrefix
        )
      : null;

  const startingSituationTitle =
    language === 'tr'
      ? 'Başlangıç Durumu'
      : language === 'az'
        ? 'Başlanğıc Vəziyyət'
        : 'Starting Situation';

  const previewLabel =
    language === 'tr'
      ? 'Göreve Başlayacak Unvan'
      : language === 'az'
        ? 'Vəzifəyə Başlama Titulu'
        : 'You will enter as';

  const inputLabel =
    language === 'tr'
      ? 'Adınız (İsteğe Bağlı)'
      : language === 'az'
        ? 'Adınız (İstəyə Bağlı)'
        : 'Your Name (Optional)';

  const confirmLabel =
    language === 'tr'
      ? 'Görevi Başlat'
      : language === 'az'
        ? 'Vəzifəyə Başla'
        : 'Confirm & Begin';

  const cancelLabel =
    language === 'tr' ? 'Vazgeç' : language === 'az' ? 'Ləğv et' : 'Cancel';

  const firstQuarterLabel = scenario.quarters[0]?.label ?? 'Y1 • Q1';
  const yearsCount = Math.max(1, Math.round(scenario.quarters.length / 4));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPlayerName(draftName.trim());
    onConfirm(scenario);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2.5 sm:p-4 bg-black/75 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="role-name-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div
        className={`relative w-full max-w-[540px] max-h-[92vh] overflow-y-auto rounded-2xl border shadow-2xl animate-slide-up ${theme.elevatedSurface} ${theme.cardFrameClass}`}
      >
        {/* Thematic Ambient Cover Banner */}
        <SceneIllustration themeId={scenario.themeId} variant="ambient" />
        <div className={`h-1 w-full ${theme.topRule}`} />

        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4">
          {/* Header Row */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              {isDepression && scenario.countryId ? (
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-black/35">
                  <CountryFlagSvg
                    countryId={scenario.countryId}
                    className="h-5 w-7 rounded-[3px]"
                  />
                </div>
              ) : (
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                    isMedieval
                      ? 'border-red-700/60 bg-red-950/60 text-amber-300'
                      : theme.accentBadge
                  }`}
                >
                  {isDutch ? (
                    <Ship className="h-5 w-5" />
                  ) : isMpc ? (
                    <Landmark className="h-5 w-5" />
                  ) : isMedieval ? (
                    <Crown className="h-5 w-5" />
                  ) : isSme ? (
                    <Store className="h-5 w-5" />
                  ) : isDepression ? (
                    <Newspaper className="h-5 w-5" />
                  ) : (
                    <Briefcase className="h-5 w-5" />
                  )}
                </div>
              )}

              <div className="min-w-0">
                <div
                  className={`text-[10px] font-bold uppercase tracking-[0.14em] ${theme.accentText}`}
                >
                  {headerTag}
                </div>
                <h2
                  id="role-name-modal-title"
                  className="text-base sm:text-lg font-bold text-white leading-snug"
                >
                  {pickText(scenario.title, language, dualSecondary)}
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={onCancel}
              aria-label={cancelLabel}
              className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-all active:scale-[0.94] cursor-pointer ${theme.secondaryBtn}`}
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Role + Difficulty Coins + Horizon Strip */}
          <div
            className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs ${theme.recessedBox}`}
          >
            <span className="font-medium text-slate-300 truncate">
              {pickText(scenario.role, language, dualSecondary)}
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              <CoinDifficultyRating
                level={scenario.difficultyLevel}
                language={language}
              />
              <span className="rounded-md bg-white/5 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-slate-400">
                {firstQuarterLabel} · {yearsCount}Y / {scenario.quarters.length}Q
              </span>
            </div>
          </div>

          {/* Atmospheric Mission Briefing Story */}
          <div className={`rounded-xl border p-3.5 space-y-2.5 ${theme.recessedBox}`}>
            <p className="text-xs sm:text-[13px] leading-relaxed text-slate-200">
              {pickText(briefing.story, language, dualSecondary)}
            </p>
            {language === 'dual' && (
              <p className="text-[11px] leading-relaxed text-slate-400 border-t border-white/10 pt-2">
                {dualSecondary === 'az'
                  ? (briefing.story.az ?? briefing.story.tr)
                  : briefing.story.tr}
              </p>
            )}

            {/* Starting Situation Bullets */}
            <div className="pt-1 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                <ScrollText className={`h-3.5 w-3.5 ${theme.accentText}`} />
                <span>{startingSituationTitle}</span>
              </div>
              <ul className="space-y-1.5">
                {briefing.startingSituation.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-[11.5px] sm:text-xs leading-snug text-slate-300"
                  >
                    <span
                      className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${theme.accentDot}`}
                    />
                    <span>{pickText(item, language, dualSecondary)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Character Name Input */}
          <div className="space-y-1.5">
            <label
              htmlFor="role-player-name-input"
              className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400"
            >
              {inputLabel}
            </label>
            <div
              className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-1 transition-colors focus-within:border-white/35 ${theme.recessedBox}`}
            >
              <User className={`h-4 w-4 shrink-0 ${theme.accentText}`} />
              <input
                ref={inputRef}
                id="role-player-name-input"
                type="text"
                maxLength={28}
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                placeholder={placeholder}
                className="min-h-[42px] w-full bg-transparent text-sm font-medium text-white placeholder:text-slate-500 focus:outline-none"
              />
              {draftName.length > 0 && (
                <button
                  type="button"
                  onClick={() => setDraftName('')}
                  aria-label="Clear name"
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:text-slate-200 transition-colors cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Live Dynamic Full Title Preview */}
          <div
            className={`rounded-xl border px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 ${theme.accentBadge}`}
          >
            <div className="text-[10px] font-semibold uppercase tracking-wider opacity-85">
              {previewLabel}
            </div>
            <div className="text-right">
              <div className="text-sm sm:text-base font-bold text-white tracking-tight">
                {primarySalutation}
              </div>
              {secondarySalutation &&
                secondarySalutation !== primarySalutation && (
                  <div className="text-[11px] font-medium opacity-80">
                    {secondarySalutation}
                  </div>
                )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={onCancel}
              className={`inline-flex min-h-[44px] items-center justify-center rounded-xl border px-4 py-2.5 text-sm font-medium transition-all active:scale-[0.98] cursor-pointer ${theme.secondaryBtn}`}
            >
              {cancelLabel}
            </button>
            <button
              type="submit"
              className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all active:scale-[0.98] cursor-pointer ${theme.primaryBtn}`}
            >
              <Play className="h-4 w-4 fill-current" />
              <span>{confirmLabel}</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
