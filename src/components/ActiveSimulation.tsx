import React, { useMemo } from 'react';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Scale,
  Sparkles,
  Zap,
  AlertTriangle,
  Compass,
  Flag,
} from 'lucide-react';
import type {
  CoreEvent,
  DecisionChoice,
  DynamicPoolEvent,
  FlagConsequence,
  LanguageMode,
  MetricDelta,
  MetricKey,
  QuarterDefinition,
  QuarterPhase,
  QuarterlyStance,
  Scenario,
  SecondaryLanguage,
} from '../types/simulator';
import type { RoleThemeStyles } from '../utils/themes';
import { GLOSSARY_TERMS } from '../data/glossary';
import {
  formatTriggerConditionLabel,
  pickMetricLabel,
  pickText,
  shuffleChoicesForEvent,
} from '../utils/gameLogic';
import { BilingualBlock } from './BilingualBlock';
import { SceneIllustration } from './SceneIllustrations';
import { EventMiniChart } from './Charts';

const PORTRAIT_ACCENTS: Record<
  'emerald' | 'amber' | 'sky' | 'gold' | 'crimson' | 'teal',
  string
> = {
  emerald: 'border-[#10B981]/50 bg-[#10B981]/15 text-[#34D399]',
  amber: 'border-amber-500/50 bg-amber-500/15 text-amber-300',
  sky: 'border-sky-500/50 bg-sky-500/15 text-sky-300',
  gold: 'border-[#C5A059]/60 bg-[#C5A059]/15 text-[#E5C98B]',
  crimson: 'border-red-500/50 bg-red-500/15 text-red-300',
  teal: 'border-[#0D9488]/55 bg-[#0D9488]/18 text-[#5EEAD4]',
};

interface ActiveSimulationProps {
  scenario: Scenario;
  quarter: QuarterDefinition;
  quarterIndex: number;
  phase: QuarterPhase;
  coreEvent: CoreEvent;
  poolEvent: DynamicPoolEvent | null;
  triggeredConsequences: FlagConsequence[];
  storyFlags: string[];
  activeStance: QuarterlyStance | null;
  selectedChoice: DecisionChoice | null;
  selectedStance: QuarterlyStance | null;
  appliedDelta: MetricDelta | null;
  diminishedKeys?: MetricKey[];
  stanceBonusApplied: Partial<MetricDelta> | null;
  runSeed: number;
  language: LanguageMode;
  dualSecondary: SecondaryLanguage;
  learnedTerms: Set<string>;
  theme: RoleThemeStyles;
  onSelectChoice: (choice: DecisionChoice) => void;
  onSelectStance: (stance: QuarterlyStance) => void;
  onAdvancePhase: () => void;
  onTermClick: (termId: string) => void;
}

const METRIC_ORDER: { key: MetricKey; inverted?: boolean }[] = [
  { key: 'liquidity' },
  { key: 'profitability' },
  { key: 'marketTrust' },
  { key: 'risk', inverted: true },
];

function renderDeltaPill(
  key: MetricKey,
  val: number,
  label: string,
  inverted?: boolean
) {
  const isNeutral = val === 0;
  const isGood = !isNeutral && (inverted ? val < 0 : val > 0);
  const sign = val > 0 ? '+' : '';

  const colorClass = isNeutral
    ? 'border-white/10 bg-white/5 text-slate-400'
    : isGood
      ? 'border-[#10B981]/40 bg-[#10B981]/10 text-[#10B981]'
      : 'border-[#EF4444]/40 bg-[#EF4444]/10 text-[#EF4444]';

  return (
    <div
      key={key}
      className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-xs tabular-nums ${colorClass}`}
    >
      <span className="truncate text-[11px]">{label}</span>
      <span className="font-bold">
        {isNeutral ? '0' : `${sign}${val}`}
      </span>
    </div>
  );
}

export const ActiveSimulation: React.FC<ActiveSimulationProps> = ({
  scenario,
  quarter,
  quarterIndex,
  phase,
  coreEvent,
  poolEvent,
  triggeredConsequences,
  storyFlags,
  activeStance,
  selectedChoice,
  selectedStance,
  appliedDelta,
  diminishedKeys = [],
  stanceBonusApplied,
  runSeed,
  language,
  dualSecondary,
  learnedTerms,
  theme,
  onSelectChoice,
  onSelectStance,
  onAdvancePhase,
  onTermClick,
}) => {
  const isLastAuthoredQuarter = quarterIndex === scenario.quarters.length - 1;
  const flagSet = new Set(storyFlags);

  const getMetricLabel = (key: MetricKey) =>
    pickMetricLabel(scenario.metricLabels[key], language);

  const getTermPillLabel = (termId: string) => {
    const term = GLOSSARY_TERMS[termId];
    if (!term) return null;
    if (language === 'tr') return term.termTr.split(' (')[0];
    if (language === 'az') return (term.termAz ?? term.termTr).split(' (')[0];
    return term.termEn;
  };

  // =========================================================================
  // PHASE 3: END-OF-QUARTER BOARD ALLOCATION
  // =========================================================================
  if (phase === 'stance') {
    const nextQuarter = scenario.quarters[quarterIndex + 1];

    return (
      <div
        key={`stance-${quarter.quarterNumber}`}
        className="space-y-4 animate-slide-up"
      >
        <section
          className={`overflow-hidden rounded-2xl border ${theme.cardSurface} ${theme.cardFrameClass}`}
        >
          <div className={`h-1 w-full ${theme.topRule}`} />
          <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Compass className={`h-4 w-4 ${theme.accentText}`} />
              <h2 className="text-base sm:text-lg font-bold text-white">
                {language === 'tr'
                  ? 'Çeyrek Sonu Duruşu'
                  : language === 'az'
                    ? 'Rüb Sonu Mövqeyi'
                    : 'Quarterly Stance'}
              </h2>
            </div>
            <span
              className={`rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${theme.accentBadge}`}
            >
              {quarter.label}
            </span>
          </div>
        </section>

        {!selectedStance ? (
          <section className="grid gap-3 sm:grid-cols-2">
            {scenario.quarterlyStances.map((stance) => (
              <button
                key={stance.id}
                type="button"
                onClick={() => onSelectStance(stance)}
                className={`group flex min-h-[120px] flex-col justify-between rounded-2xl border p-4 text-left transition-all active:scale-[0.98] cursor-pointer ${theme.cardSurface} ${theme.cardFrameClass} ${theme.cardHoverBorder}`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <BilingualBlock
                      text={stance.title}
                      language={language}
                      dualSecondary={dualSecondary}
                      learnedTerms={learnedTerms}
                      onTermClick={onTermClick}
                      termHighlightClass={theme.termHighlight}
                      primaryClassName="text-sm sm:text-base font-bold text-white"
                      secondaryClassName="text-slate-400"
                    />
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 text-slate-600 transition-transform group-hover:translate-x-0.5 ${theme.accentText}`}
                    />
                  </div>
                  <BilingualBlock
                    text={stance.description}
                    language={language}
                    dualSecondary={dualSecondary}
                    learnedTerms={learnedTerms}
                    onTermClick={onTermClick}
                    termHighlightClass={theme.termHighlight}
                    primaryClassName="text-xs leading-relaxed text-slate-400"
                    secondaryClassName="text-slate-500"
                  />
                </div>

                <div className="mt-3.5 space-y-2 border-t border-white/10 pt-3">
                  <div className="flex flex-wrap gap-1.5 text-[10px] tabular-nums">
                    {METRIC_ORDER.map((item) => {
                      const val = stance.effects[item.key];
                      if (val === 0) return null;
                      const isGood = item.inverted ? val < 0 : val > 0;
                      return (
                        <span
                          key={item.key}
                          className={`rounded border px-1.5 py-0.5 font-semibold ${
                            isGood
                              ? 'border-[#10B981]/35 bg-[#10B981]/10 text-[#10B981]'
                              : 'border-[#EF4444]/35 bg-[#EF4444]/10 text-[#EF4444]'
                          }`}
                        >
                          {getMetricLabel(item.key)}{' '}
                          {val > 0 ? `+${val}` : val}
                        </span>
                      );
                    })}
                  </div>
                  <div className="inline-flex items-center gap-1 text-[10px] font-medium text-sky-300">
                    <Sparkles className="h-3 w-3 shrink-0" />
                    <span>
                      {pickText(stance.modifier.label, language, dualSecondary)}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </section>
        ) : (
          <section
            className={`rounded-2xl border p-4 sm:p-5 space-y-4 animate-slide-up ${theme.elevatedSurface}`}
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <BilingualBlock
                text={selectedStance.title}
                language={language}
                dualSecondary={dualSecondary}
                learnedTerms={learnedTerms}
                onTermClick={onTermClick}
                termHighlightClass={theme.termHighlight}
                primaryClassName="text-base font-bold text-white"
                secondaryClassName="text-slate-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {METRIC_ORDER.map((item) =>
                renderDeltaPill(
                  item.key,
                  selectedStance.effects[item.key],
                  getMetricLabel(item.key),
                  item.inverted
                )
              )}
            </div>

            <div className={`rounded-xl border p-3 text-xs text-sky-200 ${theme.recessedBox}`}>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-sky-400 shrink-0" />
                {pickText(
                  selectedStance.modifier.description,
                  language,
                  dualSecondary
                )}
              </span>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={onAdvancePhase}
                className={`inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all active:scale-[0.98] cursor-pointer ${theme.primaryBtn}`}
              >
                <span>
                  {isLastAuthoredQuarter
                    ? language === 'tr'
                      ? 'Karneyi Gör'
                      : language === 'az'
                        ? 'Nəticələrə Bax'
                        : 'View Scorecard'
                    : nextQuarter.label}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </section>
        )}
      </div>
    );
  }

  // =========================================================================
  // PHASE 1 (CORE EVENT) & PHASE 2 (DYNAMIC MARKET SHOCK)
  // =========================================================================
  const isShockPhase = phase === 'shock' && poolEvent !== null;
  const activeTitle = isShockPhase ? poolEvent.title : coreEvent.title;
  const activeSituation = isShockPhase
    ? poolEvent.description
    : coreEvent.situation;
  const activeSignal = isShockPhase
    ? poolEvent.marketSignal
    : coreEvent.marketSignal;
  const activeTerms = isShockPhase ? poolEvent.terms : coreEvent.keyTerms;
  const activeSpeakerId = isShockPhase ? poolEvent.speakerId : coreEvent.speakerId;
  const activeSpeaker =
    activeSpeakerId && scenario.characters
      ? scenario.characters[activeSpeakerId] ?? null
      : null;
  const activeChartData = isShockPhase ? poolEvent.chartData : coreEvent.chartData;
  const activeEventId = isShockPhase ? poolEvent.id : coreEvent.id;
  const rawChoices = isShockPhase ? poolEvent.choices : coreEvent.choices;

  const visibleChoices = useMemo(() => {
    const filtered = rawChoices.filter((c) => {
      if (c.requiredFlag && !flagSet.has(c.requiredFlag)) return false;
      if (c.forbiddenFlag && flagSet.has(c.forbiddenFlag)) return false;
      return true;
    });
    return shuffleChoicesForEvent(filtered, activeEventId, runSeed);
  }, [rawChoices, activeEventId, runSeed, storyFlags]);

  const displayDelta = appliedDelta ?? selectedChoice?.effects ?? null;

  const getNextButtonLabel = () => {
    if (phase === 'core') {
      if (quarter.triggerDynamicEvent !== false && scenario.eventPool.length > 0) {
        return language === 'tr'
          ? 'Devam'
          : language === 'az'
            ? 'Davam Et'
            : 'Continue';
      }
      if (quarter.includeBoardAllocation !== false) {
        return language === 'tr'
          ? 'Çeyrek Duruşu'
          : language === 'az'
            ? 'Rüb Mövqeyi'
            : 'Quarterly Stance';
      }
    }
    if (phase === 'shock' && quarter.includeBoardAllocation !== false) {
      return language === 'tr'
        ? 'Çeyrek Duruşu'
        : language === 'az'
          ? 'Rüb Mövqeyi'
          : 'Quarterly Stance';
    }
    if (isLastAuthoredQuarter) {
      return language === 'tr'
        ? 'Karneyi Gör'
        : language === 'az'
          ? 'Nəticələrə Bax'
          : 'View Scorecard';
    }
    return scenario.quarters[quarterIndex + 1].label;
  };

  return (
    <div
      key={`${quarter.quarterNumber}-${phase}-${isShockPhase ? poolEvent.id : coreEvent.id}`}
      className="space-y-4 animate-slide-up"
    >
      {/* Branching Consequence / Advantage Banner */}
      {phase === 'core' && triggeredConsequences.length > 0 && (
        <section className="space-y-2.5">
          {triggeredConsequences.map((consequence) => {
            const isPositive = consequence.tone === 'positive';
            const isLight = theme.appearance === 'light';
            return (
              <div
                key={consequence.id}
                className={`rounded-2xl border p-4 space-y-2.5 ${
                  isPositive
                    ? isLight
                      ? 'border-emerald-300 bg-emerald-50/90'
                      : 'border-[#10B981]/45 bg-[#0D211B]/90'
                    : isLight
                      ? 'border-amber-300 bg-amber-50/90'
                      : 'border-[#EF4444]/45 bg-[#241116]/90'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${
                      isPositive ? 'text-[#10B981]' : 'text-[#EF4444]'
                    }`}
                  >
                    {isPositive ? (
                      <Sparkles className="h-3.5 w-3.5" />
                    ) : (
                      <AlertTriangle className="h-3.5 w-3.5" />
                    )}
                    <BilingualBlock
                      text={consequence.title}
                      language={language}
                      dualSecondary={dualSecondary}
                      learnedTerms={learnedTerms}
                      onTermClick={onTermClick}
                      termHighlightClass={theme.termHighlight}
                      as="span"
                      primaryClassName="text-white font-semibold normal-case tracking-normal text-sm"
                      secondaryClassName="text-slate-300"
                    />
                  </span>
                </div>

                <BilingualBlock
                  text={consequence.description}
                  language={language}
                  dualSecondary={dualSecondary}
                  learnedTerms={learnedTerms}
                  onTermClick={onTermClick}
                  termHighlightClass={theme.termHighlight}
                  primaryClassName="text-xs sm:text-sm leading-relaxed text-slate-300"
                  secondaryClassName="text-slate-400"
                />

                <div className="flex flex-wrap gap-1.5">
                  {METRIC_ORDER.map((item) => {
                    const val = consequence.effects[item.key];
                    if (val === 0) return null;
                    return renderDeltaPill(
                      item.key,
                      val,
                      getMetricLabel(item.key),
                      item.inverted
                    );
                  })}
                </div>
              </div>
            );
          })}
        </section>
      )}

      {/* Event Card */}
      <section
        className={`overflow-hidden rounded-2xl border ${
          isShockPhase ? theme.elevatedSurface : theme.cardSurface
        } ${theme.cardFrameClass}`}
      >
        <SceneIllustration themeId={scenario.themeId} variant="ambient" />
        <div className={`h-0.5 w-full ${theme.topRule}`} />

        <div className="p-4 sm:p-6 space-y-3.5">
          {/* Top Row: Event Pill + Character Portrait Badge */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            {activeSpeaker ? (
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-xs font-bold tracking-wider ${
                    PORTRAIT_ACCENTS[activeSpeaker.accent]
                  }`}
                >
                  <span>{activeSpeaker.initials}</span>
                  <span className="pointer-events-none absolute inset-1 rounded-lg border border-current opacity-20" />
                </div>
                <div className="min-w-0 leading-tight">
                  <div className="truncate text-xs sm:text-sm font-semibold text-white">
                    {activeSpeaker.name}
                  </div>
                  <div className="truncate text-[11px] text-slate-400">
                    {pickText(activeSpeaker.role, language, dualSecondary)}
                  </div>
                </div>
              </div>
            ) : (
              <div />
            )}

            {isShockPhase ? (
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${theme.accentBadge}`}
                >
                  <Zap className="h-3 w-3" />
                  <span>
                    {pickText(poolEvent.categoryBadge, language, dualSecondary)}
                  </span>
                </span>
                <span className="rounded-md bg-white/8 px-2 py-0.5 text-[10px] font-medium tabular-nums text-slate-300">
                  {formatTriggerConditionLabel(
                    poolEvent.triggerCondition,
                    language,
                    poolEvent.requiredFlag,
                    scenario.metricLabels
                  )}
                </span>
              </div>
            ) : (
              <span
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${theme.accentBadge}`}
              >
                {quarter.label}
                {scenario.countryId
                  ? ` · ${scenario.countryId.toUpperCase()}`
                  : scenario.archetypeProfile === 'dutch-merchant'
                    ? language === 'tr'
                      ? ' · BORSA'
                      : language === 'az'
                        ? ' · BİRJA'
                        : ' · BEURS'
                    : scenario.archetypeProfile === 'mpc'
                      ? ' · MPC'
                      : scenario.archetypeProfile === 'medieval'
                        ? ' · CROWN'
                        : scenario.archetypeProfile === 'sme'
                          ? language === 'tr'
                            ? ' · KOBİ'
                            : language === 'az'
                              ? ' · KOB'
                              : ' · SME'
                          : ' · CFO'}
              </span>
            )}
          </div>

          {/* Market Signal Line */}
          <div
            className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-[11px] font-medium tabular-nums ${theme.recessedBox} ${theme.accentText}`}
          >
            <Activity className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">
              {pickText(activeSignal, language, dualSecondary)}
            </span>
          </div>

          {/* Title */}
          <BilingualBlock
            text={activeTitle}
            language={language}
            dualSecondary={dualSecondary}
            learnedTerms={learnedTerms}
            onTermClick={onTermClick}
            termHighlightClass={theme.termHighlight}
            primaryClassName="text-lg sm:text-xl font-bold tracking-tight text-white leading-snug"
            secondaryClassName="text-slate-400"
          />

          {/* Situation Narrative */}
          <BilingualBlock
            text={activeSituation}
            language={language}
            dualSecondary={dualSecondary}
            learnedTerms={learnedTerms}
            onTermClick={onTermClick}
            termHighlightClass={theme.termHighlight}
            primaryClassName="text-sm sm:text-[15px] leading-relaxed text-slate-200"
            secondaryClassName="text-slate-400"
          />

          {/* Optional Embedded Event Mini-Chart */}
          {activeChartData && (
            <EventMiniChart
              chartData={activeChartData}
              language={language}
              dualSecondary={dualSecondary}
              theme={theme}
            />
          )}

          {/* Touch-Friendly Term Chips */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {activeTerms.map((termId) => {
              const pillLabel = getTermPillLabel(termId);
              if (!pillLabel) return null;
              const isLearned = learnedTerms.has(termId);
              return (
                <button
                  key={termId}
                  type="button"
                  onClick={() => onTermClick(termId)}
                  className={`inline-flex min-h-[34px] items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-all active:scale-[0.96] cursor-pointer ${
                    isLearned
                      ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
                      : `${theme.accentBadge} hover:brightness-110`
                  }`}
                >
                  {isLearned && <CheckCircle2 className="h-3 w-3 shrink-0" />}
                  <span>{pillLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Decision Choices OR Impact Analysis */}
      {!selectedChoice ? (
        <section className="space-y-2.5">
          {visibleChoices.map((choice) => (
            <div
              key={choice.id}
              role="button"
              tabIndex={0}
              onClick={() => onSelectChoice(choice)}
              onKeyDown={(e) => {
                if (e.target !== e.currentTarget) return;
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectChoice(choice);
                }
              }}
              className={`group flex min-h-[64px] w-full items-start gap-3 rounded-2xl border p-4 text-left transition-all active:scale-[0.985] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 cursor-pointer ${theme.cardSurface} ${theme.cardFrameClass} ${theme.cardHoverBorder}`}
            >
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border text-sm font-bold transition-colors ${theme.choiceBadge}`}
              >
                {choice.label}
              </div>

              <div className="flex-1 min-w-0 space-y-1">
                <BilingualBlock
                  text={choice.title}
                  language={language}
                  dualSecondary={dualSecondary}
                  learnedTerms={learnedTerms}
                  onTermClick={onTermClick}
                  termHighlightClass={theme.termHighlight}
                  primaryClassName="text-sm sm:text-[15px] font-semibold text-white leading-snug"
                  secondaryClassName="text-slate-400"
                />
                <BilingualBlock
                  text={choice.description}
                  language={language}
                  dualSecondary={dualSecondary}
                  learnedTerms={learnedTerms}
                  onTermClick={onTermClick}
                  termHighlightClass={theme.termHighlight}
                  primaryClassName="text-xs sm:text-[13px] leading-relaxed text-slate-400"
                  secondaryClassName="text-slate-500"
                />
              </div>

              <ArrowRight
                className={`mt-1 h-4 w-4 shrink-0 text-slate-600 transition-transform group-hover:translate-x-0.5 ${theme.accentText}`}
              />
            </div>
          ))}
        </section>
      ) : (
        <section
          aria-live="polite"
          className={`rounded-2xl border p-4 sm:p-6 space-y-4 animate-slide-up ${theme.elevatedSurface}`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${theme.accentText}`}>
              <Scale className="h-4 w-4" />
              <span>
                {language === 'tr'
                  ? 'İktisadi Analiz'
                  : language === 'az'
                    ? 'İqtisadi Təhlil'
                    : 'Impact Analysis'}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              {diminishedKeys.length > 0 && (
                <span className="rounded-md border border-amber-500/40 bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
                  {language === 'tr'
                    ? 'Azalan Verim (>80)'
                    : language === 'az'
                      ? 'Azalan Gəlir (>80)'
                      : 'Diminishing (>80)'}
                </span>
              )}
              <span className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-white">
                {selectedChoice.label}
              </span>
            </div>
          </div>

          {displayDelta && (
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {METRIC_ORDER.map((item) =>
                  renderDeltaPill(
                    item.key,
                    displayDelta[item.key],
                    getMetricLabel(item.key),
                    item.inverted
                  )
                )}
              </div>

              {stanceBonusApplied && activeStance && (
                <div className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/25 bg-sky-500/10 px-2.5 py-1 text-[11px] text-sky-300">
                  <Sparkles className="h-3 w-3 shrink-0" />
                  <span>
                    {pickText(
                      activeStance.modifier.label,
                      language,
                      dualSecondary
                    )}
                  </span>
                </div>
              )}
            </div>
          )}

          {selectedChoice.addFlags && selectedChoice.addFlags.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <Flag className={`h-3.5 w-3.5 ${theme.accentText}`} />
              {selectedChoice.addFlags.map((flagId) => {
                const meta = scenario.flagDirectory[flagId];
                return (
                  <span
                    key={flagId}
                    className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${theme.accentBadge}`}
                  >
                    {meta
                      ? pickText(meta.label, language, dualSecondary)
                      : flagId}
                  </span>
                );
              })}
            </div>
          )}

          <BilingualBlock
            text={selectedChoice.feedback}
            language={language}
            dualSecondary={dualSecondary}
            learnedTerms={learnedTerms}
            onTermClick={onTermClick}
            termHighlightClass={theme.termHighlight}
            primaryClassName="text-sm sm:text-[15px] leading-relaxed text-slate-100"
            secondaryClassName="text-slate-400"
          />

          <div className={`rounded-xl border p-3.5 ${theme.recessedBox}`}>
            <BilingualBlock
              text={selectedChoice.balanceSheetNote}
              language={language}
              dualSecondary={dualSecondary}
              learnedTerms={learnedTerms}
              onTermClick={onTermClick}
              termHighlightClass={theme.termHighlight}
              primaryClassName="text-xs sm:text-sm leading-relaxed text-slate-300"
              secondaryClassName="text-slate-400"
            />
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={onAdvancePhase}
              className={`inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all active:scale-[0.98] cursor-pointer ${theme.primaryBtn}`}
            >
              <span>{getNextButtonLabel()}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      )}
    </div>
  );
};
