import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Home,
  RotateCcw,
  TrendingUp,
  History,
  Flag,
  Landmark,
  ScrollText,
} from 'lucide-react';
import type {
  DecisionHistoryItem,
  LanguageMode,
  MacroLedgerState,
  MetricKey,
  MetricsState,
  QuarterMetricSnapshot,
  Scenario,
  SecondaryLanguage,
} from '../types/simulator';
import type { RoleThemeStyles } from '../utils/themes';
import { GLOSSARY_TERMS } from '../data/glossary';
import {
  calculateExecutiveScore,
  determineExecutiveArchetype,
  formatMacroValue,
  pickMetricLabel,
  pickMetricShort,
  pickText,
} from '../utils/gameLogic';
import { BilingualBlock } from './BilingualBlock';
import { QuarterlyTrendChart } from './Charts';
import { SceneIllustration } from './SceneIllustrations';
import { buildNarrativeChronicle } from '../utils/chronicleGenerator';
import { usePlayerName } from '../context/PlayerNameContext';

interface PostCaseScorecardProps {
  scenario: Scenario;
  finalMetrics: MetricsState;
  finalMacro: MacroLedgerState;
  storyFlags: string[];
  history: DecisionHistoryItem[];
  metricSnapshots: QuarterMetricSnapshot[];
  encounteredTerms: string[];
  language: LanguageMode;
  dualSecondary: SecondaryLanguage;
  learnedTerms: Set<string>;
  theme: RoleThemeStyles;
  onReplay: () => void;
  onBackToHub: () => void;
  onTermClick: (termId: string) => void;
}

const METRIC_ORDER: { key: MetricKey; inverted?: boolean }[] = [
  { key: 'liquidity' },
  { key: 'profitability' },
  { key: 'marketTrust' },
  { key: 'risk', inverted: true },
];

export const PostCaseScorecard: React.FC<PostCaseScorecardProps> = ({
  scenario,
  finalMetrics,
  finalMacro,
  storyFlags,
  history,
  metricSnapshots,
  encounteredTerms,
  language,
  dualSecondary,
  learnedTerms,
  theme,
  onReplay,
  onBackToHub,
  onTermClick,
}) => {
  const { playerName } = usePlayerName();
  const [termFilter, setTermFilter] = useState<'all' | 'learned'>('all');
  const archetype = determineExecutiveArchetype(
    finalMetrics,
    scenario.archetypeProfile,
    storyFlags
  );
  const score = calculateExecutiveScore(finalMetrics);
  const yearsCount = Math.max(1, Math.round(scenario.quarters.length / 4));
  const firstQLabel = scenario.quarters[0]?.label ?? 'Y1 Q1';
  const lastQLabel =
    scenario.quarters[scenario.quarters.length - 1]?.label ?? 'Y3 Q12';
  const shortTag = (key: MetricKey) =>
    pickMetricShort(scenario.metricLabels[key], language);

  const chronicle = useMemo(
    () =>
      buildNarrativeChronicle(
        scenario,
        archetype,
        finalMetrics,
        storyFlags,
        history,
        playerName
      ),
    [scenario, archetype, finalMetrics, storyFlags, history, playerName]
  );

  const uniqueEncountered = useMemo(() => {
    return Array.from(new Set(encounteredTerms)).filter((id) =>
      Boolean(GLOSSARY_TERMS[id])
    );
  }, [encounteredTerms]);

  const unlockedInRun = useMemo(
    () => uniqueEncountered.filter((id) => learnedTerms.has(id)),
    [uniqueEncountered, learnedTerms]
  );

  const displayedTerms =
    termFilter === 'learned' ? unlockedInRun : uniqueEncountered;

  const historyByYear = useMemo(() => {
    const groups: { year: number; items: DecisionHistoryItem[] }[] = [];
    for (const year of [1, 2, 3]) {
      const minQ = (year - 1) * 4 + 1;
      const maxQ = year * 4;
      const items = history.filter(
        (h) => h.quarterNumber >= minQ && h.quarterNumber <= maxQ
      );
      if (items.length > 0) {
        groups.push({ year, items });
      }
    }
    return groups;
  }, [history]);

  const secondaryLang: SecondaryLanguage =
    language === 'az' || (language === 'dual' && dualSecondary === 'az')
      ? 'az'
      : 'tr';

  return (
    <div className="space-y-5 animate-slide-up">
      {/* Executive Summary Hero Card */}
      <section
        className={`overflow-hidden rounded-2xl border ${theme.elevatedSurface} ${theme.cardFrameClass}`}
      >
        <SceneIllustration themeId={scenario.themeId} variant="card" />
        <div className={`h-0.5 w-full ${theme.topRule}`} />
        <div className="p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2 flex-1 min-w-[200px]">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${theme.accentBadge}`}
                >
                  <Award className="h-3.5 w-3.5" />
                  {archetype.badge}
                </span>
                <span className="text-[11px] font-medium tabular-nums text-slate-400">
                  {yearsCount}Y • {scenario.quarters.length}Q
                </span>
              </div>

              <BilingualBlock
                text={archetype.title}
                language={language}
                dualSecondary={dualSecondary}
                learnedTerms={learnedTerms}
                onTermClick={onTermClick}
                termHighlightClass={theme.termHighlight}
                primaryClassName="text-2xl sm:text-3xl font-bold tracking-tight text-white"
                secondaryClassName="text-slate-400"
              />
            </div>

            <div
              className={`rounded-2xl border px-5 py-3.5 text-center min-w-[116px] ${theme.recessedBox}`}
            >
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                {pickText(scenario.scoreLabel, language, dualSecondary)}
              </div>
              <div
                className={`mt-0.5 text-3xl font-bold tabular-nums ${theme.accentText}`}
              >
                {score}
                <span className="text-sm text-slate-500">/100</span>
              </div>
            </div>
          </div>

          <BilingualBlock
            text={archetype.summary}
            language={language}
            dualSecondary={dualSecondary}
            learnedTerms={learnedTerms}
            onTermClick={onTermClick}
            termHighlightClass={theme.termHighlight}
            primaryClassName="text-sm sm:text-[15px] leading-relaxed text-slate-200"
            secondaryClassName="text-slate-400"
          />

          {/* 1929-1933 Historical Outcome Comparison */}
          {scenario.historicalComparison && (
            <div className={`rounded-xl border p-4 space-y-2 ${theme.recessedBox}`}>
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                <Landmark className={`h-3.5 w-3.5 ${theme.accentText}`} />
                <span>
                  {language === 'tr'
                    ? 'Tarihsel Karşılaştırma (1929–1933)'
                    : language === 'az'
                      ? 'Tarixi Müqayisə (1929–1933)'
                      : 'Historical Comparison (1929–1933)'}
                </span>
              </div>
              <BilingualBlock
                text={scenario.historicalComparison}
                language={language}
                dualSecondary={dualSecondary}
                learnedTerms={learnedTerms}
                onTermClick={onTermClick}
                termHighlightClass={theme.termHighlight}
                primaryClassName="text-xs sm:text-sm leading-relaxed text-slate-300"
                secondaryClassName="text-slate-400"
              />
            </div>
          )}

          {/* 12-Quarter Historical Trajectory Chart */}
          <div className={`rounded-xl border p-4 space-y-3 ${theme.recessedBox}`}>
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <TrendingUp className={`h-3.5 w-3.5 ${theme.accentText}`} />
              <span>
                {language === 'tr'
                  ? `Dönem Performans Grafiği (${firstQLabel} → ${lastQLabel})`
                  : language === 'az'
                    ? `Dövr Performans Qrafiki (${firstQLabel} → ${lastQLabel})`
                    : `Tenure Trajectory (${firstQLabel} → ${lastQLabel})`}
              </span>
            </div>
            <QuarterlyTrendChart
              snapshots={metricSnapshots}
              metricLabels={scenario.metricLabels}
              language={language}
              theme={theme}
            />
          </div>

          {/* Final Metrics Breakdown */}
          <div className={`rounded-xl border p-4 space-y-3 ${theme.recessedBox}`}>
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <TrendingUp className={`h-3.5 w-3.5 ${theme.accentText}`} />
              <span>{firstQLabel} → {lastQLabel}</span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {METRIC_ORDER.map((row) => {
                const startVal = scenario.initialMetrics[row.key];
                const endVal = finalMetrics[row.key];
                const netDelta = endVal - startVal;
                const isGood =
                  netDelta === 0
                    ? null
                    : row.inverted
                      ? netDelta < 0
                      : netDelta > 0;
                const barColor = row.inverted
                  ? endVal >= 70
                    ? 'bg-[#EF4444]'
                    : endVal >= 50
                      ? 'bg-[#F59E0B]'
                      : 'bg-[#10B981]'
                  : endVal <= 25
                    ? 'bg-[#EF4444]'
                    : endVal <= 45
                      ? 'bg-[#F59E0B]'
                      : 'bg-[#10B981]';

                return (
                  <div
                    key={row.key}
                    className="rounded-lg border border-white/10 bg-white/[0.03] p-3"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-300">
                        {pickMetricLabel(scenario.metricLabels[row.key], language)}
                      </span>
                      <div className="flex items-center gap-1.5 tabular-nums">
                        <span className="text-[11px] text-slate-500">
                          {startVal} →
                        </span>
                        <span className="font-bold text-white">{endVal}</span>
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                            isGood === null
                              ? 'bg-white/10 text-slate-400'
                              : isGood
                                ? 'bg-[#10B981]/15 text-[#10B981]'
                                : 'bg-[#EF4444]/15 text-[#EF4444]'
                          }`}
                        >
                          {netDelta > 0 ? `+${netDelta}` : netDelta}
                        </span>
                      </div>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className={`h-full rounded-full ${barColor}`}
                        style={{ width: `${endVal}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Ending Macro Snapshot & Flags */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className={`rounded-xl border p-4 space-y-2.5 ${theme.recessedBox}`}>
              <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                <Landmark className={`h-3.5 w-3.5 ${theme.accentText}`} />
                <span>
                  {language === 'tr'
                    ? 'Makro Sonuçlar'
                    : language === 'az'
                      ? 'Makro Nəticələr'
                      : 'Macro Ledger'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs tabular-nums">
                {scenario.macroIndicators.map((ind) => (
                  <div
                    key={ind.key}
                    className="rounded-lg bg-white/[0.04] px-2.5 py-2"
                  >
                    <div className="text-[9px] uppercase text-slate-500 truncate">
                      {pickText(ind.label, language, dualSecondary)}
                    </div>
                    <div className="font-bold text-white">
                      {formatMacroValue(
                        ind,
                        finalMacro[ind.key],
                        language,
                        dualSecondary
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={`rounded-xl border p-4 space-y-2.5 ${theme.recessedBox}`}>
              <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                <Flag className={`h-3.5 w-3.5 ${theme.accentText}`} />
                <span>
                  {language === 'tr'
                    ? 'Stratejik Bayraklar'
                    : language === 'az'
                      ? 'Strateji Bayraqlar'
                      : 'Pathway Flags'}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {storyFlags.length === 0 ? (
                  <span className="text-xs text-slate-500">—</span>
                ) : (
                  storyFlags.map((flagId) => {
                    const meta = scenario.flagDirectory[flagId];
                    const toneClass =
                      meta?.tone === 'positive'
                        ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
                        : meta?.tone === 'warning'
                          ? 'border-red-500/35 bg-red-500/10 text-red-300'
                          : 'border-white/15 bg-white/5 text-slate-300';
                    return (
                      <span
                        key={flagId}
                        className={`rounded-md border px-2 py-0.5 text-[10px] font-semibold ${toneClass}`}
                      >
                        {meta
                          ? pickText(meta.label, language, dualSecondary)
                          : flagId}
                      </span>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Narrative Post-Game Chronicle (Story-Driven Summary) */}
      <section
        className={`rounded-2xl border p-5 sm:p-7 space-y-4 ${theme.cardSurface} ${theme.cardFrameClass}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <ScrollText className={`h-4 w-4 ${theme.accentText}`} />
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">
              {language === 'tr'
                ? 'Hikayeleştirilmiş Dönem Özeti'
                : language === 'az'
                  ? 'Hekayələşdirilmiş Dövr Xülasəsi'
                  : 'Tenure Chronicle'}
            </h2>
          </div>
          <span
            className={`rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${theme.accentBadge}`}
          >
            {pickText(chronicle.publicationTag, language, dualSecondary)}
          </span>
        </div>

        <BilingualBlock
          text={chronicle.headline}
          language={language}
          dualSecondary={dualSecondary}
          learnedTerms={learnedTerms}
          onTermClick={onTermClick}
          termHighlightClass={theme.termHighlight}
          primaryClassName="text-lg sm:text-xl font-bold leading-snug text-white"
          secondaryClassName="text-slate-400"
        />

        <div className="space-y-3.5">
          {chronicle.paragraphs.map((para, idx) => (
            <div
              key={idx}
              className={
                idx === 0
                  ? `rounded-xl border p-4 ${theme.recessedBox}`
                  : 'px-0.5'
              }
            >
              <BilingualBlock
                text={para}
                language={language}
                dualSecondary={dualSecondary}
                learnedTerms={learnedTerms}
                onTermClick={onTermClick}
                termHighlightClass={theme.termHighlight}
                primaryClassName="text-sm sm:text-[15px] leading-relaxed text-slate-200"
                secondaryClassName="text-slate-400"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Encountered Terms Across 3 Years */}
      <section
        className={`rounded-2xl border p-5 sm:p-6 space-y-3.5 ${theme.cardSurface} ${theme.cardFrameClass}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BookOpen className={`h-4 w-4 ${theme.accentText}`} />
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">
              {language === 'tr'
                ? 'Terimler'
                : language === 'az'
                  ? 'Terminlər'
                  : 'Terms'}{' '}
              ({uniqueEncountered.length})
            </h2>
          </div>

          <div className="inline-flex rounded-xl border border-white/10 bg-black/30 p-0.5 text-[11px] tabular-nums">
            <button
              type="button"
              onClick={() => setTermFilter('all')}
              className={`min-h-[36px] rounded-lg px-2.5 font-semibold cursor-pointer ${
                termFilter === 'all'
                  ? 'bg-white/15 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {language === 'tr'
                ? 'Tümü'
                : language === 'az'
                  ? 'Hamısı'
                  : 'All'}{' '}
              ({uniqueEncountered.length})
            </button>
            <button
              type="button"
              onClick={() => setTermFilter('learned')}
              className={`min-h-[36px] rounded-lg px-2.5 font-semibold cursor-pointer ${
                termFilter === 'learned'
                  ? 'bg-emerald-500/20 text-emerald-300'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {unlockedInRun.length}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {displayedTerms.map((termId) => {
            const term = GLOSSARY_TERMS[termId];
            if (!term) return null;
            const isLearned = learnedTerms.has(termId);
            const secName = (
              secondaryLang === 'az' ? (term.termAz ?? term.termTr) : term.termTr
            ).split(' (')[0];
            return (
              <button
                key={termId}
                type="button"
                onClick={() => onTermClick(termId)}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-all active:scale-[0.96] cursor-pointer ${
                  isLearned
                    ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
                    : 'border-white/10 bg-black/25 text-slate-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {isLearned && <CheckCircle2 className="h-3 w-3 shrink-0" />}
                <span>{term.termEn}</span>
                <span className="text-[11px] text-slate-500">· {secName}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Year-by-Year Ledger */}
      <section
        className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${theme.cardSurface} ${theme.cardFrameClass}`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
            <History className={`h-4 w-4 ${theme.accentText}`} />
            <span>
              {language === 'tr'
                ? `${scenario.quarters.length} Çeyrek Kaydı`
                : language === 'az'
                  ? `${scenario.quarters.length} Rüb Jurnalı`
                  : `${scenario.quarters.length}-Quarter Ledger`}
            </span>
          </div>
          <span className="text-xs tabular-nums text-slate-500">
            {history.length}
          </span>
        </div>

        <div className="space-y-3.5">
          {historyByYear.map(({ year, items }) => {
            const yearEnd = items[items.length - 1]?.metricsAfter;
            return (
              <div
                key={year}
                className={`rounded-xl border p-3.5 space-y-2 ${theme.recessedBox}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
                  <span className={`text-xs font-bold uppercase tracking-wider ${theme.accentText}`}>
                    {language === 'tr'
                      ? `Yıl ${year}`
                      : language === 'az'
                        ? `${year}-ci İl`
                        : `Year ${year}`}{' '}
                    (Q{(year - 1) * 4 + 1}–Q{year * 4})
                  </span>
                  {yearEnd && (
                    <div className="flex items-center gap-2 text-[10px] tabular-nums text-slate-400">
                      <span>
                        {shortTag('liquidity')}:
                        <strong className="text-white">{yearEnd.liquidity}</strong>
                      </span>
                      <span>
                        {shortTag('profitability')}:
                        <strong className="text-white">{yearEnd.profitability}</strong>
                      </span>
                      <span>
                        {shortTag('marketTrust')}:
                        <strong className="text-white">{yearEnd.marketTrust}</strong>
                      </span>
                      <span>
                        {shortTag('risk')}:
                        <strong className="text-amber-300">{yearEnd.risk}</strong>
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white/[0.03] px-3 py-2 text-xs"
                    >
                      <div className="min-w-0">
                        <span className="mr-2 rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-slate-300">
                          {item.quarterLabel} · {item.choiceLabel}
                        </span>
                        <span className="text-slate-200">
                          {pickText(item.choiceTitle, language, dualSecondary)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[10px] tabular-nums text-slate-500">
                        <span>{shortTag('liquidity')}:{item.metricsAfter.liquidity}</span>
                        <span>{shortTag('profitability')}:{item.metricsAfter.profitability}</span>
                        <span>{shortTag('marketTrust')}:{item.metricsAfter.marketTrust}</span>
                        <span className="text-amber-400">
                          {shortTag('risk')}:{item.metricsAfter.risk}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-2.5 pb-4">
        <button
          type="button"
          onClick={onReplay}
          className={`inline-flex min-h-[46px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all active:scale-[0.98] cursor-pointer ${theme.primaryBtn}`}
        >
          <RotateCcw className="h-4 w-4" />
          <span>
            {language === 'tr'
              ? 'Tekrar Oyna'
              : language === 'az'
                ? 'Yenidən Oyna'
                : 'Replay'}
          </span>
        </button>
        <button
          type="button"
          onClick={onBackToHub}
          className={`inline-flex min-h-[46px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl border px-6 py-3 text-sm font-semibold transition-all active:scale-[0.98] cursor-pointer ${theme.secondaryBtn}`}
        >
          <Home className="h-4 w-4" />
          <span>
            {language === 'tr'
              ? 'Senaryolar'
              : language === 'az'
                ? 'Ssenarilər'
                : 'Scenarios'}
          </span>
        </button>
      </div>
    </div>
  );
};
