import React, { useEffect, useRef, useState } from 'react';
import {
  Droplets,
  TrendingUp,
  ShieldCheck,
  AlertTriangle,
  Calendar,
  ChevronDown,
  ChevronUp,
  Landmark,
  Flag,
  Sparkles,
  LineChart,
  CreditCard,
  Store,
} from 'lucide-react';
import type {
  DepressionCountryId,
  FlagMeta,
  LanguageMode,
  MacroIndicatorDef,
  MacroLedgerState,
  MetricDelta,
  MetricKey,
  MetricLabelMeta,
  MetricsState,
  QuarterMetricSnapshot,
  QuarterPhase,
  QuarterlyStance,
  Scenario,
  SecondaryLanguage,
} from '../types/simulator';
import type { RoleThemeStyles } from '../utils/themes';
import {
  computeSmeSecondaryStatus,
  formatMacroValue,
  pickMetricLabel,
  pickMetricSubLabel,
  pickText,
} from '../utils/gameLogic';
import { QuarterlyTrendChart } from './Charts';
import { CountryFlagSvg } from './CountrySelectionHub';

interface MetricsHudProps {
  metrics: MetricsState;
  metricLabels: Record<MetricKey, MetricLabelMeta>;
  macro: MacroLedgerState;
  macroIndicators: MacroIndicatorDef[];
  lastDelta: MetricDelta | null;
  deltaKey: number;
  language: LanguageMode;
  dualSecondary: SecondaryLanguage;
  quarterLabel: string;
  quarterNumber: number;
  authoredQuarters: number;
  totalHorizonQuarters: number;
  phase: QuarterPhase;
  storyFlags: string[];
  flagDirectory: Record<string, FlagMeta>;
  activeStance: QuarterlyStance | null;
  metricSnapshots: QuarterMetricSnapshot[];
  enableSmeStatusPills?: boolean;
  probabilisticCollapseRule?: Scenario['probabilisticCollapseRule'];
  countryId?: DepressionCountryId;
  theme: RoleThemeStyles;
}

interface MetricVisualConfig {
  key: MetricKey;
  inverted?: boolean;
  icon: React.ComponentType<{ className?: string }>;
}

const METRIC_VISUALS: MetricVisualConfig[] = [
  { key: 'liquidity', icon: Droplets },
  { key: 'profitability', icon: TrendingUp },
  { key: 'marketTrust', icon: ShieldCheck },
  { key: 'risk', inverted: true, icon: AlertTriangle },
];

function useAnimatedNumber(target: number, duration = 420): number {
  const [display, setDisplay] = useState(target);
  const startRef = useRef(target);

  useEffect(() => {
    const startValue = startRef.current;
    if (startValue === target) {
      setDisplay(target);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = Math.round(startValue + (target - startValue) * eased);
      setDisplay(next);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        startRef.current = target;
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      startRef.current = target;
    };
  }, [target, duration]);

  return display;
}

function getMacroValueColor(
  def: MacroIndicatorDef,
  value: number | undefined
): string {
  const num = value ?? 0;
  if (def.colorRule === 'amber') return 'text-amber-300';
  if (def.colorRule === 'highBad') {
    if (def.warnAbove !== undefined && num >= def.warnAbove) return 'text-[#EF4444]';
    if (def.goodBelow !== undefined && num <= def.goodBelow) return 'text-[#10B981]';
    return 'text-slate-100';
  }
  if (def.colorRule === 'signed') {
    if (num >= 0) return 'text-[#10B981]';
    if (num <= -4.5) return 'text-[#EF4444]';
    return 'text-amber-300';
  }
  return 'text-slate-100';
}

interface MetricCardProps {
  visual: MetricVisualConfig;
  labelMeta: MetricLabelMeta;
  value: number;
  delta: number | null;
  deltaKey: number;
  language: LanguageMode;
  dualSecondary: SecondaryLanguage;
  theme: RoleThemeStyles;
}

const MetricCard: React.FC<MetricCardProps> = ({
  visual,
  labelMeta,
  value,
  delta,
  deltaKey,
  language,
  dualSecondary,
  theme,
}) => {
  const animatedValue = useAnimatedNumber(value);
  const Icon = visual.icon;
  const isInverted = Boolean(visual.inverted);

  const isDanger = isInverted ? value >= 75 : value <= 20;
  const isWarning = isInverted
    ? value >= 55 && value < 75
    : value > 20 && value <= 35;

  const barColor = isDanger
    ? 'bg-[#EF4444]'
    : isWarning
      ? 'bg-[#F59E0B]'
      : 'bg-[#10B981]';

  const valueTextColor = isDanger
    ? 'text-[#EF4444]'
    : isWarning
      ? 'text-[#F59E0B]'
      : 'text-white';

  let deltaClass = 'bg-white/5 text-slate-400 border-white/10';
  let deltaPrefix = '';
  if (delta !== null && delta !== 0) {
    const isGood = isInverted ? delta < 0 : delta > 0;
    deltaPrefix = delta > 0 ? '+' : '';
    deltaClass = isGood
      ? 'bg-[#10B981]/15 text-[#10B981] border-[#10B981]/40'
      : 'bg-[#EF4444]/15 text-[#EF4444] border-[#EF4444]/40';
  }

  const label = pickMetricLabel(labelMeta, language);
  const subLabel = pickMetricSubLabel(labelMeta, language, dualSecondary);

  return (
    <div
      className={`relative rounded-xl border px-2.5 py-2 sm:p-3 transition-colors ${
        isDanger
          ? 'border-[#EF4444]/65 bg-[#1F1216]/90 animate-danger-pulse'
          : theme.recessedBox
      }`}
    >
      {/* Mobile-tight + Desktop-clean layout */}
      <div className="flex items-center justify-between gap-1.5 sm:block sm:space-y-1.5">
        <div className="min-w-0">
          <div className="flex items-center gap-1">
            <Icon
              className={`h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 ${
                isDanger
                  ? 'text-[#EF4444]'
                  : isInverted
                    ? 'text-amber-400'
                    : theme.accentText
              }`}
            />
            <span className="truncate text-[10px] sm:text-[11px] font-semibold tracking-wide text-slate-300">
              {label}
            </span>
          </div>
          {subLabel && (
            <div className="hidden sm:block mt-0.5 pl-4 text-[10px] text-slate-500 truncate">
              {subLabel}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1 sm:justify-between shrink-0">
          <span
            className={`text-sm sm:text-lg font-bold leading-none tabular-nums ${valueTextColor}`}
          >
            {animatedValue}
          </span>
          {delta !== null && (
            <span
              key={`${visual.key}-${deltaKey}`}
              className={`animate-float-delta inline-flex items-center rounded border px-1 py-0.5 text-[9px] sm:text-[10px] font-bold leading-none tabular-nums ${deltaClass}`}
            >
              {delta === 0 ? '0' : `${deltaPrefix}${delta}`}
            </span>
          )}
        </div>
      </div>

      {/* Slim Bar */}
      <div className="mt-1.5 sm:mt-2 h-1 sm:h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${barColor}`}
          style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
        />
      </div>
    </div>
  );
};

export const MetricsHud: React.FC<MetricsHudProps> = ({
  metrics,
  metricLabels,
  macro,
  macroIndicators,
  lastDelta,
  deltaKey,
  language,
  dualSecondary,
  quarterLabel,
  quarterNumber,
  authoredQuarters,
  totalHorizonQuarters,
  phase,
  storyFlags,
  flagDirectory,
  activeStance,
  metricSnapshots,
  enableSmeStatusPills,
  probabilisticCollapseRule,
  countryId,
  theme,
}) => {
  const [drawerTab, setDrawerTab] = useState<'closed' | 'macro' | 'trend'>('closed');

  const smeStatus = enableSmeStatusPills
    ? computeSmeSecondaryStatus(metrics)
    : null;

  const isCollapseDanger = Boolean(
    probabilisticCollapseRule &&
      ((probabilisticCollapseRule.riskAbove !== undefined &&
        metrics.risk > probabilisticCollapseRule.riskAbove) ||
        (probabilisticCollapseRule.trustBelow !== undefined &&
          metrics.marketTrust < probabilisticCollapseRule.trustBelow))
  );

  const toggleTab = (tab: 'macro' | 'trend') => {
    setDrawerTab((prev) => (prev === tab ? 'closed' : tab));
  };

  const phaseStep = phase === 'core' ? '1/3' : phase === 'shock' ? '2/3' : '3/3';

  return (
    <>
      <section
        aria-label="Metrics HUD"
        className={`sticky top-[61px] z-20 -mx-3 sm:mx-0 border-b sm:border px-3 py-2 sm:p-3 backdrop-blur-md transition-colors sm:rounded-2xl space-y-2 ${theme.headerBg} ${theme.headerBorder} ${theme.cardFrameClass}`}
      >
        {/* Ultra-compact top bar: Quarter + Phase + Active Stance */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-0.5 text-[11px] font-bold tracking-wider tabular-nums shrink-0 ${theme.accentBadge}`}
            >
              {countryId ? (
                <CountryFlagSvg
                  countryId={countryId}
                  className="h-3 w-4.5 rounded-[2px] shrink-0"
                />
              ) : (
                <Calendar className="h-3 w-3" />
              )}
              <span>{quarterLabel}</span>
            </span>

            <span className="rounded-md bg-white/8 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-slate-300 shrink-0">
              {phaseStep}
            </span>

            {activeStance && (
              <span
                title={pickText(
                  activeStance.modifier.description,
                  language,
                  dualSecondary
                )}
                className="hidden sm:inline-flex items-center gap-1 truncate rounded-md border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 text-[10px] font-medium text-sky-300"
              >
                <Sparkles className="h-3 w-3 shrink-0" />
                <span className="truncate">
                  {pickText(activeStance.modifier.label, language, dualSecondary)}
                </span>
              </span>
            )}
          </div>

          <span className="text-[11px] font-semibold tabular-nums text-slate-500 shrink-0">
            Q{quarterNumber}/{totalHorizonQuarters}
          </span>
        </div>

        {/* 2x2 Tight Mobile Grid / 4-Col Desktop */}
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 sm:gap-2.5">
          {METRIC_VISUALS.map((visual) => (
            <MetricCard
              key={visual.key}
              visual={visual}
              labelMeta={metricLabels[visual.key]}
              value={metrics[visual.key]}
              delta={lastDelta ? lastDelta[visual.key] : null}
              deltaKey={deltaKey}
              language={language}
              dualSecondary={dualSecondary}
              theme={theme}
            />
          ))}
        </div>

        {/* Scenario 4 Secondary Status Pills: Bank & POS Standing + Storefront Reputation */}
        {smeStatus && (
          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[10px] font-semibold ${
                smeStatus.bankStanding === 'prime'
                  ? 'border-emerald-500/40 bg-emerald-500/12 text-emerald-300'
                  : smeStatus.bankStanding === 'restricted'
                    ? 'border-red-500/45 bg-red-500/15 text-red-300'
                    : 'border-amber-500/35 bg-amber-500/10 text-amber-200'
              }`}
            >
              <CreditCard className="h-3 w-3 shrink-0" />
              <span className="text-slate-400 font-medium">
                {language === 'tr'
                  ? 'Kredi & POS:'
                  : language === 'az'
                    ? 'Kredit & POS:'
                    : 'Bank & POS:'}
              </span>
              <span>
                {smeStatus.bankStanding === 'prime'
                  ? language === 'tr'
                    ? 'Seçkin KOBİ'
                    : language === 'az'
                      ? 'Prime KOB'
                      : 'Prime SME'
                  : smeStatus.bankStanding === 'restricted'
                    ? language === 'tr'
                      ? 'Kısıtlı'
                      : language === 'az'
                        ? 'Məhdud'
                        : 'Restricted'
                    : language === 'tr'
                      ? 'Standart'
                      : language === 'az'
                        ? 'Standart'
                        : 'Standard'}
              </span>
            </span>

            <span
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[10px] font-semibold ${
                smeStatus.reputation === 'leader'
                  ? 'border-[#0D9488]/50 bg-[#0D9488]/18 text-[#5EEAD4]'
                  : smeStatus.reputation === 'strained'
                    ? 'border-red-500/60 bg-red-500/18 text-red-300 animate-danger-pulse'
                    : 'border-white/15 bg-white/5 text-slate-200'
              }`}
            >
              <Store className="h-3 w-3 shrink-0" />
              <span className="text-slate-400 font-medium">
                {language === 'tr'
                  ? 'Çarşı İtibarı:'
                  : language === 'az'
                    ? 'Bazar Nüfuzu:'
                    : 'Reputation:'}
              </span>
              <span>
                {smeStatus.reputation === 'leader'
                  ? language === 'tr'
                    ? 'Çarşı Lideri'
                    : language === 'az'
                      ? 'Bazar Lideri'
                      : 'Local Leader'
                  : smeStatus.reputation === 'strained'
                    ? language === 'tr'
                      ? 'Gergin (25% Kapanma)'
                      : language === 'az'
                        ? 'Gərgin (25% Risk)'
                        : 'Strained (25% Risk)'
                    : language === 'tr'
                      ? 'Saygın'
                      : language === 'az'
                        ? 'Hörmətli'
                        : 'Respected'}
              </span>
            </span>
          </div>
        )}

        {/* Generic 25% Probabilistic Regime/Political Collapse Warning Pill (Weimar / USSR) */}
        {isCollapseDanger && probabilisticCollapseRule && (
          <div className="flex items-center pt-0.5">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/60 bg-red-500/18 px-2.5 py-1 text-[10px] font-semibold text-red-300 animate-danger-pulse">
              <AlertTriangle className="h-3 w-3 shrink-0" />
              <span>
                {pickText(
                  probabilisticCollapseRule.badgeLabel,
                  language,
                  dualSecondary
                )}
              </span>
            </span>
          </div>
        )}
      </section>

      {/* Non-sticky Collapsible Macro Snapshot & Live Trend Bar */}
      <div
        className={`rounded-xl border overflow-hidden transition-colors ${theme.cardSurface} ${theme.cardFrameClass}`}
      >
        <div className="flex items-center justify-between gap-1 px-2 sm:px-3 py-1">
          <button
            type="button"
            onClick={() => toggleTab('macro')}
            aria-expanded={drawerTab === 'macro'}
            className="flex min-h-[42px] flex-1 items-center gap-2 min-w-0 px-1 text-left transition-colors hover:text-white active:scale-[0.99] cursor-pointer"
          >
            <Landmark className={`h-3.5 w-3.5 shrink-0 ${theme.accentText}`} />
            <div className="flex items-center gap-2 truncate text-[11px] tabular-nums text-slate-300">
              {macroIndicators.slice(0, 2).map((ind, idx) => (
                <React.Fragment key={ind.key}>
                  {idx > 0 && <span className="text-white/15">·</span>}
                  <span className="truncate">
                    <span className="text-slate-500 mr-1">
                      {pickText(ind.shortLabel, language, dualSecondary)}
                    </span>
                    <strong className={getMacroValueColor(ind, macro[ind.key])}>
                      {formatMacroValue(
                        ind,
                        macro[ind.key],
                        language,
                        dualSecondary
                      )}
                    </strong>
                  </span>
                </React.Fragment>
              ))}
              {macroIndicators.slice(2).map((ind) => (
                <React.Fragment key={ind.key}>
                  <span className="hidden md:inline text-white/15">·</span>
                  <span className="hidden md:inline truncate">
                    <span className="text-slate-500 mr-1">
                      {pickText(ind.shortLabel, language, dualSecondary)}
                    </span>
                    <strong className={getMacroValueColor(ind, macro[ind.key])}>
                      {formatMacroValue(
                        ind,
                        macro[ind.key],
                        language,
                        dualSecondary
                      )}
                    </strong>
                  </span>
                </React.Fragment>
              ))}
            </div>
          </button>

          <div className="flex items-center gap-1 shrink-0">
            {storyFlags.length > 0 && (
              <span className="hidden sm:inline-flex items-center gap-1 rounded bg-white/8 px-1.5 py-0.5 text-[10px] tabular-nums text-slate-300">
                <Flag className={`h-2.5 w-2.5 ${theme.accentText}`} />
                {storyFlags.length}
              </span>
            )}

            <button
              type="button"
              onClick={() => toggleTab('trend')}
              aria-expanded={drawerTab === 'trend'}
              className={`inline-flex min-h-[36px] items-center gap-1 rounded-lg border px-2.5 text-[11px] font-semibold transition-all active:scale-[0.96] cursor-pointer ${
                drawerTab === 'trend'
                  ? theme.activePill + ' border-transparent'
                  : 'border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/10'
              }`}
            >
              <LineChart className="h-3.5 w-3.5" />
              <span>
                {language === 'tr'
                  ? 'Trend'
                  : language === 'az'
                    ? 'Trend'
                    : 'Trend'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => toggleTab('macro')}
              aria-label="Toggle Macro Snapshot"
              className="inline-flex h-9 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              {drawerTab === 'macro' ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {drawerTab === 'trend' && (
          <div className="border-t border-white/10 px-3 py-3 animate-slide-up">
            <QuarterlyTrendChart
              snapshots={metricSnapshots}
              metricLabels={metricLabels}
              language={language}
              theme={theme}
              compact
            />
          </div>
        )}

        {drawerTab === 'macro' && (
          <div className="border-t border-white/10 px-3 py-3 space-y-3 animate-slide-up">
            {/* 4 Macro Indicators */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 tabular-nums">
              {macroIndicators.map((ind) => (
                <div
                  key={ind.key}
                  className={`rounded-lg border px-2.5 py-2 ${theme.recessedBox}`}
                >
                  <div className="text-[10px] uppercase tracking-wider text-slate-500 truncate">
                    {pickText(ind.label, language, dualSecondary)}
                  </div>
                  <div
                    className={`mt-0.5 text-sm font-bold ${getMacroValueColor(
                      ind,
                      macro[ind.key]
                    )}`}
                  >
                    {formatMacroValue(
                      ind,
                      macro[ind.key],
                      language,
                      dualSecondary
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* 12-Quarter Timeline Strip */}
            <div className="grid grid-cols-12 gap-1">
              {Array.from({ length: totalHorizonQuarters }, (_, idx) => {
                const qNum = idx + 1;
                const isCompleted = qNum < quarterNumber;
                const isCurrent = qNum === quarterNumber;
                const isAuthored = qNum <= authoredQuarters;

                const cellClass = isCurrent
                  ? `${theme.primaryBtn} font-bold`
                  : isCompleted
                    ? 'bg-emerald-500/75 text-slate-950 font-semibold'
                    : isAuthored
                      ? 'bg-white/10 text-slate-300'
                      : 'bg-white/5 text-slate-600';

                return (
                  <div
                    key={qNum}
                    className={`flex h-5 items-center justify-center rounded text-[9px] tabular-nums ${cellClass}`}
                  >
                    {qNum}
                  </div>
                );
              })}
            </div>

            {/* Active Flags */}
            {storyFlags.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {storyFlags.map((flagId) => {
                  const meta = flagDirectory[flagId];
                  const toneClass =
                    meta?.tone === 'positive'
                      ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
                      : meta?.tone === 'warning'
                        ? 'border-red-500/35 bg-red-500/10 text-red-300'
                        : 'border-white/15 bg-white/5 text-slate-300';
                  const display = meta
                    ? pickText(meta.label, language, dualSecondary)
                    : flagId;
                  return (
                    <span
                      key={flagId}
                      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-medium ${toneClass}`}
                    >
                      {display}
                    </span>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};
