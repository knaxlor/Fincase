import React from 'react';
import {
  AlertTriangle,
  Award,
  ChevronRight,
  Clock,
  Play,
  RotateCcw,
} from 'lucide-react';
import type {
  DepressionCountryId,
  LanguageMode,
  SavedScenarioProgress,
  Scenario,
  SecondaryLanguage,
} from '../types/simulator';
import type { RoleThemeStyles } from '../utils/themes';
import { pickText } from '../utils/gameLogic';
import { SceneIllustration } from './SceneIllustrations';
import { BilingualBlock } from './BilingualBlock';
import { CoinDifficultyRating } from './CoinDifficultyRating';

export const CountryFlagSvg: React.FC<{
  countryId: DepressionCountryId;
  className?: string;
}> = ({ countryId, className = 'h-5 w-7 rounded-[3px] shrink-0' }) => {
  if (countryId === 'usa') {
    return (
      <svg viewBox="0 0 28 20" className={className} aria-hidden="true">
        <rect width="28" height="20" fill="#B22234" />
        <g fill="#FFFFFF">
          <rect y="2.8" width="28" height="2.2" />
          <rect y="7.2" width="28" height="2.2" />
          <rect y="11.6" width="28" height="2.2" />
          <rect y="16.0" width="28" height="2.2" />
        </g>
        <rect width="12.5" height="10.8" fill="#3C3B6E" />
        <g fill="#FFFFFF">
          <circle cx="3" cy="2.8" r="0.8" />
          <circle cx="6.2" cy="2.8" r="0.8" />
          <circle cx="9.4" cy="2.8" r="0.8" />
          <circle cx="4.6" cy="5.4" r="0.8" />
          <circle cx="7.8" cy="5.4" r="0.8" />
          <circle cx="3" cy="8" r="0.8" />
          <circle cx="6.2" cy="8" r="0.8" />
          <circle cx="9.4" cy="8" r="0.8" />
        </g>
      </svg>
    );
  }
  if (countryId === 'turkey') {
    return (
      <svg viewBox="0 0 28 20" className={className} aria-hidden="true">
        <rect width="28" height="20" fill="#E30A17" />
        <circle cx="11.4" cy="10" r="4.8" fill="#FFFFFF" />
        <circle cx="12.8" cy="10" r="3.8" fill="#E30A17" />
        <polygon
          points="18.2,10 19.6,10.5 18.7,11.6 18.8,10.2 17.5,9.5 18.9,9.3 19.4,8 19.7,9.4 21,9.7 19.7,10.3"
          fill="#FFFFFF"
        />
      </svg>
    );
  }
  if (countryId === 'germany') {
    return (
      <svg viewBox="0 0 28 20" className={className} aria-hidden="true">
        <rect width="28" height="6.67" y="0" fill="#18181B" />
        <rect width="28" height="6.67" y="6.67" fill="#B91C1C" />
        <rect width="28" height="6.66" y="13.34" fill="#D9A520" />
      </svg>
    );
  }
  // USSR Crimson Banner with Gold Star & Emblem
  return (
    <svg viewBox="0 0 28 20" className={className} aria-hidden="true">
      <rect width="28" height="20" fill="#9E1B1B" />
      <polygon
        points="8,4.2 8.9,6.8 11.6,6.8 9.4,8.4 10.2,11 8,9.4 5.8,11 6.6,8.4 4.4,6.8 7.1,6.8"
        fill="#EAB308"
      />
      <path
        d="M5.5 14.5 Q9.2 16 11.4 12.2"
        fill="none"
        stroke="#EAB308"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <line
        x1="5.2"
        y1="12.2"
        x2="10.2"
        y2="15.4"
        stroke="#EAB308"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
};

interface CountrySelectionHubProps {
  parentScenario: Scenario;
  progressMap: Record<string, SavedScenarioProgress>;
  language: LanguageMode;
  dualSecondary: SecondaryLanguage;
  learnedTerms: Set<string>;
  theme: RoleThemeStyles;
  onSelectCountry: (countryScenario: Scenario, resume?: boolean) => void;
  onTermClick: (termId: string) => void;
}

export const CountrySelectionHub: React.FC<CountrySelectionHubProps> = ({
  parentScenario,
  progressMap,
  language,
  dualSecondary,
  learnedTerms,
  theme,
  onSelectCountry,
  onTermClick,
}) => {
  const variants = parentScenario.countryVariants ?? [];

  return (
    <div className="space-y-4 sm:space-y-5 animate-slide-up">
      {/* Art Deco Broadsheet Masthead Banner */}
      <section
        className={`overflow-hidden rounded-2xl border ${theme.elevatedSurface} ${theme.cardFrameClass}`}
      >
        <SceneIllustration themeId="great-depression-1929" variant="card" />
        <div className={`h-0.5 w-full ${theme.topRule}`} />

        <div className="p-4 sm:p-6 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest ${theme.accentBadge}`}
            >
              1929 Q4 – 1932 Q3 · 4 NATIONS
            </span>
            <span className="text-[11px] font-medium tabular-nums text-slate-400">
              {language === 'tr'
                ? 'Ülkenizi Seçin'
                : language === 'az'
                  ? 'Ölkənizi Seçin'
                  : 'Select Your Nation'}
            </span>
          </div>

          <BilingualBlock
            text={parentScenario.title}
            language={language}
            dualSecondary={dualSecondary}
            learnedTerms={learnedTerms}
            onTermClick={onTermClick}
            termHighlightClass={theme.termHighlight}
            primaryClassName="text-xl sm:text-2xl font-bold tracking-tight text-white"
            secondaryClassName="text-slate-400"
          />
        </div>
      </section>

      {/* 4-Nation Selection Grid */}
      <div className="grid gap-3.5 sm:grid-cols-2">
        {variants.map((nation) => {
          const saved = progressMap[nation.id];
          const activeRun = saved?.activeRun;
          const activeQuarter =
            activeRun && nation.quarters[activeRun.quarterIndex]
              ? nation.quarters[activeRun.quarterIndex]
              : null;

          const startLabel = saved?.completedCount
            ? language === 'tr'
              ? 'Tekrar Oyna'
              : language === 'az'
                ? 'Yenidən Başla'
                : 'Replay'
            : language === 'tr'
              ? 'Görevi Başlat'
              : language === 'az'
                ? 'Başlat'
                : 'Launch';

          return (
            <article
              key={nation.id}
              className={`group flex flex-col justify-between overflow-hidden rounded-2xl border p-4 sm:p-5 space-y-3.5 transition-all duration-200 ${theme.cardSurface} ${theme.cardFrameClass} ${theme.cardHoverBorder}`}
            >
              <div className="space-y-3">
                {/* Flag + Difficulty + Score */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {nation.countryId && (
                      <CountryFlagSvg
                        countryId={nation.countryId}
                        className="h-6 w-9 rounded-[4px] border border-white/15 shadow-sm shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <div className="text-sm sm:text-[15px] font-bold text-white leading-snug">
                        {pickText(nation.title, language, dualSecondary).split(':')[0]}
                      </div>
                      <div className={`text-[11px] font-medium truncate ${theme.accentText}`}>
                        {pickText(nation.role, language, dualSecondary)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Meta Pills */}
                <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-semibold tabular-nums">
                  <CoinDifficultyRating
                    level={nation.difficultyLevel}
                    language={language}
                  />
                  <span className="inline-flex items-center gap-1 rounded-md bg-white/8 px-2 py-0.5 text-slate-300">
                    <Clock className="h-3 w-3 opacity-70" />
                    12Q · {nation.estimatedMinutes}m
                  </span>
                  {saved?.bestScore !== undefined && (
                    <span
                      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 ${theme.accentBadge}`}
                    >
                      <Award className="h-3 w-3" />
                      {saved.bestScore}
                    </span>
                  )}
                  {nation.probabilisticCollapseRule && (
                    <span className="inline-flex items-center gap-1 rounded-md border border-red-500/45 bg-red-500/15 px-2 py-0.5 text-red-300">
                      <AlertTriangle className="h-3 w-3 shrink-0" />
                      <span>25%/Q</span>
                    </span>
                  )}
                </div>

                {/* Historical Context */}
                <p className="text-xs leading-relaxed text-slate-300">
                  {pickText(nation.companyContext, language, dualSecondary)}
                </p>

                {/* 4 Nation-Specific Gauges Preview */}
                <div
                  className={`grid grid-cols-2 gap-1.5 rounded-xl border p-2.5 text-[10px] ${theme.recessedBox}`}
                >
                  {(['liquidity', 'profitability', 'marketTrust', 'risk'] as const).map(
                    (k) => {
                      const meta = nation.metricLabels[k];
                      const lbl =
                        language === 'tr'
                          ? meta.tr
                          : language === 'az'
                            ? (meta.az ?? meta.tr)
                            : meta.en;
                      return (
                        <div
                          key={k}
                          className="flex items-center justify-between gap-1 text-slate-400"
                        >
                          <span className="truncate">{lbl}</span>
                          <strong
                            className={`tabular-nums ${
                              k === 'risk' ? 'text-amber-300' : 'text-slate-200'
                            }`}
                          >
                            {nation.initialMetrics[k]}
                          </strong>
                        </div>
                      );
                    }
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-1">
                {activeQuarter ? (
                  <>
                    <button
                      type="button"
                      onClick={() => onSelectCountry(nation, true)}
                      className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all active:scale-[0.98] cursor-pointer ${theme.primaryBtn}`}
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>
                        {language === 'tr'
                          ? `Devam · ${activeQuarter.label}`
                          : language === 'az'
                            ? `Davam · ${activeQuarter.label}`
                            : `Resume · ${activeQuarter.label}`}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectCountry(nation, false)}
                      aria-label="Reset Nation Run"
                      className={`inline-flex min-h-[44px] items-center justify-center rounded-xl border px-3 py-2 text-xs font-medium transition-all active:scale-[0.98] cursor-pointer ${theme.secondaryBtn}`}
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => onSelectCountry(nation, false)}
                    className={`inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all active:scale-[0.98] cursor-pointer ${theme.primaryBtn}`}
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>{startLabel}</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
