import type { BilingualText, MetricKey, Scenario } from '../types/simulator';

export interface AzChoiceOverlay {
  title: string;
  description: string;
  feedback: string;
  balanceSheetNote: string;
}

export interface AzConsequenceOverlay {
  title: string;
  description: string;
}

export interface AzEventOverlay {
  title: string;
  situation: string;
  marketSignal: string;
  choices: Record<string, AzChoiceOverlay>;
  consequences?: Record<string, AzConsequenceOverlay>;
}

export interface AzPoolEventOverlay {
  categoryBadge: string;
  title: string;
  description: string;
  marketSignal: string;
  choices: Record<string, AzChoiceOverlay>;
}

export interface AzStanceOverlay {
  title: string;
  description: string;
  modifierLabel: string;
  modifierDescription: string;
}

export interface AzFailOverlay {
  headline: string;
  economicReason: string;
  remediationTip: string;
}

export interface AzTakeawayOverlay {
  topic: string;
  talkingPoint: string;
}

export interface ScenarioAzOverlay {
  title: string;
  subtitle: string;
  role: string;
  companyContext: string;
  difficultyAz: string;
  scoreLabel: string;
  metricLabels: Record<
    MetricKey,
    { az: string; shortAz: string; collapseHintAz?: string }
  >;
  macroIndicators: Record<
    string,
    { label: string; shortLabel: string; suffix?: string }
  >;
  quarterThemes: Record<number, string>;
  coreEvents: Record<string, AzEventOverlay>;
  poolEvents: Record<string, AzPoolEventOverlay>;
  stances: Record<string, AzStanceOverlay>;
  flags: Record<string, string>;
  failStates: Record<MetricKey, AzFailOverlay>;
  interviewTakeaways: AzTakeawayOverlay[];
  flagInterviewTakeaways: Record<string, AzTakeawayOverlay>;
}

function withAz(text: BilingualText, az?: string): BilingualText {
  return az ? { ...text, az } : text;
}

export function applyAzOverlay(
  scenario: Scenario,
  overlay: ScenarioAzOverlay
): Scenario {
  return {
    ...scenario,
    title: withAz(scenario.title, overlay.title),
    subtitle: withAz(scenario.subtitle, overlay.subtitle),
    role: withAz(scenario.role, overlay.role),
    companyContext: withAz(scenario.companyContext, overlay.companyContext),
    difficultyAz: overlay.difficultyAz,
    scoreLabel: withAz(scenario.scoreLabel, overlay.scoreLabel),
    metricLabels: {
      liquidity: {
        ...scenario.metricLabels.liquidity,
        ...overlay.metricLabels.liquidity,
      },
      profitability: {
        ...scenario.metricLabels.profitability,
        ...overlay.metricLabels.profitability,
      },
      marketTrust: {
        ...scenario.metricLabels.marketTrust,
        ...overlay.metricLabels.marketTrust,
      },
      risk: {
        ...scenario.metricLabels.risk,
        ...overlay.metricLabels.risk,
      },
    },
    macroIndicators: scenario.macroIndicators.map((ind) => {
      const m = overlay.macroIndicators[ind.key];
      if (!m) return ind;
      return {
        ...ind,
        label: withAz(ind.label, m.label),
        shortLabel: withAz(ind.shortLabel, m.shortLabel),
        suffix: ind.suffix ? withAz(ind.suffix, m.suffix) : undefined,
      };
    }),
    quarters: scenario.quarters.map((q) => ({
      ...q,
      theme: withAz(q.theme, overlay.quarterThemes[q.quarterNumber]),
      coreEvents: q.coreEvents.map((ev) => {
        const evAz = overlay.coreEvents[ev.id];
        if (!evAz) return ev;
        return {
          ...ev,
          title: withAz(ev.title, evAz.title),
          situation: withAz(ev.situation, evAz.situation),
          marketSignal: withAz(ev.marketSignal, evAz.marketSignal),
          flagConsequences: ev.flagConsequences?.map((c) => {
            const cAz = evAz.consequences?.[c.id];
            if (!cAz) return c;
            return {
              ...c,
              title: withAz(c.title, cAz.title),
              description: withAz(c.description, cAz.description),
            };
          }),
          choices: ev.choices.map((ch) => {
            const chAz = evAz.choices[ch.id];
            if (!chAz) return ch;
            return {
              ...ch,
              title: withAz(ch.title, chAz.title),
              description: withAz(ch.description, chAz.description),
              feedback: withAz(ch.feedback, chAz.feedback),
              balanceSheetNote: withAz(
                ch.balanceSheetNote,
                chAz.balanceSheetNote
              ),
            };
          }),
        };
      }),
    })),
    eventPool: scenario.eventPool.map((pe) => {
      const pAz = overlay.poolEvents[pe.id];
      if (!pAz) return pe;
      return {
        ...pe,
        categoryBadge: withAz(pe.categoryBadge, pAz.categoryBadge),
        title: withAz(pe.title, pAz.title),
        description: withAz(pe.description, pAz.description),
        marketSignal: withAz(pe.marketSignal, pAz.marketSignal),
        choices: pe.choices.map((ch) => {
          const chAz = pAz.choices[ch.id];
          if (!chAz) return ch;
          return {
            ...ch,
            title: withAz(ch.title, chAz.title),
            description: withAz(ch.description, chAz.description),
            feedback: withAz(ch.feedback, chAz.feedback),
            balanceSheetNote: withAz(
              ch.balanceSheetNote,
              chAz.balanceSheetNote
            ),
          };
        }),
      };
    }),
    quarterlyStances: scenario.quarterlyStances.map((st) => {
      const sAz = overlay.stances[st.id];
      if (!sAz) return st;
      return {
        ...st,
        title: withAz(st.title, sAz.title),
        description: withAz(st.description, sAz.description),
        modifier: {
          ...st.modifier,
          label: withAz(st.modifier.label, sAz.modifierLabel),
          description: withAz(st.modifier.description, sAz.modifierDescription),
        },
      };
    }),
    flagDirectory: Object.fromEntries(
      Object.entries(scenario.flagDirectory).map(([k, v]) => [
        k,
        { ...v, label: withAz(v.label, overlay.flags[k]) },
      ])
    ),
    failStates: {
      liquidity: {
        ...scenario.failStates.liquidity,
        headline: withAz(
          scenario.failStates.liquidity.headline,
          overlay.failStates.liquidity.headline
        ),
        economicReason: withAz(
          scenario.failStates.liquidity.economicReason,
          overlay.failStates.liquidity.economicReason
        ),
        remediationTip: withAz(
          scenario.failStates.liquidity.remediationTip,
          overlay.failStates.liquidity.remediationTip
        ),
      },
      profitability: {
        ...scenario.failStates.profitability,
        headline: withAz(
          scenario.failStates.profitability.headline,
          overlay.failStates.profitability.headline
        ),
        economicReason: withAz(
          scenario.failStates.profitability.economicReason,
          overlay.failStates.profitability.economicReason
        ),
        remediationTip: withAz(
          scenario.failStates.profitability.remediationTip,
          overlay.failStates.profitability.remediationTip
        ),
      },
      marketTrust: {
        ...scenario.failStates.marketTrust,
        headline: withAz(
          scenario.failStates.marketTrust.headline,
          overlay.failStates.marketTrust.headline
        ),
        economicReason: withAz(
          scenario.failStates.marketTrust.economicReason,
          overlay.failStates.marketTrust.economicReason
        ),
        remediationTip: withAz(
          scenario.failStates.marketTrust.remediationTip,
          overlay.failStates.marketTrust.remediationTip
        ),
      },
      risk: {
        ...scenario.failStates.risk,
        headline: withAz(
          scenario.failStates.risk.headline,
          overlay.failStates.risk.headline
        ),
        economicReason: withAz(
          scenario.failStates.risk.economicReason,
          overlay.failStates.risk.economicReason
        ),
        remediationTip: withAz(
          scenario.failStates.risk.remediationTip,
          overlay.failStates.risk.remediationTip
        ),
      },
    },
    interviewTakeaways: scenario.interviewTakeaways.map((t, idx) => {
      const tAz = overlay.interviewTakeaways[idx];
      if (!tAz) return t;
      return {
        topic: withAz(t.topic, tAz.topic),
        talkingPoint: withAz(t.talkingPoint, tAz.talkingPoint),
      };
    }),
    flagInterviewTakeaways: scenario.flagInterviewTakeaways
      ? Object.fromEntries(
          Object.entries(scenario.flagInterviewTakeaways).map(([k, t]) => {
            const tAz = overlay.flagInterviewTakeaways[k];
            if (!tAz) return [k, t];
            return [
              k,
              {
                topic: withAz(t.topic, tAz.topic),
                talkingPoint: withAz(t.talkingPoint, tAz.talkingPoint),
              },
            ];
          })
        )
      : undefined,
  };
}
