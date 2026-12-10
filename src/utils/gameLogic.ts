import type {
  BilingualText,
  CoreEvent,
  DecisionChoice,
  DynamicPoolEvent,
  ExecutiveArchetype,
  FlagConsequence,
  LanguageMode,
  MacroIndicatorDef,
  MacroLedgerDelta,
  MacroLedgerState,
  MetricDelta,
  MetricKey,
  MetricLabelMeta,
  MetricsState,
  PoolTriggerCondition,
  QuarterDefinition,
  QuarterlyStance,
  SavedScenarioProgress,
  Scenario,
  SecondaryLanguage,
} from '../types/simulator';

export const STORAGE_KEYS = {
  LEARNED_TERMS: 'fincase_learned_terms_v2',
  PROGRESS: 'fincase_scenario_progress_v2',
  LANGUAGE: 'fincase_language_mode_v2',
  DUAL_SECONDARY: 'fincase_dual_secondary_v1',
} as const;

export function pickText(
  text: BilingualText,
  language: LanguageMode,
  dualSecondary: SecondaryLanguage = 'tr'
): string {
  if (language === 'en') return text.en;
  if (language === 'tr') return text.tr;
  if (language === 'az') return text.az ?? text.tr;
  return dualSecondary === 'az' ? (text.az ?? text.tr) : text.tr;
}

export function pickUi(
  language: LanguageMode,
  en: string,
  tr: string,
  az: string,
  dualSecondary: SecondaryLanguage = 'tr'
): string {
  if (language === 'en') return en;
  if (language === 'tr') return tr;
  if (language === 'az') return az;
  // In dual mode, keep concise UI labels clean (EN primary)
  return dualSecondary === 'az' ? en : en;
}

export function pickMetricLabel(
  meta: MetricLabelMeta,
  language: LanguageMode
): string {
  if (language === 'tr') return meta.tr;
  if (language === 'az') return meta.az ?? meta.tr;
  return meta.en;
}

export function pickMetricSubLabel(
  meta: MetricLabelMeta,
  language: LanguageMode,
  dualSecondary: SecondaryLanguage
): string | null {
  if (language !== 'dual') return null;
  return dualSecondary === 'az' ? (meta.az ?? meta.tr) : meta.tr;
}

export function pickMetricShort(
  meta: MetricLabelMeta,
  language: LanguageMode
): string {
  if (language === 'tr') return meta.shortTr;
  if (language === 'az') return meta.shortAz ?? meta.shortTr;
  return meta.shortEn;
}

export function clampMetric(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

export interface DiminishingDeltaResult {
  nextMetrics: MetricsState;
  realizedDelta: MetricDelta;
  diminishedKeys: MetricKey[];
}

/**
 * Applies a metric delta with strict diminishing returns at elite thresholds:
 * - Positive gauges (liquidity, profitability, marketTrust): gains above 80 are halved (`Math.ceil(delta * 0.5)`).
 * - Inverted gauge (risk): risk reductions below 20 are halved (`-Math.ceil(Math.abs(delta) * 0.5)`).
 */
export function applyMetricDeltaWithDiminishing(
  current: MetricsState,
  delta: MetricDelta
): DiminishingDeltaResult {
  const diminishedKeys: MetricKey[] = [];
  const realizedDelta: MetricDelta = { ...delta };

  (['liquidity', 'profitability', 'marketTrust'] as const).forEach((key) => {
    if (current[key] > 80 && delta[key] > 0) {
      const reduced = Math.ceil(delta[key] * 0.5);
      if (reduced < delta[key]) diminishedKeys.push(key);
      realizedDelta[key] = reduced;
    }
  });

  if (current.risk < 20 && delta.risk < 0) {
    const reduced = -Math.ceil(Math.abs(delta.risk) * 0.5);
    if (reduced > delta.risk) diminishedKeys.push('risk');
    realizedDelta.risk = reduced;
  }

  const nextMetrics: MetricsState = {
    liquidity: clampMetric(current.liquidity + realizedDelta.liquidity),
    profitability: clampMetric(current.profitability + realizedDelta.profitability),
    marketTrust: clampMetric(current.marketTrust + realizedDelta.marketTrust),
    risk: clampMetric(current.risk + realizedDelta.risk),
  };

  return { nextMetrics, realizedDelta, diminishedKeys };
}

export function applyMetricDelta(
  current: MetricsState,
  delta: MetricDelta
): MetricsState {
  return applyMetricDeltaWithDiminishing(current, delta).nextMetrics;
}

/**
 * Computes realistic natural quarterly macro friction (overhead, inflation drag, and active warning-flag risk)
 * applied at every quarter transition (`quarterIndex > 0`) so players cannot coast passively to 100.
 */
export function computeQuarterlyMacroDrag(
  scenario: Scenario,
  storyFlags: string[]
): FlagConsequence {
  const isStarter = scenario.quarters.length <= 4;
  const warningFlagsCount = storyFlags.filter(
    (f) => scenario.flagDirectory[f]?.tone === 'warning'
  ).length;
  const extraRisk = Math.min(3, warningFlagsCount);
  const extraCashDrag = warningFlagsCount >= 2 ? -1 : 0;

  const effects: MetricDelta = isStarter
    ? {
        liquidity: -2 + extraCashDrag,
        profitability: -1,
        marketTrust: 0,
        risk: 2 + extraRisk,
      }
    : {
        liquidity: -2 + extraCashDrag,
        profitability: -2,
        marketTrust: 0,
        risk: 2 + extraRisk,
      };

  const flagNoteEn =
    warningFlagsCount > 0
      ? ` Active risk flags (${warningFlagsCount}) add +${extraRisk} structural drag.`
      : '';
  const flagNoteTr =
    warningFlagsCount > 0
      ? ` Aktif risk bayrakları (${warningFlagsCount}) +${extraRisk} ek yapısal baskı oluşturuyor.`
      : '';
  const flagNoteAz =
    warningFlagsCount > 0
      ? ` Aktiv risk bayraqları (${warningFlagsCount}) +${extraRisk} əlavə təzyiq yaradır.`
      : '';

  return {
    id: 'quarterly-macro-friction',
    requiredFlag: '__macro_drag__',
    tone: 'warning',
    title: {
      en: 'Quarterly Overhead & Inflation Drag',
      tr: 'Çeyreklik Sabit Gider ve Enflasyon Baskısı',
      az: 'Rüblük Sabit Xərc və İnflyasiya Təzyiqi',
    },
    description: {
      en: `Macro friction, recurring overhead, and inflation naturally erode idle margins and raise baseline exposure each quarter.${flagNoteEn}`,
      tr: `Makro sürtünme, sabit işletme giderleri ve enflasyon her çeyrek atıl marjları aşındırır ve temel riski yukarı iter.${flagNoteTr}`,
      az: `Makro sürtünmə, daimi xərclər və inflyasiya hər rüb marjaları aşındırır və baza riskini artırır.${flagNoteAz}`,
    },
    effects,
  };
}

/**
 * Deterministic seeded Fisher-Yates shuffle for event choices (Core & Event Pool).
 * Never returns the exact hardcoded `[0, 1, 2, ...]` order (anti-spam), and reassigns
 * visual button letters `A`, `B`, `C`, `D` sequentially after shuffling.
 */
export function shuffleChoicesForEvent(
  choices: DecisionChoice[],
  eventId: string,
  runSeed: number
): DecisionChoice[] {
  if (choices.length <= 1) return choices;

  // FNV-1a 32-bit hash of eventId + runSeed
  const key = `${eventId}::${runSeed}`;
  let h = 2166136261 >>> 0;
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }

  // Mulberry32 PRNG
  let state = (h ^ (runSeed >>> 0)) >>> 0;
  const nextRand = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const shuffled = choices.map((c) => ({ ...c }));
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    const tmp = shuffled[i];
    shuffled[i] = shuffled[j];
    shuffled[j] = tmp;
  }

  // Guarantee choices never appear in exact hardcoded [0, 1, 2, ...] array order
  const isIdentity = shuffled.every((c, idx) => c.id === choices[idx].id);
  if (isIdentity && shuffled.length >= 2) {
    const swapIdx = 1 + (h % (shuffled.length - 1));
    const tmp = shuffled[0];
    shuffled[0] = shuffled[swapIdx];
    shuffled[swapIdx] = tmp;
  }

  const displayLabels = ['A', 'B', 'C', 'D', 'E'];
  return shuffled.map((choice, idx) => ({
    ...choice,
    label: displayLabels[idx] ?? choice.label,
  }));
}

export function combineMetricDeltas(
  a: MetricDelta,
  b?: Partial<MetricDelta>
): MetricDelta {
  if (!b) return { ...a };
  return {
    liquidity: a.liquidity + (b.liquidity ?? 0),
    profitability: a.profitability + (b.profitability ?? 0),
    marketTrust: a.marketTrust + (b.marketTrust ?? 0),
    risk: a.risk + (b.risk ?? 0),
  };
}

export function applyMacroDelta(
  current: MacroLedgerState,
  delta?: MacroLedgerDelta,
  baseline?: Record<string, number>,
  indicators?: MacroIndicatorDef[]
): MacroLedgerState {
  const next: MacroLedgerState = { ...current };
  const indicatorMap = new Map((indicators ?? []).map((i) => [i.key, i]));

  if (baseline) {
    for (const [k, v] of Object.entries(baseline)) {
      next[k] = v;
    }
  }

  if (delta) {
    for (const [k, dv] of Object.entries(delta)) {
      const baseVal = next[k] ?? 0;
      const def = indicatorMap.get(k);
      let updated = baseVal + dv;
      if (def?.min !== undefined) updated = Math.max(def.min, updated);
      if (def?.max !== undefined) updated = Math.min(def.max, updated);
      const decimals = def?.decimals ?? 2;
      next[k] = Number(updated.toFixed(decimals));
    }
  }

  return next;
}

export function formatMacroValue(
  def: MacroIndicatorDef,
  value: number | undefined,
  language: LanguageMode,
  dualSecondary: SecondaryLanguage = 'tr'
): string {
  const num = value ?? 0;
  const decimals = def.decimals ?? 1;
  const formattedNum =
    def.colorRule === 'signed' && num > 0
      ? `+${num.toFixed(decimals)}`
      : num.toFixed(decimals);
  const prefix = def.prefix ?? '';
  const suffix = def.suffix
    ? language === 'tr'
      ? def.suffix.tr
      : language === 'az'
        ? (def.suffix.az ?? def.suffix.tr)
        : language === 'dual' && dualSecondary === 'az'
          ? def.suffix.en
          : def.suffix.en
    : '';
  return `${prefix}${formattedNum}${suffix}`;
}

export function applyFlagUpdates(
  currentFlags: string[],
  addFlags?: string[],
  removeFlags?: string[]
): string[] {
  const set = new Set(currentFlags);
  if (removeFlags) {
    for (const f of removeFlags) set.delete(f);
  }
  if (addFlags) {
    for (const f of addFlags) set.add(f);
  }
  return Array.from(set);
}

/**
 * Selects the appropriate Core Event for a quarter based on active storyFlags.
 * Prefers a flag-matched event over a generic fallback event.
 */
export function selectCoreEventForQuarter(
  quarter: QuarterDefinition,
  storyFlags: string[]
): CoreEvent {
  const flagSet = new Set(storyFlags);

  // First try events with an explicit requiredFlag or requiredAnyFlags that matches
  const specificMatch = quarter.coreEvents.find((ev) => {
    const hasSpecificGate = Boolean(
      ev.requiredFlag || (ev.requiredAnyFlags && ev.requiredAnyFlags.length > 0)
    );
    if (!hasSpecificGate) return false;
    if (ev.requiredFlag && !flagSet.has(ev.requiredFlag)) return false;
    if (
      ev.requiredAnyFlags &&
      ev.requiredAnyFlags.length > 0 &&
      !ev.requiredAnyFlags.some((f) => flagSet.has(f))
    ) {
      return false;
    }
    if (ev.forbiddenFlag && flagSet.has(ev.forbiddenFlag)) return false;
    return true;
  });

  if (specificMatch) return specificMatch;

  // Otherwise pick the first eligible default event
  const eligible = quarter.coreEvents.find((ev) => {
    if (ev.requiredFlag && !flagSet.has(ev.requiredFlag)) return false;
    if (
      ev.requiredAnyFlags &&
      ev.requiredAnyFlags.length > 0 &&
      !ev.requiredAnyFlags.some((f) => flagSet.has(f))
    ) {
      return false;
    }
    if (ev.forbiddenFlag && flagSet.has(ev.forbiddenFlag)) return false;
    return true;
  });

  return eligible ?? quarter.coreEvents[0];
}

/**
 * Returns any automatic FlagConsequences on a core event whose requiredFlag is active.
 */
export function getTriggeredConsequences(
  coreEvent: CoreEvent,
  storyFlags: string[]
): FlagConsequence[] {
  if (!coreEvent.flagConsequences || coreEvent.flagConsequences.length === 0) {
    return [];
  }
  const flagSet = new Set(storyFlags);
  return coreEvent.flagConsequences.filter((c) => flagSet.has(c.requiredFlag));
}

function matchesPoolCondition(
  condition: PoolTriggerCondition,
  metrics: MetricsState,
  flagSet: Set<string>
): boolean {
  if (condition.type === 'default') return true;
  if (condition.type === 'flag') return flagSet.has(condition.requiredFlag);

  const val = metrics[condition.metric];
  switch (condition.operator) {
    case '<':
      return val < condition.value;
    case '>':
      return val > condition.value;
    case '<=':
      return val <= condition.value;
    case '>=':
      return val >= condition.value;
  }
}

/**
 * Draws the next Dynamic Market Shock from the scenario's eventPool:
 * 1. Prioritizes unused conditional events matching current metrics/flags (sorted by priority desc).
 * 2. Falls back to unused 'default' macro events.
 * 3. If all eligible events have been used (e.g. deep into Year 3), recycles the pool gracefully.
 */
export function drawDynamicPoolEvent(
  scenario: Scenario,
  metrics: MetricsState,
  storyFlags: string[],
  usedPoolEventIds: string[]
): { event: DynamicPoolEvent | null; resetPool: boolean } {
  if (scenario.eventPool.length === 0) {
    return { event: null, resetPool: false };
  }

  const flagSet = new Set(storyFlags);
  const usedSet = new Set(usedPoolEventIds);

  const isEligible = (ev: DynamicPoolEvent, ignoreUsed: boolean) => {
    if (!ignoreUsed && usedSet.has(ev.id)) return false;
    if (ev.requiredFlag && !flagSet.has(ev.requiredFlag)) return false;
    if (ev.forbiddenFlag && flagSet.has(ev.forbiddenFlag)) return false;
    return matchesPoolCondition(ev.triggerCondition, metrics, flagSet);
  };

  // Pass 1: Unused conditional events first (non-default), highest priority first
  const unusedConditional = scenario.eventPool
    .filter((ev) => ev.triggerCondition.type !== 'default' && isEligible(ev, false))
    .sort((a, b) => b.priority - a.priority);

  if (unusedConditional.length > 0) {
    return { event: unusedConditional[0], resetPool: false };
  }

  // Pass 2: Unused default macro events
  const unusedDefault = scenario.eventPool
    .filter((ev) => ev.triggerCondition.type === 'default' && isEligible(ev, false))
    .sort((a, b) => b.priority - a.priority);

  if (unusedDefault.length > 0) {
    return { event: unusedDefault[0], resetPool: false };
  }

  // Pass 3: Pool exhausted — recycle eligible events cleanly
  const recycledConditional = scenario.eventPool
    .filter((ev) => ev.triggerCondition.type !== 'default' && isEligible(ev, true))
    .sort((a, b) => b.priority - a.priority);

  if (recycledConditional.length > 0) {
    return { event: recycledConditional[0], resetPool: true };
  }

  const recycledDefault = scenario.eventPool
    .filter((ev) => ev.triggerCondition.type === 'default' && isEligible(ev, true))
    .sort((a, b) => b.priority - a.priority);

  return { event: recycledDefault[0] ?? null, resetPool: true };
}

export function formatTriggerConditionLabel(
  condition: PoolTriggerCondition,
  language: LanguageMode,
  requiredFlag?: string,
  metricLabels?: Record<MetricKey, MetricLabelMeta>
): string {
  const flagSuffix = requiredFlag ? ` · ${requiredFlag}` : '';
  if (condition.type === 'default') {
    const base =
      language === 'tr'
        ? 'MAKRO OLAY'
        : language === 'az'
          ? 'MAKRO HADİSƏ'
          : 'MACRO EVENT';
    return `${base}${flagSuffix}`;
  }
  if (condition.type === 'flag') {
    return `${condition.requiredFlag}`;
  }
  const fallbackNames: Record<MetricKey, { en: string; tr: string; az: string }> = {
    liquidity: { en: 'LIQUIDITY', tr: 'NAKİT AKIŞI', az: 'LİKVİDLİK' },
    profitability: { en: 'PROFITABILITY', tr: 'KÂRLILIK', az: 'MƏNFƏƏTLİLİK' },
    marketTrust: { en: 'MARKET TRUST', tr: 'PİYASA GÜVENİ', az: 'BAZAR İNAMI' },
    risk: { en: 'RISK', tr: 'RİSK', az: 'RİSK' },
  };
  const custom = metricLabels?.[condition.metric];
  const label = (
    language === 'tr'
      ? custom?.tr ?? fallbackNames[condition.metric].tr
      : language === 'az'
        ? custom?.az ?? custom?.tr ?? fallbackNames[condition.metric].az
        : custom?.en ?? fallbackNames[condition.metric].en
  ).toUpperCase();
  return `${label} ${condition.operator} ${condition.value}${flagSuffix}`;
}

export function findActiveStance(
  scenario: Scenario,
  stanceId: string | null
): QuarterlyStance | null {
  if (!stanceId) return null;
  return scenario.quarterlyStances.find((s) => s.id === stanceId) ?? null;
}

/**
 * Returns the triggered fail metric if any boundary is hit:
 * - liquidity <= 0
 * - profitability <= 0
 * - marketTrust <= 0
 * - risk >= 100
 */
export function detectFailState(metrics: MetricsState): MetricKey | null {
  if (metrics.liquidity <= 0) return 'liquidity';
  if (metrics.risk >= 100) return 'risk';
  if (metrics.profitability <= 0) return 'profitability';
  if (metrics.marketTrust <= 0) return 'marketTrust';
  return null;
}

/**
 * Composite CFO resilience score (0 to 100)
 */
export function calculateExecutiveScore(metrics: MetricsState): number {
  const weighted =
    metrics.liquidity * 0.28 +
    metrics.profitability * 0.25 +
    metrics.marketTrust * 0.25 +
    (100 - metrics.risk) * 0.22;
  return clampMetric(weighted);
}

export interface SmeSecondaryStatus {
  bankStanding: 'restricted' | 'standard' | 'prime';
  reputation: 'strained' | 'respected' | 'leader';
}

export function computeSmeSecondaryStatus(
  metrics: MetricsState
): SmeSecondaryStatus {
  const bankStanding: SmeSecondaryStatus['bankStanding'] =
    metrics.risk >= 70 || metrics.liquidity < 25
      ? 'restricted'
      : metrics.liquidity >= 60 && metrics.risk <= 35
        ? 'prime'
        : 'standard';

  const reputation: SmeSecondaryStatus['reputation'] =
    metrics.marketTrust < 35
      ? 'strained'
      : metrics.marketTrust >= 70
        ? 'leader'
        : 'respected';

  return { bankStanding, reputation };
}

/**
 * Classifies the player's leadership profile from final metrics & scenario archetype profile.
 */
export function determineExecutiveArchetype(
  metrics: MetricsState,
  profile:
    | 'dutch-merchant'
    | 'cfo'
    | 'mpc'
    | 'medieval'
    | 'sme'
    | 'depression-usa'
    | 'depression-turkey'
    | 'depression-germany'
    | 'depression-ussr' = 'cfo',
  storyFlags: string[] = []
): ExecutiveArchetype {
  const { liquidity, profitability, marketTrust, risk } = metrics;

  if (profile === 'dutch-merchant') {
    const flagSet = new Set(storyFlags);
    if (
      liquidity >= 55 &&
      profitability >= 60 &&
      risk <= 35 &&
      (flagSet.has('locked_profit') || flagSet.has('bought_distressed_spice'))
    ) {
      return {
        id: 'master-of-golden-exchange',
        badge: 'GOLDEN AGE MAGNATE',
        accentColor: 'emerald',
        title: {
          en: 'Master of the Amsterdam Exchange',
          tr: 'Amsterdam Borsasının Ustası',
          az: 'Amsterdam Birjasının Ustası',
        },
        summary: {
          en: 'You paired real spice commerce with cool-headed profit taking before the February 1637 Haarlem crash—turning Europe’s wildest bubble into lasting Golden Age wealth.',
          tr: 'Reel baharat ticaretini Şubat 1637 Haarlem çöküşü öncesi soğukkanlı kâr realizasyonuyla birleştirerek Avrupa’nın ilk büyük balonunu kalıcı Altın Çağ servetine çevirdiniz.',
          az: 'Real ədviyyat ticarətini 1637 Haarlem çöküşündən əvvəl soyuqqanlı mənfəət reallaşdırması ilə birləşdirib Qızıl Dövr sərvəti qurdunuz.',
        },
      };
    }
    if (flagSet.has('spice_diversified') || (liquidity >= 60 && risk <= 40)) {
      return {
        id: 'prudent-spice-merchant',
        badge: 'VOC SPICE PATRICIAN',
        accentColor: 'sky',
        title: {
          en: 'Prudent VOC Spice Merchant',
          tr: 'İhtiyatlı VOC Baharat Tüccarı',
          az: 'Ehtiyatlı VOC Ədviyyat Taciri',
        },
        summary: {
          en: 'While Amsterdam taverns lost their minds over striped flower bulbs, you anchored your capital in real ships, insurance, and Bank of Amsterdam silver.',
          tr: 'Meyhaneler desenli lale soğanları için aklını yitirirken siz sermayenizi gerçek gemilere, deniz sigortasına ve Amsterdam Bankası gümüşüne demirlediniz.',
          az: 'Meyxanalar lələ soğanlarına görə ağlını itirərkən siz kapitalınızı real gəmilərə, sığortaya və bank gümüşünə yatırdınız.',
        },
      };
    }
    if (flagSet.has('doubled_leverage') || risk >= 55) {
      return {
        id: 'tulip-bubble-daredevil',
        badge: 'TULIP SPECULATOR',
        accentColor: 'amber',
        title: {
          en: 'Tulip Mania Daredevil',
          tr: 'Lale Çılgınlığı Spekülatörü',
          az: 'Lələ Ajiotajı Spekulyantı',
        },
        summary: {
          en: 'You rode leveraged tulip contracts right into the eye of the Haarlem storm and lived to tell the tale—learning firsthand how rapidly margin magnifies crash risk.',
          tr: 'Kaldıraçlı lale kontratlarıyla Haarlem fırtınasının tam ortasına dalıp ayakta kaldınız; marjin kaldıracının çöküş riskini nasıl büyüttüğünü yaşayarak gördünüz.',
          az: 'Marjalı lələ müqavilələri ilə Haarlem fırtınasının içinə girib sağ çıxdınız və kaldıracın riskini canlı gördünüz.',
        },
      };
    }
    return {
      id: 'golden-age-survivor',
      badge: 'STEADY KOOPMAN',
      accentColor: 'sky',
      title: {
        en: 'Resilient Golden Age Merchant',
        tr: 'Dayanıklı Altın Çağ Tüccarı',
        az: 'Dayanıqlı Qızıl Dövr Taciri',
      },
      summary: {
        en: 'You navigated Amsterdam’s winter futures frenzy and the 1637 settlement pragmatically, keeping your counting-house solvent and respected along Herengracht.',
        tr: 'Amsterdam’ın kış vadeli işlem hummasını ve 1637 uzlaşmasını pragmatik biçimde aşarak ticaret evinizi Herengracht’ta ayakta ve saygın tuttunuz.',
        az: 'Amsterdamın qış fyuçers ajiotajını və 1637 razılaşmasını praqmatik aşaraq ticarət evinizi salamat saxladınız.',
      },
    };
  }

  if (profile === 'depression-usa') {
    const flagSet = new Set(storyFlags);
    if (
      (flagSet.has('new_deal_stimulus') || flagSet.has('left_gold_standard')) &&
      profitability >= 55 &&
      risk <= 55
    ) {
      return {
        id: 'architect-of-new-deal',
        badge: 'NEW DEAL ARCHITECT',
        accentColor: 'emerald',
        title: {
          en: 'Architect of the New Deal',
          tr: 'New Deal Mimarı',
          az: 'Yeni Kurs (New Deal) Memarı',
        },
        summary: {
          en: 'You broke the Gold Standard deflationary trap early, backed failing banks with federal deposit guarantees, and deployed Keynesian public works to arrest mass unemployment.',
          tr: 'Altın Standardının deflasyon sarmalını erken kırdınız, mevduat güvencesiyle banka paniklerini durdurdunuz ve Keynesyen kamu yatırımlarıyla işsizliği gerilettiniz.',
          az: 'Qızıl Standartın deflyasiya tələsini erkən qırdınız, əmanət sığortası ilə bank panikasını dayandırdınız və Keynsçi stimulla işsizliyi azaltdınız.',
        },
      };
    }
    if (flagSet.has('gold_orthodox') && risk >= 60) {
      return {
        id: 'orthodox-liquidationist',
        badge: 'GOLD STANDARD ORTHODOX',
        accentColor: 'rose',
        title: {
          en: 'Orthodox Gold-Standard Liquidationist',
          tr: 'Ortodoks Altın Standardı Savunucusu',
          az: 'Ortodoks Qızıl Standart Müdafiəçisi',
        },
        summary: {
          en: 'You defended the Gold Standard and balanced budgets at all costs—preserving dollar gold parity while deepening deflation, bank runs, and breadlines across America.',
          tr: 'Altın Standardını ve denk bütçeyi her pahaya savundunuz; doların altın çıpasını korurken deflasyonu, banka iflaslarını ve işsizlik kuyruklarını derinleştirdiniz.',
          az: 'Qızıl Standartı və büdcə qənaətini hər nə bahasına olursa qorudunuz; lakin deflyasiya, bank panikası və işsizlik kəskin dərinləşdi.',
        },
      };
    }
    return {
      id: 'pragmatic-federal-stabilizer',
      badge: 'CRISIS STABILIZER',
      accentColor: 'sky',
      title: {
        en: 'Pragmatic Federal Stabilizer',
        tr: 'Pragmatik Federal İstikrar Mimarı',
        az: 'Praqmatik Federal Sabitləşdirici',
      },
      summary: {
        en: 'You guided Washington across Black Tuesday, Smoot-Hawley trade friction, and banking panics—laying pragmatic monetary and fiscal foundations for recovery.',
        tr: 'Kara Salı, Smoot-Hawley ticaret sürtüşmeleri ve bankacılık panikleri boyunca Washington’ı pragmatik para ve maliye adımlarıyla toparlanma yoluna taşıdınız.',
        az: 'Qara Çərşənbə axşamı, ticarət baryerləri və bank panikaları boyunca Vaşinqtonu praqmatik pul-maliyyə addımları ilə bərpaya çıxardınız.',
      },
    };
  }

  if (profile === 'depression-turkey') {
    const flagSet = new Set(storyFlags);
    if (
      (flagSet.has('founded_tcmb') || flagSet.has('turkish_statism')) &&
      marketTrust >= 60 &&
      risk <= 55
    ) {
      return {
        id: 'pioneer-of-turkish-statism',
        badge: 'REPUBLICAN ARCHITECT',
        accentColor: 'emerald',
        title: {
          en: 'Pioneer of Turkish Statism (Devletçilik)',
          tr: 'Cumhuriyet Devletçiliğinin Öncüsü',
          az: 'Cümhuriyyət Dövlətçiliyinin Öncülü',
        },
        summary: {
          en: 'You secured tariff autonomy, chartered TCMB for monetary sovereignty, rescheduled Ottoman debts, and built Sümerbank factories—shielding the young Republic from global depression.',
          tr: 'Gümrük özerkliğini kullandınız, TCMB’yi kurarak parasal egemenliği sağladınız, Osmanlı borçlarını yapılandırdınız ve Sümerbank fabrikalarıyla genç Cumhuriyeti krizden çıkardınız.',
          az: 'Gömrük müstəqilliyini təmin etdiniz, Mərkəzi Bankı quraraq pul suverenliyini qazandınız və dövlət sənayeləşməsi ilə gənc Cümhuriyyəti qlobal böhrandan qorudunuz.',
        },
      };
    }
    if (liquidity >= 60 && risk <= 45) {
      return {
        id: 'guardian-of-lira-sovereignty',
        badge: 'LIRA SOVEREIGNTY',
        accentColor: 'sky',
        title: {
          en: 'Guardian of Turkish Lira Sovereignty',
          tr: 'Türk Lirası Egemenliğinin Koruyucusu',
          az: 'Türk Lirəsi Suverenliyinin Qoruyucusu',
        },
        summary: {
          en: 'Through capital controls, balanced trade clearing, and cautious external debt diplomacy, you defended gold reserves and kept the Republic solvent through collapsing crop prices.',
          tr: 'Sermaye kontrolleri, kliring ticaret dengesi ve ihtiyatlı dış borç diplomasisiyle altın rezervlerini ve Cumhuriyetin ödeme gücünü korudunuz.',
          az: 'Kapital nəzarəti, balanslı ticarət və ehtiyatlı xarici borc diplomatiyası ilə qızıl ehtiyatlarını və Cümhuriyyətin ödəmə qabiliyyətini qorudunuz.',
        },
      };
    }
    return {
      id: 'anatolian-crisis-steward',
      badge: 'ANATOLIAN STEWARD',
      accentColor: 'amber',
      title: {
        en: 'Anatolian Crisis Steward',
        tr: 'Anadolu Kriz Yöneticisi',
        az: 'Anadolu Böhran İdarəçisi',
      },
      summary: {
        en: 'You navigated collapsing tobacco and wheat prices while balancing rural Ziraat credit relief against scarce hard-currency reserves.',
        tr: 'Çöken tütün ve buğday fiyatlarına karşı kırsal Ziraat Bankası kredi desteği ile kıt döviz rezervleri arasında hassas bir denge kurdunuz.',
        az: 'Düşən tütün və buğda qiymətlərinə qarşı kənd kredit dəstəyi ilə məhdud valyuta ehtiyatları arasında tarazlıq yaratdınız.',
      },
    };
  }

  if (profile === 'depression-germany') {
    const flagSet = new Set(storyFlags);
    if (marketTrust >= 60 && risk <= 55) {
      return {
        id: 'savior-of-weimar-democracy',
        badge: 'WEIMAR DEFENDER',
        accentColor: 'emerald',
        title: {
          en: 'Savior of Weimar Democracy',
          tr: 'Weimar Demokrasisinin Kurtarıcısı',
          az: 'Veymar Demokratiyasının Xilaskarı',
        },
        summary: {
          en: 'Defying history’s bleakest turn, you abandoned self-defeating austerity in time, leveraged the Hoover reparations moratorium, and launched job-creation works that kept extremists out of power.',
          tr: 'Tarihin en karanlık kırılmasını tersine çevirip yıkıcı kemer sıkmayı zamanında bıraktınız; Hoover moratoryumu ve istihdam projeleriyle aşırılıkçıları iktidardan uzak tuttunuz.',
          az: 'Tarixin ən qaranlıq dönəmini dəyişərək dağıdıcı qənaətdən vaxtında imtina etdiniz; təzminat moratoriumu və məşğulluq proqramları ilə ekstremistləri hakimiyyətdən uzaq tutdunuz.',
        },
      };
    }
    if (flagSet.has('bruning_austerity') || risk >= 65) {
      return {
        id: 'austerity-chancellor-edge',
        badge: 'BRINK OF COLLAPSE',
        accentColor: 'rose',
        title: {
          en: 'Austerity Chancellor on the Brink',
          tr: 'Kemer Sıkma Eşiğindeki Bakan',
          az: 'Qənaət Həddindəki Nazir',
        },
        summary: {
          en: 'You survived to late 1932, yet relentless deflationary wage cuts and Article 48 decrees hollowed out parliamentary legitimacy and left street radicalization dangerously high.',
          tr: '1932 sonuna kadar ayakta kaldınız ancak sert ücret kesintileri ve 48. Madde kararnameleri meclis meşruiyetini aşındırıp sokak radikalleşmesini tehlikeli eşiğe taşıdı.',
          az: '1932-ci ilin sonuna qədər qaldınız, lakin sərt maaş kəsintiləri və fövqəladə fərmanlar parlament etimadını zəiflədib ekstremizm riskini yüksək saxladı.',
        },
      };
    }
    return {
      id: 'weimar-crisis-negotiator',
      badge: 'REPARATIONS DIPLOMAT',
      accentColor: 'sky',
      title: {
        en: 'Weimar Crisis Negotiator',
        tr: 'Weimar Kriz Müzakerecisi',
        az: 'Veymar Böhran Danışıqçısı',
      },
      summary: {
        en: 'Caught between sudden American loan recalls and Versailles reparations, you stabilized Danatbank contagion and held the Republic together under extreme pressure.',
        tr: 'Ani Amerikan kredi geri çağırımları ve Versay tazminatları kıskacında Danatbank bulaşıcılığını sınırlayıp Cumhuriyeti ayakta tuttunuz.',
        az: 'Amerika kreditlərinin qəfil geri çəkilməsi və Versal təzminatları arasında bank böhranını cilovlayıb Cümhuriyyəti qorudunuz.',
      },
    };
  }

  if (profile === 'depression-ussr') {
    const flagSet = new Set(storyFlags);
    if (liquidity >= 68 && risk <= 55) {
      return {
        id: 'balanced-gosplan-architect',
        badge: 'PRAGMATIC PLANNER',
        accentColor: 'emerald',
        title: {
          en: 'Pragmatic Gosplan Industrializer',
          tr: 'Pragmatik Gosplan Sanayileşmecisi',
          az: 'Praqmatik Qosplan Sənayeləşdiricisi',
        },
        summary: {
          en: 'You leveraged cheap Western machinery and foreign engineers to build heavy steel and tractor works while pacing grain procurement carefully enough to avert catastrophic famine.',
          tr: 'Ucuz Batı makineleri ve yabancı mühendislerle ağır çelik ve traktör tesisleri kurarken tahıl tedarikini yıkıcı kıtlığı önleyecek ölçüde dengelediniz.',
          az: 'Ucuz Qərb avadanlıqları və xarici mühəndislərlə ağır sənaye qurarkən taxıl tədarükünü kütləvi aclığın qarşısını alacaq səviyyədə tarazlaşdırdınız.',
        },
      };
    }
    if (flagSet.has('forced_collectivization') || risk >= 65) {
      return {
        id: 'iron-industrializer-gosplan',
        badge: 'IRON COMMAND PLANNER',
        accentColor: 'rose',
        title: {
          en: 'Iron Industrializer of Gosplan',
          tr: 'Gosplan’ın Demir Sanayileşmecisi',
          az: 'Qosplanın Dəmir Sənayeləşdiricisi',
        },
        summary: {
          en: 'Steel furnaces at Magnitogorsk roared ahead of quota via ruthless grain exports and forced collectivization—achieving breakneck heavy output at an immense human and agrarian toll.',
          tr: 'Zorunlu kolektifleştirme ve acımasız tahıl ihracatıyla Magnitogorsk çelik fırınlarını kota üstü çalıştırdınız; ancak ağır sanayi hızının bedeli derin kırsal yıkım oldu.',
          az: 'Məcburi kollektivləşmə və sərt taxıl ixracı hesabına ağır sənaye planını artıqlaması ilə yerinə yetirdiniz, lakin bunun kənd təsərrüfatı və insani bədəli çox ağır oldu.',
        },
      };
    }
    return {
      id: 'five-year-plan-commissar',
      badge: 'GOSPLAN STEWARD',
      accentColor: 'amber',
      title: {
        en: 'Five-Year Plan Commissar',
        tr: 'Beş Yıllık Plan Komiseri',
        az: 'Beşillik Plan Komissarı',
      },
      summary: {
        en: 'Insulated from Wall Street’s crash, you managed capital-goods bottlenecks, hard-currency scarcity, and urban rationing across the tumultuous First Five-Year Plan.',
        tr: 'Wall Street çöküşünden yalıtılmış bir planlı ekonomide sermaye malı darboğazlarını, döviz kıtlığını ve kentsel tayınlamayı Birinci Beş Yıllık Plan boyunca yönettiniz.',
        az: 'Wall Street çöküşündən kənarda qalan planlı iqtisadiyyatda avadanlıq darlıqlarını, valyuta qıtlığını və şəhər normalaşdırmasını idarə etdiniz.',
      },
    };
  }

  if (profile === 'sme') {
    const flagSet = new Set(storyFlags);
    if (
      profitability >= 68 &&
      liquidity >= 50 &&
      (flagSet.has('replacement_pricing') || flagSet.has('micro_exporter'))
    ) {
      return {
        id: 'inflation-proof-margin-master',
        badge: 'MARGIN MASTER',
        accentColor: 'emerald',
        title: {
          en: 'Inflation-Proof Margin Master',
          tr: 'Enflasyona Dayanıklı Marj Ustası',
          az: 'İnflyasiyaya Davamlı Marja Ustası',
        },
        summary: {
          en: 'You escaped the nominal-profit illusion with replacement-cost pricing, FX-diversified micro-exports, and crisp unit economics—protecting real capital through steep inflation.',
          tr: 'Yerine koyma fiyatlaması, mikro ihracat döviz geliri ve disiplinli birim ekonomisiyle nominal kâr yanılsamasını aştınız; yüksek enflasyonda reel sermayenizi büyüttünüz.',
          az: 'Əvəzetmə qiymətləndirməsi, mikro-ixrac valyuta gəliri və dəqiq vahid iqtisadiyyatı ilə nominal mənfəət illüziyasını aşdınız; real kapitalınızı qorudunuz.',
        },
      };
    }

    if (marketTrust >= 70 && risk <= 45) {
      return {
        id: 'resilient-anatolian-merchant',
        badge: 'ANATOLIAN STEWARD',
        accentColor: 'emerald',
        title: {
          en: 'Resilient Anatolian Merchant',
          tr: 'Dayanıklı Anadolu Tüccarı',
          az: 'Dayanıqlı Anadolu Taciri',
        },
        summary: {
          en: 'You earned Prime SME standing and deep bazaar reputation—honoring supplier checks, retaining master artisans, and building a trusted regional institution.',
          tr: 'Seçkin KOBİ kredibilitesi ve güçlü çarşı itibarı kazandınız; tedarikçi çeklerini eksiksiz ödeyip ustalarınızı koruyarak kalıcı bir bölgesel marka kurdunuz.',
          az: 'Prime KOB etibarı və güclü bazar nüfuzu qazandınız; təchizatçı öhdəliklərini vaxtında ödəyib ustalarınızı qoruyaraq etibarlı regional brend yaratdınız.',
        },
      };
    }

    if (risk >= 65 || (flagSet.has('second_branch_y2') && liquidity < 40)) {
      return {
        id: 'over-leveraged-expansionist',
        badge: 'HIGH-LEVERAGE FOUNDER',
        accentColor: 'rose',
        title: {
          en: 'Over-Leveraged Expansionist',
          tr: 'Aşırı Kaldıraçlı Büyüme Girişimcisi',
          az: 'Həddən Artıq Borclanmış Genişlənməçi',
        },
        summary: {
          en: 'You chased rapid storefront growth and high-APR loans—scaling revenue impressively while carrying heavy fixed overhead and tight liquidity buffers.',
          tr: 'Hızlı şubeleşme ve yüksek faizli kredilerle cironuzu büyüttünüz; ancak ağır sabit giderler ve dar kasa tamponuyla yüksek borç riski taşıdınız.',
          az: 'Sürətli filial açılışı və yüksək faizli kreditlərlə dövriyyəni artırdınız, lakin ağır sabit xərclər və dar nağd ehtiyatla yüksək borc riski daşıdınız.',
        },
      };
    }

    if (flagSet.has('franchisor') || flagSet.has('micro_exporter')) {
      return {
        id: 'regional-brand-architect',
        badge: 'SCALING FOUNDER',
        accentColor: 'sky',
        title: {
          en: 'Regional Brand Architect',
          tr: 'Bölgesel Marka Mimarı',
          az: 'Regional Brend Memarı',
        },
        summary: {
          en: 'You transformed an İzmir artisanal roastery into a scalable regional powerhouse through disciplined franchising, e-export channels, and smart debt consolidation.',
          tr: 'İzmir’deki zanaat kavurma atölyesini disiplinli franchise, e-ihracat kanalları ve akıllı borç konsolidasyonuyla ölçeklenebilir bir bölgesel markaya dönüştürdünüz.',
          az: 'İzmirdəki sənət emalatxanasını intizamlı françayzinq, e-ixrac və ağıllı borc konsolidasiyası ilə miqyaslanan regional brendə çevirdiniz.',
        },
      };
    }

    return {
      id: 'pragmatic-bazaar-strategist',
      badge: 'PRAGMATIC SME OWNER',
      accentColor: 'amber',
      title: {
        en: 'Pragmatic Bazaar Strategist',
        tr: 'Pragmatik Çarşı Stratejisti',
        az: 'Praqmatik Bazar Strateqi',
      },
      summary: {
        en: 'You steered your workshop across rent hikes, POS blocks, and bounced-check contagion—making calculated cash-flow trade-offs to keep the shutters open and growing.',
        tr: 'Kira şoku, POS blokeleri ve karşılıksız çek dalgası boyunca atölyenizi pragmatik nakit akışı kararlarıyla ayakta tutup büyüttünüz.',
        az: 'İcarə şoku, POS blokları və qarşılıqsız çek dalğası boyunca müəssisənizi praqmatik pul axını qərarları ilə qoruyub böyütdünüz.',
      },
    };
  }

  if (profile === 'medieval') {
    const flagSet = new Set(storyFlags);
    if (
      profitability >= 70 &&
      risk <= 55 &&
      (flagSet.has('chartered_bank') || !flagSet.has('debased_coinage'))
    ) {
      return {
        id: 'architect-of-sound-money',
        badge: 'SOUND MONEY ARCHITECT',
        accentColor: 'emerald',
        title: {
          en: 'Architect of Sound Money',
          tr: 'Sağlam Para Mimarı',
          az: 'Sağlam Pul Memarı',
        },
        summary: {
          en: 'You resisted currency debasement, anchored silver purity, and built credible monetary institutions—turning a bankrupt medieval duchy into a trusted trading powerhouse.',
          tr: 'Sikke tağşişine direndiniz, gümüş ayarını korudunuz ve güvenilir parasal kurumlar kurdunuz; iflas etmiş bir ortaçağ dükalığını güvenilen bir ticaret merkezine dönüştürdünüz.',
          az: 'Sikkə devalvasiyasına müqavimət göstərdiniz, gümüş əyarını qorudunuz və etibarlı pul institutları qurdunuz; müflis hersoqluğu etibarlı ticarət mərkəzinə çevirdiniz.',
        },
      };
    }

    if (
      (flagSet.has('salt_annuities') || flagSet.has('chartered_bank')) &&
      marketTrust >= 65 &&
      liquidity >= 50
    ) {
      return {
        id: 'master-of-sovereign-credit',
        badge: 'SOVEREIGN CREDIT MASTER',
        accentColor: 'sky',
        title: {
          en: 'Master of Sovereign Credit',
          tr: 'Devlet Kredisi Ustası',
          az: 'Suveren Kredit Ustası',
        },
        summary: {
          en: 'Through perpetual annuities, chartered banking, and disciplined bond honoring, you transformed Valenwood from a distressed borrower into Europe’s premier sovereign credit.',
          tr: 'Sürekli yıllık gelir tahvilleri, imtiyazlı bankacılık ve disiplinli borç ödemeleriyle Valenwood’u sıkıntılı bir borçludan Avrupa’nın önde gelen devlet kredisine dönüştürdünüz.',
          az: 'Daimi annuitetlər, imtiyazlı bankçılıq və intizamlı borc ödənişi ilə Valenvudu çətin borcalandan Avropanın aparıcı suveren kreditinə çevirdiniz.',
        },
      };
    }

    if (
      (flagSet.has('guild_monopoly') || flagSet.has('mercantilist_y2')) &&
      liquidity >= 60
    ) {
      return {
        id: 'iron-fisted-mercantilist',
        badge: 'IRON MERCANTILIST',
        accentColor: 'amber',
        title: {
          en: 'Iron-Fisted Mercantilist',
          tr: 'Demir Yumruklu Merkantilist',
          az: 'Dəmir Yumruqlu Merkantilist',
        },
        summary: {
          en: 'You filled the royal vaults with bullion using monopoly charters, state ironworks, and protective tariffs—maximizing short-term treasury gold at the cost of competitive dynamism.',
          tr: 'Tekel beratları, devlet demirhaneleri ve korumacı gümrüklerle kraliyet kasasını altınla doldurdunuz; rekabetçi dinamizmden ödün vererek kısa vadeli hazine stokunu maksimize ettiniz.',
          az: 'İnhisar fərmanları, dövlət dəmirxanaları və qoruyucu rüsumlarla kral xəzinəsini qızılla doldurdunuz; rəqabət dinamizmi hesabına qısamüddətli xəzinə ehtiyatını artırdınız.',
        },
      };
    }

    if (risk >= 65 || (flagSet.has('debased_coinage') && profitability < 50)) {
      return {
        id: 'besieged-vault-survivor',
        badge: 'CRISIS CHANCELLOR',
        accentColor: 'rose',
        title: {
          en: 'Besieged Vault Survivor',
          tr: 'Kuşatma Altında Hayatta Kalan Hazinedar',
          az: 'Mühasirədən Çıxan Xəzinədar',
        },
        summary: {
          en: 'You kept the Duke’s crown intact through siege, famine, and empty chests—yet heavy taxation or debased coinage left deep economic scars across the realm.',
          tr: 'Kuşatma, kıtlık ve boş kasalar boyunca Dük’ün tacını korudunuz; ancak ağır vergiler veya tağşiş edilmiş sikkeler dükalık ekonomisinde derin izler bıraktı.',
          az: 'Mühasirə, aclıq və boş sandıqlar boyunca Hersoqun tacını qorudunuz; lakin ağır vergilər və ya keyfiyyətsiz sikkələr ölkə iqtisadiyyatında dərin izlər buraxdı.',
        },
      };
    }

    return {
      id: 'enlightened-realm-steward',
      badge: 'REALM REFORMER',
      accentColor: 'sky',
      title: {
        en: 'Enlightened Realm Steward',
        tr: 'Aydınlanmacı Hazine Reformcusu',
        az: 'Maarifçi Xəzinə İslahatçısı',
      },
      summary: {
        en: 'You balanced royal solvency, guild diplomacy, and agrarian property rights—guiding the Duchy of Valenwood safely from fiscal collapse into durable commercial prosperity.',
        tr: 'Kraliyet ödeme gücünü, lonca diplomasisini ve tarımsal mülkiyet haklarını dengelediniz; Valenwood Dükalığını mali çöküşten kalıcı ticari refaha güvenle taşıdınız.',
        az: 'Kraliyyət ödəmə qabiliyyətini, gildiya diplomatiyasını və aqrar mülkiyyət hüquqlarını tarazlaşdırdınız; Valenvudu maliyyə çöküşündən davamlı ticarət rifahına çıxardınız.',
      },
    };
  }

  if (profile === 'mpc') {
    const flagSet = new Set(storyFlags);
    if (profitability >= 70 && marketTrust >= 70 && risk <= 65) {
      return {
        id: 'orthodox-inflation-slayer',
        badge: 'VOLCKER-GRADE HAWK',
        accentColor: 'emerald',
        title: {
          en: 'Orthodox Inflation Slayer',
          tr: 'Ortodoks Enflasyon Avcısı',
          az: 'Ortodoks İnflyasiya Ovçusu',
        },
        summary: {
          en: 'You broke entrenched 48% inflation expectations through rules-based tightening, decisive sterilization, and unwavering institutional independence—rebuilding credibility and external reserves.',
          tr: 'Kurala dayalı sıkılaştırma, kararlı sterilizasyon ve sarsılmaz kurumsal bağımsızlıkla %48’e yerleşmiş enflasyon beklentilerini kırdınız; güvenilirliği ve döviz rezervlerini yeniden inşa ettiniz.',
          az: 'Qaydaya əsaslanan sərtləşdirmə, qətiyyətli sterilizasiya və sarsılmaz institusional müstəqilliklə 48%-lik inflyasiya gözləntilərini qırdınız; etimadı və valyuta ehtiyatlarını bərpa etdiniz.',
        },
      };
    }

    if (
      marketTrust <= 45 ||
      (flagSet.has('unorthodox_caps') && profitability < 55) ||
      (flagSet.has('yield_suppression') && marketTrust < 60)
    ) {
      return {
        id: 'unorthodox-policy-experimenter',
        badge: 'HETERODOX POLICY',
        accentColor: 'rose',
        title: {
          en: 'Unorthodox Policy Experimenter',
          tr: 'Alışılmışın Dışında Politika Deneyicisi',
          az: 'Qeyri-Standart Siyasət Təcrübəçisi',
        },
        summary: {
          en: 'You prioritized short-term credit flow and political flexibility via macroprudential caps or yield management—keeping growth afloat briefly while paying a heavy toll in credibility and inflation persistence.',
          tr: 'Makro-ihtiyati kısıtlar veya getiri baskılamasıyla kısa vadeli kredi akışını ve esnekliği önceliklendirdiniz; büyümeyi geçici olarak desteklerken güvenilirlik ve enflasyon katılığında ağır bedel ödediniz.',
          az: 'Makroprudensial məhdudiyyətlər və gəlirlilik tənzimləməsi ilə qısamüddətli kredit axınını önə çəkdiniz; artımı müvəqqəti qoruyarkən etimad və inflyasiya davamlılığında ağır bədəl ödədiniz.',
        },
      };
    }

    if (liquidity >= 65 && marketTrust >= 65 && risk <= 55) {
      return {
        id: 'pragmatic-growth-balancer',
        badge: 'SOFT-LANDING ARCHITECT',
        accentColor: 'sky',
        title: {
          en: 'Pragmatic Growth Balancer',
          tr: 'Pragmatik Büyüme Dengeleyicisi',
          az: 'Praqmatik Artım Balanslaşdırıcısı',
        },
        summary: {
          en: 'You engineered a rare emerging-market soft landing—anchoring disinflation and rebuilding net FX reserves while synchronizing rate cuts carefully to avoid an SME credit collapse.',
          tr: 'Gelişmekte olan piyasalarda nadir görülen bir yumuşak inişi yönettiniz; dezenflasyonu çıpalayıp net rezervleri güçlendirirken KOBİ kredi çöküşünü önlemek için faiz indirimlerini özenle zamanladınız.',
          az: 'İnkişaf etməkdə olan bazarlarda nadir rast gəlinən yumşaq enişi idarə etdiniz; dezinflasiyanı lövbərləyib xalis valyuta ehtiyatlarını gücləndirərkən KOB kredit çöküşünün qarşısını aldınız.',
        },
      };
    }

    if (risk >= 65) {
      return {
        id: 'austere-disinflation-hawk',
        badge: 'HARD-LANDING HAWK',
        accentColor: 'amber',
        title: {
          en: 'Austere Disinflation Hawk',
          tr: 'Sert Dezenflasyon Şahini',
          az: 'Sərt Dezinflasiya Şahini',
        },
        summary: {
          en: 'You crushed inflation inertia without blinking, defending price stability even as unemployment and industrial contraction climbed toward the breaking point.',
          tr: 'İşsizlik ve sanayi daralması kırılma noktasına yaklaşırken bile gözünüzü kırpmadan enflasyon ataletini kırdınız ve fiyat istikrarını savundunuz.',
          az: 'İşsizlik və sənaye daralması kritik həddə yaxınlaşarkən belə inflyasiya ətalətini qətiyyətlə qırdınız və qiymət sabitliyini müdafiə etdiniz.',
        },
      };
    }

    return {
      id: 'stagflation-tightrope-steward',
      badge: 'CRISIS MPC STEWARD',
      accentColor: 'sky',
      title: {
        en: 'Stagflation Tightrope Steward',
        tr: 'Stagflasyon İpinde Denge Yöneticisi',
        az: 'Staqflyasiya İpində Tarazlıq İdarəçisi',
      },
      summary: {
        en: 'You guided the Central Bank across three turbulent years of oil shocks, fiscal dominance, and global rate pivots—keeping the economy solvent and avoiding both hyperinflation and depression.',
        tr: 'Petrol şokları, mali baskınlık ve küresel faiz dönüşleriyle dolu üç çalkantılı yılda Merkez Bankasını hem hiperenflasyondan hem de ağır çöküşten koruyarak dengeyi sürdürdünüz.',
        az: 'Neft şokları, fiskal üstünlük və qlobal faiz dönüşləri ilə dolu üç çətin ildə Mərkəzi Bankı həm hiperinflyasiyadan, həm də dərin çöküşdən qorudunuz.',
      },
    };
  }

  if (risk >= 65 && profitability >= 50) {
    return {
      id: 'aggressive-growth-risk-taker',
      badge: 'HIGH-BETA OPERATOR',
      accentColor: 'amber',
      title: {
        en: 'Aggressive Growth Risk-Taker',
        tr: 'Agresif Büyüme ve Risk Odaklı Lider',
        az: 'Aqressiv Artım və Risk Yönümlü Lider',
      },
      summary: {
        en: 'You prioritized market expansion, margin capture, and bold counter-cyclical moves—accepting elevated balance-sheet risk and tighter cash cushions along the way.',
        tr: 'Pazar genişlemesini, kârlılık fırsatlarını ve cesur döngü karşıtı hamleleri önceliklendirdiniz; bu uğurda daha yüksek bilanço riskini ve daralan nakit tamponlarını göze aldınız.',
        az: 'Bazar genişlənməsini, mənfəət fürsətlərini və cəsur tsikl-əleyhinə addımları önə çəkdiniz; bunun əvəzində daha yüksək balans riskini və daralan nağd ehtiyatları qəbul etdiniz.',
      },
    };
  }

  if (liquidity >= 65 && risk <= 30) {
    return {
      id: 'prudent-liquidity-guardian',
      badge: 'FORTRESS BALANCE SHEET',
      accentColor: 'emerald',
      title: {
        en: 'Prudent Liquidity Guardian',
        tr: 'İhtiyatlı Likidite Koruyucusu',
        az: 'Ehtiyatlı Likvidlik Qoruyucusu',
      },
      summary: {
        en: 'You protected cash flow and solvency above all else—hedging macro shocks, accelerating receivables, and deleveraging ahead of the rate freeze to build an ironclad treasury.',
        tr: 'Nakit akışını ve ödeme gücünü her şeyin önünde tuttunuz; makro şoklara karşı korunma sağlayarak, tahsilatları hızlandırarak ve faiz şoku öncesi borç azaltarak sarsılmaz bir hazine kurdunuz.',
        az: 'Pul axınını və ödəmə qabiliyyətini hər şeydən üstün tutdunuz; makro şokları hedcinq edərək, debitor borcların yığımını sürətləndirərək və borcu azaldaraq möhkəm xəzinə qurdunuz.',
      },
    };
  }

  if (marketTrust >= 70 && liquidity >= 40 && profitability >= 40 && risk <= 55) {
    return {
      id: 'balanced-strategist',
      badge: 'INSTITUTIONAL CFO',
      accentColor: 'sky',
      title: {
        en: 'Balanced Strategist',
        tr: 'Dengeli Stratejist',
        az: 'Tarazlı Strateq',
      },
      summary: {
        en: 'You balanced liquidity defense, commercial relationships, and disciplined capital allocation—earning strong credibility with lenders, clients, and the Board alike.',
        tr: 'Likidite savunması, ticari ilişkiler ve disiplinli sermaye tahsisi arasında güçlü bir denge kurdunuz; bankalar, müşteriler ve Yönetim Kurulu nezdinde yüksek güven kazandınız.',
        az: 'Likvidlik müdafiəsi, kommersiya münasibətləri və intizamlı kapital bölgüsü arasında güclü tarazlıq qurdunuz; banklar, müştərilər və İdarə Heyəti qarşısında yüksək etimad qazandınız.',
      },
    };
  }

  if (risk >= 60 || liquidity <= 30) {
    return {
      id: 'crisis-tightrope-walker',
      badge: 'SURVIVAL TACTICIAN',
      accentColor: 'rose',
      title: {
        en: 'Crisis Tightrope Walker',
        tr: 'Kriz İpinde Yürüyen Taktisyen',
        az: 'Böhran İpində Gəzən Taktik',
      },
      summary: {
        en: 'You made it through the fiscal horizon without triggering default, but narrow liquidity buffers or elevated risk exposure leave little margin for error if macro headwinds persist.',
        tr: 'Temerrüde düşmeden mali dönemi tamamlamayı başardınız; ancak dar likidite tamponu veya yüksek risk maruziyeti, makro rüzgârlar sürerse çok az hata payı bırakıyor.',
        az: 'Defolta düşmədən maliyyə dövrünü başa vurdunuz; lakin dar likvidlik buferi və ya yüksək risk səviyyəsi makro çətinliklər davam edərsə çox az səhv payı buraxır.',
      },
    };
  }

  return {
    id: 'pragmatic-turnaround-cfo',
    badge: 'PRAGMATIC OPERATOR',
    accentColor: 'sky',
    title: {
      en: 'Pragmatic Turnaround CFO',
      tr: 'Pragmatik Dönüşüm CFO’su',
      az: 'Praqmatik Dönüşüm CFO-su',
    },
    summary: {
      en: 'You steered the firm pragmatically through currency volatility, inflation, and tightening—making calculated trade-offs to keep the business solvent and competitive.',
      tr: 'Kur oynaklığı, enflasyon ve parasal sıkılaştırma boyunca şirketi pragmatik biçimde yönettiniz; işletmeyi ayakta ve rekabetçi tutmak için hesaplı ödünleşmeler yaptınız.',
      az: 'Məzənnə dəyişkənliyi, inflyasiya və pul-kredit sərtləşməsi boyunca şirkəti praqmatik idarə etdiniz; biznesi ödəmə qabiliyyətli və rəqabətqabiliyyətli saxlamaq üçün hesablı seçimlər etdiniz.',
    },
  };
}

/**
 * Parses text containing [[term-id|Display Text]] tokens into plain/term segments.
 */
export type TextSegment =
  | { type: 'text'; content: string }
  | { type: 'term'; termId: string; label: string };

export function parseInteractiveText(input: string): TextSegment[] {
  const regex = /\[\[([a-z0-9-]+)\|([^\]]+)\]\]/g;
  const segments: TextSegment[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        type: 'text',
        content: input.slice(lastIndex, match.index),
      });
    }
    segments.push({
      type: 'term',
      termId: match[1],
      label: match[2],
    });
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    segments.push({
      type: 'text',
      content: input.slice(lastIndex),
    });
  }

  return segments;
}

export function loadLearnedTerms(): string[] {
  try {
    const raw =
      localStorage.getItem(STORAGE_KEYS.LEARNED_TERMS) ??
      localStorage.getItem('fincase_learned_terms_v1');
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === 'string')
      : [];
  } catch {
    return [];
  }
}

export function saveLearnedTerms(termIds: string[]): void {
  try {
    localStorage.setItem(
      STORAGE_KEYS.LEARNED_TERMS,
      JSON.stringify(Array.from(new Set(termIds)))
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function loadScenarioProgress(): Record<string, SavedScenarioProgress> {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PROGRESS);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveScenarioProgress(
  progress: Record<string, SavedScenarioProgress>
): void {
  try {
    localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}
