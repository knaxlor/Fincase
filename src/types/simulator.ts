export type LanguageMode = 'en' | 'tr' | 'az' | 'dual';

export type SecondaryLanguage = 'tr' | 'az';

export type AppearanceMode = 'dark' | 'light' | 'colorful';

export type ScenarioThemeId =
  | 'dutch-golden-age'
  | 'corporate-cfo'
  | 'central-bank-mpc'
  | 'medieval-treasury'
  | 'turkish-sme'
  | 'great-depression-1929';

export type DepressionCountryId = 'usa' | 'turkey' | 'germany' | 'ussr';

export interface BilingualText {
  en: string;
  tr: string;
  az?: string;
}

export type MetricKey = 'liquidity' | 'profitability' | 'marketTrust' | 'risk';

export interface MetricsState {
  liquidity: number;
  profitability: number;
  marketTrust: number;
  risk: number;
}

export interface MetricDelta {
  liquidity: number;
  profitability: number;
  marketTrust: number;
  risk: number;
}

export type MacroLedgerState = Record<string, number>;

export type MacroLedgerDelta = Record<string, number>;

export interface MetricLabelMeta {
  en: string;
  tr: string;
  az?: string;
  shortEn: string;
  shortTr: string;
  shortAz?: string;
  collapseHintEn?: string;
  collapseHintTr?: string;
  collapseHintAz?: string;
}

export interface CharacterProfile {
  id: string;
  name: string;
  initials: string;
  role: BilingualText;
  accent: 'emerald' | 'amber' | 'sky' | 'gold' | 'crimson' | 'teal';
}

export interface EventChartPoint {
  label: string | BilingualText;
  value: number;
  secondaryValue?: number;
  highlight?: boolean;
}

export interface EventChartData {
  type: 'line' | 'bar';
  title: BilingualText;
  subtitle?: BilingualText;
  unit?: string;
  primaryLabel?: BilingualText;
  secondaryLabel?: BilingualText;
  thresholdValue?: number;
  thresholdLabel?: BilingualText;
  points: EventChartPoint[];
}

export interface QuarterMetricSnapshot {
  label: string;
  quarterNumber: number;
  metrics: MetricsState;
}

export interface MacroIndicatorDef {
  key: string;
  label: BilingualText;
  shortLabel: BilingualText;
  prefix?: string;
  suffix?: BilingualText;
  decimals?: number;
  /** Optional color rule for value emphasis */
  colorRule?: 'amber' | 'neutral' | 'highBad' | 'signed';
  warnAbove?: number;
  goodBelow?: number;
  min?: number;
  max?: number;
}

export interface GlossaryTerm {
  id: string;
  termEn: string;
  termTr: string;
  termAz?: string;
  category:
    | 'FX & Treasury'
    | 'Corporate Finance'
    | 'Macroeconomics'
    | 'Microeconomics & Pricing'
    | 'Financial Analysis'
    | 'Risk & Credit';
  definitionEn: string;
  definitionTr: string;
  definitionAz?: string;
  businessMeaning: BilingualText;
}

export interface DecisionChoice {
  id: string;
  label: string; // "A", "B", "C"
  title: BilingualText;
  description: BilingualText;
  effects: MetricDelta;
  macroEffects?: MacroLedgerDelta;
  feedback: BilingualText;
  balanceSheetNote: BilingualText;
  termsUsed: string[]; // GlossaryTerm ids
  /** Flags added to player state when this choice is picked */
  addFlags?: string[];
  /** Flags removed from player state when this choice is picked */
  removeFlags?: string[];
  /** Optional gating so certain choices only appear on specific pathways */
  requiredFlag?: string;
  forbiddenFlag?: string;
}

/**
 * Consequence triggered automatically upon entering a core event if a prior
 * story flag is active (e.g., delayed_suppliers -> defective batch penalty).
 */
export interface FlagConsequence {
  id: string;
  requiredFlag: string;
  tone?: 'warning' | 'positive';
  title: BilingualText;
  description: BilingualText;
  effects: MetricDelta;
  macroEffects?: MacroLedgerDelta;
}

export interface CoreEvent {
  id: string;
  speakerId?: string;
  chartData?: EventChartData;
  title: BilingualText;
  situation: BilingualText;
  marketSignal: BilingualText;
  keyTerms: string[];
  choices: DecisionChoice[];
  /** Optional pathway gating for branching story beats */
  requiredFlag?: string;
  requiredAnyFlags?: string[];
  forbiddenFlag?: string;
  /** Optional automatic consequences triggered by active storyFlags */
  flagConsequences?: FlagConsequence[];
}

export interface QuarterDefinition {
  quarterNumber: number; // 1..12
  year: 1 | 2 | 3;
  quarterOfYear: 1 | 2 | 3 | 4;
  label: string; // e.g. "Y1 • Q1"
  theme: BilingualText;
  /** Baseline macro shift entering this quarter (keys match scenario.macroIndicators) */
  macroBaseline: Record<string, number>;
  /** Ordered candidate core events; engine selects matching flag-gated beat */
  coreEvents: CoreEvent[];
  /** Whether to draw a Dynamic Market Shock from eventPool this quarter (default true) */
  triggerDynamicEvent?: boolean;
  /** Whether to show End-of-Quarter Board Allocation stance phase (default true) */
  includeBoardAllocation?: boolean;
}

export type PoolTriggerCondition =
  | { type: 'default' }
  | {
      type: 'metric';
      metric: MetricKey;
      operator: '<' | '>' | '<=' | '>=';
      value: number;
    }
  | {
      type: 'flag';
      requiredFlag: string;
    };

export interface DynamicPoolEvent {
  id: string;
  speakerId?: string;
  chartData?: EventChartData;
  categoryBadge: BilingualText;
  triggerCondition: PoolTriggerCondition;
  /** Optional secondary flag requirement/exclusion */
  requiredFlag?: string;
  forbiddenFlag?: string;
  /** Higher priority triggers first when multiple conditions match */
  priority: number;
  title: BilingualText;
  description: BilingualText;
  marketSignal: BilingualText;
  terms: string[]; // GlossaryTerm ids
  choices: DecisionChoice[];
}

export interface StanceModifier {
  id: string;
  label: BilingualText;
  description: BilingualText;
  /** Passive adjustment applied to choice deltas during the next quarter */
  nextQuarterBonus?: Partial<MetricDelta>;
}

export interface QuarterlyStance {
  id: string;
  code: string;
  title: BilingualText;
  description: BilingualText;
  effects: MetricDelta;
  macroEffects?: MacroLedgerDelta;
  modifier: StanceModifier;
  addFlags?: string[];
}

export interface FailStateMessage {
  metric: MetricKey;
  code: string;
  headline: BilingualText;
  economicReason: BilingualText;
  remediationTip: BilingualText;
}

export interface ExecutiveArchetype {
  id: string;
  title: BilingualText;
  badge: string;
  summary: BilingualText;
  accentColor: 'emerald' | 'amber' | 'sky' | 'rose';
}

export interface InterviewTakeaway {
  topic: BilingualText;
  talkingPoint: BilingualText;
}

export interface FlagMeta {
  label: BilingualText;
  tone: 'positive' | 'warning' | 'neutral';
}

export interface Scenario {
  id: string;
  code: string;
  title: BilingualText;
  subtitle: BilingualText;
  role: BilingualText;
  companyContext: BilingualText;
  difficulty: 'Foundational' | 'Intermediate' | 'Advanced';
  difficultyTr: string;
  difficultyAz?: string;
  /** 1-to-5 metallic coin difficulty rating displayed on Hub & Country Selection cards */
  difficultyLevel: 1 | 2 | 3 | 4 | 5;
  estimatedMinutes: number;
  /** Role-based visual identity theme applied to Hub card & active gameplay */
  themeId: ScenarioThemeId;
  /** Total campaign horizon (e.g., 12 quarters / 3 years) */
  totalHorizonQuarters: number;
  /** Custom labels for the 4 HUD gauges (allows CFO vs. Central Bank MPC metrics) */
  metricLabels: Record<MetricKey, MetricLabelMeta>;
  /** Custom 4-slot Macro Snapshot / Mini-Ledger definitions */
  macroIndicators: MacroIndicatorDef[];
  /** Archetype set & scorecard label */
  archetypeProfile:
    | 'dutch-merchant'
    | 'cfo'
    | 'mpc'
    | 'medieval'
    | 'sme'
    | 'depression-usa'
    | 'depression-turkey'
    | 'depression-germany'
    | 'depression-ussr';
  /** Optional rich pre-game mission briefing shown above player name input */
  briefing?: {
    story: BilingualText;
    startingSituation: BilingualText[];
  };
  /** Optional SME secondary status pills (Bank & POS Standing, Storefront Reputation) */
  enableSmeStatusPills?: boolean;
  /** Optional 25% probabilistic sudden shutdown fail state when Storefront Reputation is Strained */
  probabilisticShutdownFail?: FailStateMessage;
  /** Optional generic probabilistic political/regime collapse rule checked between quarters */
  probabilisticCollapseRule?: {
    riskAbove?: number;
    trustBelow?: number;
    probability: number;
    badgeLabel: BilingualText;
    failMessage: FailStateMessage;
  };
  /** Optional custom role title prefix for {player} personalization (e.g. Economic Advisor, Reichsminister) */
  playerTitlePrefix?: BilingualText;
  /** Multi-country campaign support: parent scenario lists selectable country sub-scenarios */
  countryId?: DepressionCountryId;
  parentScenarioId?: string;
  countryVariants?: Scenario[];
  /** Optional 1929-1933 historical comparison block displayed on Post-Case Scorecard */
  historicalComparison?: BilingualText;
  scoreLabel: BilingualText;
  keyConcepts: string[];
  initialMetrics: MetricsState;
  initialMacro: MacroLedgerState;
  quarters: QuarterDefinition[];
  eventPool: DynamicPoolEvent[];
  quarterlyStances: QuarterlyStance[];
  flagDirectory: Record<string, FlagMeta>;
  characters?: Record<string, CharacterProfile>;
  failStates: Record<MetricKey, FailStateMessage>;
  interviewTakeaways: InterviewTakeaway[];
  /** Tailored case interview talking points surfaced dynamically from active storyFlags */
  flagInterviewTakeaways?: Record<string, InterviewTakeaway>;
}

export type QuarterPhase = 'core' | 'shock' | 'stance';

export interface DecisionHistoryItem {
  id: string;
  quarterNumber: number;
  quarterLabel: string;
  phase: QuarterPhase | 'consequence';
  eventTitle: BilingualText;
  choiceLabel: string;
  choiceTitle: BilingualText;
  effects: MetricDelta;
  metricsAfter: MetricsState;
  flagsAdded?: string[];
}

export interface ActiveRunState {
  countryId?: DepressionCountryId;
  runSeed?: number;
  quarterIndex: number; // index into scenario.quarters
  phase: QuarterPhase;
  metrics: MetricsState;
  macro: MacroLedgerState;
  storyFlags: string[];
  usedPoolEventIds: string[];
  activePoolEventId: string | null;
  activeStanceId: string | null;
  consequenceAppliedForQuarter: number | null;
  triggeredConsequences: FlagConsequence[];
  history: DecisionHistoryItem[];
  metricSnapshots?: QuarterMetricSnapshot[];
  encounteredTerms: string[];
}

export interface SavedScenarioProgress {
  scenarioId: string;
  activeCountryId?: DepressionCountryId;
  completedCount: number;
  bestScore?: number;
  lastArchetypeId?: string;
  lastCompletedAt?: string;
  activeRun?: ActiveRunState;
}
