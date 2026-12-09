import React from 'react';
import {
  Play,
  RotateCcw,
  Clock,
  Briefcase,
  Landmark,
  Crown,
  Store,
  Newspaper,
  Ship,
  Award,
  ChevronRight,
} from 'lucide-react';
import type {
  AppearanceMode,
  LanguageMode,
  SavedScenarioProgress,
  Scenario,
  SecondaryLanguage,
} from '../types/simulator';
import { formatMacroValue, pickText } from '../utils/gameLogic';
import { getRoleTheme } from '../utils/themes';
import { BilingualBlock } from './BilingualBlock';
import { SceneIllustration } from './SceneIllustrations';
import { CountryFlagSvg } from './CountrySelectionHub';
import { CoinDifficultyRating } from './CoinDifficultyRating';

interface ScenarioHubProps {
  scenarios: Scenario[];
  progressMap: Record<string, SavedScenarioProgress>;
  language: LanguageMode;
  dualSecondary: SecondaryLanguage;
  appearance: AppearanceMode;
  learnedTerms: Set<string>;
  onStartScenario: (scenario: Scenario, resume?: boolean) => void;
  onTermClick: (termId: string) => void;
}

export const ScenarioHub: React.FC<ScenarioHubProps> = ({
  scenarios,
  progressMap,
  language,
  dualSecondary,
  appearance,
  learnedTerms,
  onStartScenario,
  onTermClick,
}) => {
  return (
    <div className="space-y-4 sm:space-y-5 animate-slide-up">
      {scenarios.map((scenario) => {
        const cardTheme = getRoleTheme(scenario.themeId, appearance);
        const isDutch = scenario.themeId === 'dutch-golden-age';
        const isMpc = scenario.themeId === 'central-bank-mpc';
        const isMedieval = scenario.themeId === 'medieval-treasury';
        const isSme = scenario.themeId === 'turkish-sme';
        const isDepression = scenario.themeId === 'great-depression-1929';
        const yearsCount = Math.max(1, Math.round(scenario.quarters.length / 4));
        const saved = progressMap[scenario.id];
        const activeCountryVariant =
          scenario.countryVariants && saved?.activeCountryId
            ? scenario.countryVariants.find(
                (v) => v.countryId === saved.activeCountryId
              ) ?? null
            : null;
        const activeCountryRun = activeCountryVariant
          ? progressMap[activeCountryVariant.id]?.activeRun
          : undefined;
        const activeCountryQuarter =
          activeCountryVariant &&
          activeCountryRun &&
          activeCountryVariant.quarters[activeCountryRun.quarterIndex]
            ? activeCountryVariant.quarters[activeCountryRun.quarterIndex]
            : null;
        const activeRun = saved?.activeRun;
        const activeQuarter =
          activeRun && scenario.quarters[activeRun.quarterIndex]
            ? scenario.quarters[activeRun.quarterIndex]
            : null;

        const launchText = saved?.completedCount
          ? language === 'tr'
            ? 'Tekrar Oyna'
            : language === 'az'
              ? 'Yenidən Başla'
              : 'Replay'
          : language === 'tr'
            ? 'Başlat'
            : language === 'az'
              ? 'Başlat'
              : 'Start';

        const resumeText = activeQuarter
          ? language === 'tr'
            ? `Devam Et · ${activeQuarter.label}`
            : language === 'az'
              ? `Davam Et · ${activeQuarter.label}`
              : `Resume · ${activeQuarter.label}`
          : '';

        return (
          <article
            key={scenario.id}
            className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 ${cardTheme.cardSurface} ${cardTheme.cardFrameClass} ${cardTheme.cardHoverBorder}`}
          >
            {/* Custom Thematic SVG Scene Banner */}
            <SceneIllustration themeId={scenario.themeId} variant="card" />
            <div className={`h-0.5 w-full ${cardTheme.topRule}`} />

            <div className="p-5 sm:p-6 space-y-4">
              {/* Top Role Badge & Compact Stats */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div
                  className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1 text-[11px] font-semibold tracking-wide ${
                    isMpc || isMedieval || isDepression ? 'uppercase' : ''
                  } ${cardTheme.accentBadge}`}
                >
                  {isDutch ? (
                    <Ship className="h-3.5 w-3.5 shrink-0" />
                  ) : isMpc ? (
                    <Landmark className="h-3.5 w-3.5 shrink-0" />
                  ) : isMedieval ? (
                    <Crown className="h-3.5 w-3.5 shrink-0" />
                  ) : isSme ? (
                    <Store className="h-3.5 w-3.5 shrink-0" />
                  ) : isDepression ? (
                    <Newspaper className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <Briefcase className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>
                    {pickText(scenario.role, language, dualSecondary)}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-[11px] font-medium tabular-nums text-slate-400">
                  <CoinDifficultyRating
                    level={scenario.difficultyLevel}
                    language={language}
                  />
                  <span className="inline-flex items-center gap-1 rounded-md bg-white/5 px-2 py-0.5">
                    <Clock className="h-3 w-3 opacity-70" />
                    {scenario.estimatedMinutes}m
                  </span>
                  {saved?.bestScore !== undefined && (
                    <span
                      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-semibold ${cardTheme.accentBadge}`}
                    >
                      <Award className="h-3 w-3" />
                      {saved.bestScore}
                    </span>
                  )}
                </div>
              </div>

              {/* Title */}
              <BilingualBlock
                text={scenario.title}
                language={language}
                dualSecondary={dualSecondary}
                learnedTerms={learnedTerms}
                onTermClick={onTermClick}
                termHighlightClass={cardTheme.termHighlight}
                primaryClassName={`text-lg sm:text-xl font-bold tracking-tight text-white leading-snug ${
                  isMpc ? 'tracking-normal' : ''
                }`}
                secondaryClassName="text-slate-400"
              />

              {/* Compact 4-Cell Snapshot Strip */}
              <div
                className={`grid grid-cols-2 sm:grid-cols-4 gap-2 rounded-xl border p-3 text-xs tabular-nums ${cardTheme.recessedBox}`}
              >
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-500">
                    {language === 'tr'
                      ? 'Süre'
                      : language === 'az'
                        ? 'Müddət'
                        : 'Horizon'}
                  </div>
                  <div className={`mt-0.5 font-semibold ${cardTheme.accentText}`}>
                    {yearsCount}Y • {scenario.quarters.length}Q
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-500">
                    {language === 'tr'
                      ? 'Şoklar'
                      : language === 'az'
                        ? 'Şoklar'
                        : 'Events'}
                  </div>
                  <div className="mt-0.5 font-semibold text-slate-200">
                    {scenario.eventPool.length}
                  </div>
                </div>
                {scenario.macroIndicators.slice(0, 2).map((ind) => (
                  <div key={ind.key}>
                    <div className="text-[10px] uppercase tracking-wider text-slate-500 truncate">
                      {pickText(ind.shortLabel, language, dualSecondary)}
                    </div>
                    <div className="mt-0.5 font-semibold text-slate-200">
                      {formatMacroValue(
                        ind,
                        scenario.initialMacro[ind.key],
                        language,
                        dualSecondary
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* 4-Nation Inline Flag Strip for Scenario 5 (1929 Great Depression) */}
              {scenario.countryVariants && (
                <div className="flex flex-wrap items-center gap-2">
                  {scenario.countryVariants.map((variant) =>
                    variant.countryId ? (
                      <span
                        key={variant.id}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] font-medium text-slate-200 ${cardTheme.recessedBox}`}
                      >
                        <CountryFlagSvg
                          countryId={variant.countryId}
                          className="h-3.5 w-5 rounded-[2px] shrink-0"
                        />
                        <span>
                          {pickText(variant.title, language, dualSecondary).split(':')[0]}
                        </span>
                      </span>
                    ) : null
                  )}
                </div>
              )}

              {/* Touch-Friendly Primary Actions */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {scenario.countryVariants ? (
                  <>
                    {activeCountryVariant && activeCountryQuarter && (
                      <button
                        type="button"
                        onClick={() => onStartScenario(scenario, true)}
                        className={`inline-flex min-h-[44px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all active:scale-[0.98] cursor-pointer ${cardTheme.primaryBtn}`}
                      >
                        <Play className="h-4 w-4 fill-current" />
                        <span>
                          {language === 'tr'
                            ? `Devam · ${activeCountryVariant.countryId?.toUpperCase()} ${activeCountryQuarter.label}`
                            : language === 'az'
                              ? `Davam · ${activeCountryVariant.countryId?.toUpperCase()} ${activeCountryQuarter.label}`
                              : `Resume · ${activeCountryVariant.countryId?.toUpperCase()} ${activeCountryQuarter.label}`}
                        </span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onStartScenario(scenario, false)}
                      className={`inline-flex min-h-[44px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all active:scale-[0.98] cursor-pointer ${
                        activeCountryQuarter
                          ? `border ${cardTheme.secondaryBtn}`
                          : cardTheme.primaryBtn
                      }`}
                    >
                      <span>
                        {language === 'tr'
                          ? 'Ülke Seç'
                          : language === 'az'
                            ? 'Ölkə Seç'
                            : 'Select Nation'}
                      </span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                ) : activeQuarter ? (
                  <>
                    <button
                      type="button"
                      onClick={() => onStartScenario(scenario, true)}
                      className={`inline-flex min-h-[44px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all active:scale-[0.98] cursor-pointer ${cardTheme.primaryBtn}`}
                    >
                      <Play className="h-4 w-4 fill-current" />
                      <span>{resumeText}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onStartScenario(scenario, false)}
                      aria-label="Start Fresh"
                      className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all active:scale-[0.98] cursor-pointer ${cardTheme.secondaryBtn}`}
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span className="hidden sm:inline">
                        {language === 'tr'
                          ? 'Sıfırla'
                          : language === 'az'
                            ? 'Sıfırla'
                            : 'Reset'}
                      </span>
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => onStartScenario(scenario, false)}
                    className={`inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold transition-all active:scale-[0.98] cursor-pointer ${cardTheme.primaryBtn}`}
                  >
                    <Play className="h-4 w-4 fill-current" />
                    <span>{launchText}</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
};
