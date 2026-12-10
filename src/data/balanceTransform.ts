import type {
  DecisionChoice,
  DynamicPoolEvent,
  FlagMeta,
  MetricDelta,
  QuarterDefinition,
  QuarterlyStance,
  Scenario,
} from '../types/simulator';
import {
  CORE_EXPANSION_CHOICES,
  CORE_EXTRA_FLAGS,
} from './choicesExpansionCore';
import {
  INST_EXPANSION_CHOICES,
  INST_EXTRA_FLAGS,
} from './choicesExpansionInst';
import {
  DEPRESSION_1929_A_CHOICES,
  DEPRESSION_A_EXTRA_FLAGS,
} from './choicesExpansion1929A';
import {
  DEPRESSION_1929_B_CHOICES,
  DEPRESSION_B_EXTRA_FLAGS,
} from './choicesExpansion1929B';

const ALL_EXTRA_CHOICES: Record<string, DecisionChoice[]> = {
  ...CORE_EXPANSION_CHOICES,
  ...INST_EXPANSION_CHOICES,
  ...DEPRESSION_1929_A_CHOICES,
  ...DEPRESSION_1929_B_CHOICES,
};

const ALL_EXTRA_FLAGS: Record<string, FlagMeta> = {
  ...CORE_EXTRA_FLAGS,
  ...INST_EXTRA_FLAGS,
  ...DEPRESSION_A_EXTRA_FLAGS,
  ...DEPRESSION_B_EXTRA_FLAGS,
};

function netValue(d: MetricDelta): number {
  return d.liquidity + d.profitability + d.marketTrust - d.risk;
}

function countCons(d: MetricDelta): number {
  return (
    (d.liquidity < 0 ? 1 : 0) +
    (d.profitability < 0 ? 1 : 0) +
    (d.marketTrust < 0 ? 1 : 0) +
    (d.risk > 0 ? 1 : 0)
  );
}

function maxConMagnitude(d: MetricDelta): number {
  return Math.max(
    d.liquidity < 0 ? -d.liquidity : 0,
    d.profitability < 0 ? -d.profitability : 0,
    d.marketTrust < 0 ? -d.marketTrust : 0,
    d.risk > 0 ? d.risk : 0
  );
}

/**
 * Enforces strict economic opportunity costs ("No Free Lunch"):
 * 1. Every choice/stance must carry at least one genuine downside (`>= minCon`).
 * 2. Caps overly generous net swings so players cannot coast to 100 by clicking safe picks.
 * 3. Preserves the strategic character (strength vs. trade-off axis) of each option.
 */
function enforceTradeOff(
  raw: MetricDelta,
  kind: 'core' | 'pool' | 'stance',
  isStarter: boolean
): MetricDelta {
  const d: MetricDelta = { ...raw };

  const minCon = kind === 'stance' ? 4 : 6;
  const maxNet = kind === 'stance' ? 5 : isStarter ? 18 : 16;

  // Step 1: If there is NO meaningful downside (free lunch!), introduce a realistic economic cost
  if (countCons(d) === 0 || maxConMagnitude(d) < minCon) {
    if (kind === 'stance') {
      // Stances reallocate capital across priorities rather than printing free stats
      if (d.liquidity >= d.profitability && d.liquidity >= d.marketTrust) {
        d.profitability = Math.min(d.profitability, -4);
      } else if (d.profitability >= d.liquidity && d.profitability >= d.marketTrust) {
        d.liquidity = Math.min(d.liquidity, -5);
        d.risk = Math.max(d.risk, 2);
      } else {
        d.liquidity = Math.min(d.liquidity, -4);
        d.profitability = Math.min(d.profitability, -2);
      }
    } else {
      // Event choices: pick the natural opportunity-cost axis opposite to the main gain
      if (d.liquidity >= 10 && d.profitability >= 0) {
        // Raising liquidity rapidly costs margin or increases leverage risk
        if (d.profitability <= d.liquidity) {
          d.profitability = -Math.max(minCon, Math.min(10, Math.round(d.liquidity * 0.55)));
        } else {
          d.risk = Math.max(d.risk, 8);
        }
      } else if (d.profitability >= 10 && d.liquidity >= 0) {
        // Investing for growth/output drains upfront cash or raises risk
        d.liquidity = -Math.max(minCon, Math.min(12, Math.round(d.profitability * 0.55)));
      } else if (d.marketTrust >= 10 && d.liquidity >= 0) {
        // Winning market trust / credibility requires cash outlay or slower short-term profit
        if (d.profitability <= 5) {
          d.liquidity = -Math.max(minCon, 8);
        } else {
          d.risk = Math.max(d.risk, 8);
        }
      } else if (d.risk <= -8) {
        // De-risking aggressively sacrifices short-term margin or cash
        d.profitability = Math.min(d.profitability, -Math.max(minCon, 8));
      } else {
        // Fallback: modest cash outlay or risk bump
        if (d.liquidity <= 0) {
          d.liquidity = Math.min(d.liquidity, -minCon);
        } else {
          d.risk = Math.max(d.risk, minCon);
        }
      }
    }
  }

  // Step 2: Eliminate 3-positive-metric windfalls where net gain is still too inflated
  let guard = 0;
  while (netValue(d) > maxNet && guard < 25) {
    guard++;
    // Identify the largest positive improvement and trim it by 2 (preserving direction)
    const gains: { key: keyof MetricDelta; mag: number }[] = [
      { key: 'liquidity' as const, mag: d.liquidity > 2 ? d.liquidity : 0 },
      { key: 'profitability' as const, mag: d.profitability > 2 ? d.profitability : 0 },
      { key: 'marketTrust' as const, mag: d.marketTrust > 2 ? d.marketTrust : 0 },
      { key: 'risk' as const, mag: d.risk < -2 ? -d.risk : 0 },
    ].sort((a, b) => b.mag - a.mag);

    const top = gains[0];
    if (top.mag > 4) {
      if (top.key === 'risk') {
        d.risk += 2;
      } else {
        d[top.key] -= 2;
      }
    } else {
      // Otherwise deepen the smallest existing downside by 2
      if (d.liquidity < 0) d.liquidity -= 2;
      else if (d.profitability < 0) d.profitability -= 2;
      else if (d.risk > 0) d.risk += 2;
      else d.marketTrust -= 2;
    }
  }

  return d;
}

function rebalanceChoice(
  choice: DecisionChoice,
  kind: 'core' | 'pool',
  isStarter: boolean
): DecisionChoice {
  return {
    ...choice,
    effects: enforceTradeOff(choice.effects, kind, isStarter),
  };
}

function rebalanceStance(
  stance: QuarterlyStance,
  isStarter: boolean
): QuarterlyStance {
  const nextBonus = stance.modifier.nextQuarterBonus
    ? Object.fromEntries(
        Object.entries(stance.modifier.nextQuarterBonus).map(([k, v]) => {
          if (typeof v !== 'number') return [k, v];
          const capped = v > 0 ? Math.min(3, v) : Math.max(-3, v);
          return [k, capped];
        })
      )
    : undefined;

  return {
    ...stance,
    effects: enforceTradeOff(stance.effects, 'stance', isStarter),
    modifier: {
      ...stance.modifier,
      nextQuarterBonus: nextBonus,
    },
  };
}

function transformSingleScenario(scenario: Scenario): Scenario {
  const isStarter = scenario.quarters.length <= 4;

  const extraFlagsNeeded: Record<string, FlagMeta> = {};

  const quarters: QuarterDefinition[] = scenario.quarters.map((q) => ({
    ...q,
    coreEvents: q.coreEvents.map((ev) => {
      const appended = ALL_EXTRA_CHOICES[ev.id] ?? [];
      const existingIds = new Set(ev.choices.map((c) => c.id));
      const newChoices = appended.filter((c) => !existingIds.has(c.id));
      const merged = [...ev.choices, ...newChoices].map((c) => {
        if (c.addFlags) {
          for (const f of c.addFlags) {
            if (!scenario.flagDirectory[f] && ALL_EXTRA_FLAGS[f]) {
              extraFlagsNeeded[f] = ALL_EXTRA_FLAGS[f];
            }
          }
        }
        return rebalanceChoice(c, 'core', isStarter);
      });

      return {
        ...ev,
        choices: merged,
      };
    }),
  }));

  const eventPool: DynamicPoolEvent[] = scenario.eventPool.map((pe) => ({
    ...pe,
    choices: pe.choices.map((c) => rebalanceChoice(c, 'pool', isStarter)),
  }));

  const quarterlyStances: QuarterlyStance[] = scenario.quarterlyStances.map(
    (st) => rebalanceStance(st, isStarter)
  );

  return {
    ...scenario,
    quarters,
    eventPool,
    quarterlyStances,
    flagDirectory: {
      ...scenario.flagDirectory,
      ...extraFlagsNeeded,
    },
  };
}

/**
 * Applies the complete 4-choice expansion and strict economic trade-off
 * rebalancing to a scenario (including nested 1929 `countryVariants`).
 */
export function applyBalanceAndFourChoices(scenario: Scenario): Scenario {
  if (scenario.countryVariants && scenario.countryVariants.length > 0) {
    const transformedVariants = scenario.countryVariants.map(
      transformSingleScenario
    );
    return {
      ...scenario,
      quarters: transformedVariants[0].quarters,
      eventPool: transformedVariants.flatMap((v) => v.eventPool),
      quarterlyStances: transformedVariants[0].quarterlyStances,
      countryVariants: transformedVariants,
    };
  }
  return transformSingleScenario(scenario);
}
