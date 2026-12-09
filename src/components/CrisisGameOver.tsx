import React from 'react';
import {
  AlertOctagon,
  RotateCcw,
  Home,
  Lightbulb,
  History,
} from 'lucide-react';
import type {
  DecisionHistoryItem,
  FailStateMessage,
  LanguageMode,
  MetricKey,
  Scenario,
  SecondaryLanguage,
} from '../types/simulator';
import type { RoleThemeStyles } from '../utils/themes';
import { pickMetricShort, pickText } from '../utils/gameLogic';
import { BilingualBlock } from './BilingualBlock';

interface CrisisGameOverProps {
  scenario: Scenario;
  failedMetric: MetricKey;
  customFailInfo?: FailStateMessage | null;
  history: DecisionHistoryItem[];
  language: LanguageMode;
  dualSecondary: SecondaryLanguage;
  learnedTerms: Set<string>;
  theme: RoleThemeStyles;
  onReplay: () => void;
  onBackToHub: () => void;
  onTermClick: (termId: string) => void;
}

export const CrisisGameOver: React.FC<CrisisGameOverProps> = ({
  scenario,
  failedMetric,
  customFailInfo,
  history,
  language,
  dualSecondary,
  learnedTerms,
  theme,
  onReplay,
  onBackToHub,
  onTermClick,
}) => {
  const failInfo = customFailInfo ?? scenario.failStates[failedMetric];
  const fatalDecision = history[history.length - 1];

  return (
    <div className="space-y-5 animate-slide-up">
      <section className="overflow-hidden rounded-2xl border border-[#EF4444]/60 bg-gradient-to-b from-[#2A1015] via-[#170D14] to-[#0F1420] p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#EF4444]/50 bg-[#EF4444]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#EF4444]">
            <AlertOctagon className="h-3.5 w-3.5" />
            <span>
              {language === 'tr'
                ? 'KRİZ / SONLANDIRMA'
                : language === 'az'
                  ? 'BÖHRAN / DAYANDIRMA'
                  : 'TERMINATION'}
            </span>
          </div>
          <span className="text-[11px] font-semibold text-red-400/80">
            {failInfo.code}
          </span>
        </div>

        <BilingualBlock
          text={failInfo.headline}
          language={language}
          dualSecondary={dualSecondary}
          learnedTerms={learnedTerms}
          onTermClick={onTermClick}
          termHighlightClass={theme.termHighlight}
          primaryClassName="text-xl sm:text-2xl font-bold tracking-tight text-white"
          secondaryClassName="text-red-200/80"
        />

        <div className="rounded-xl border border-red-500/25 bg-black/40 p-4">
          <BilingualBlock
            text={failInfo.economicReason}
            language={language}
            dualSecondary={dualSecondary}
            learnedTerms={learnedTerms}
            onTermClick={onTermClick}
            termHighlightClass={theme.termHighlight}
            primaryClassName="text-sm leading-relaxed text-slate-200"
            secondaryClassName="text-slate-400"
          />
        </div>

        {fatalDecision && (
          <div className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-xs sm:text-sm text-slate-200">
            <span className="mr-2 rounded bg-red-500/20 px-1.5 py-0.5 text-[10px] font-bold text-red-300">
              {fatalDecision.quarterLabel} · {fatalDecision.choiceLabel}
            </span>
            {pickText(fatalDecision.choiceTitle, language, dualSecondary)}
          </div>
        )}

        <div className="rounded-xl border border-amber-500/30 bg-amber-500/8 p-4 space-y-1.5">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400">
            <Lightbulb className="h-3.5 w-3.5" />
            <span>
              {language === 'tr'
                ? 'Öneri'
                : language === 'az'
                  ? 'Tövsiyə'
                  : 'Takeaway'}
            </span>
          </div>
          <BilingualBlock
            text={failInfo.remediationTip}
            language={language}
            dualSecondary={dualSecondary}
            learnedTerms={learnedTerms}
            onTermClick={onTermClick}
            termHighlightClass={theme.termHighlight}
            primaryClassName="text-sm leading-relaxed text-slate-200"
            secondaryClassName="text-slate-400"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={onReplay}
            className={`inline-flex min-h-[46px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all active:scale-[0.98] cursor-pointer ${theme.primaryBtn}`}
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
            className={`inline-flex min-h-[46px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-all active:scale-[0.98] cursor-pointer ${theme.secondaryBtn}`}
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
      </section>

      {history.length > 0 && (
        <section
          className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${theme.cardSurface}`}
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            <History className="h-3.5 w-3.5" />
            <span>{history.length}</span>
          </div>
          <div className="space-y-1.5">
            {history.map((item) => (
              <div
                key={item.id}
                className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs ${theme.recessedBox}`}
              >
                <div className="min-w-0">
                  <span className="mr-2 rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-slate-300">
                    {item.quarterLabel} · {item.choiceLabel}
                  </span>
                  <span className="text-slate-200">
                    {pickText(item.choiceTitle, language, dualSecondary)}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[10px] tabular-nums text-slate-400">
                  <span>
                    {pickMetricShort(scenario.metricLabels.liquidity, language)}:
                    {item.metricsAfter.liquidity}
                  </span>
                  <span>
                    {pickMetricShort(scenario.metricLabels.profitability, language)}:
                    {item.metricsAfter.profitability}
                  </span>
                  <span>
                    {pickMetricShort(scenario.metricLabels.marketTrust, language)}:
                    {item.metricsAfter.marketTrust}
                  </span>
                  <span className="text-amber-400">
                    {pickMetricShort(scenario.metricLabels.risk, language)}:
                    {item.metricsAfter.risk}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
