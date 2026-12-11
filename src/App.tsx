import { useEffect, useMemo, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import type {
  ActiveRunState,
  AppearanceMode,
  DecisionChoice,
  DecisionHistoryItem,
  FailStateMessage,
  FlagConsequence,
  LanguageMode,
  MacroLedgerState,
  MetricDelta,
  MetricKey,
  MetricsState,
  QuarterMetricSnapshot,
  QuarterPhase,
  QuarterlyStance,
  SavedScenarioProgress,
  Scenario,
  SecondaryLanguage,
} from './types/simulator';
import { SCENARIOS } from './data/scenarios';
import {
  STORAGE_KEYS,
  applyFlagUpdates,
  applyMacroDelta,
  applyMetricDelta,
  applyMetricDeltaWithDiminishing,
  calculateExecutiveScore,
  combineMetricDeltas,
  computeQuarterlyMacroDrag,
  computeSmeSecondaryStatus,
  detectFailState,
  determineExecutiveArchetype,
  drawDynamicPoolEvent,
  findActiveStance,
  getTriggeredConsequences,
  loadLearnedTerms,
  loadScenarioProgress,
  saveLearnedTerms,
  saveScenarioProgress,
  selectCoreEventForQuarter,
} from './utils/gameLogic';
import { getRoleTheme } from './utils/themes';
import {
  isSoundMuted,
  playClick,
  playDangerPulse,
  playQuarterAdvance,
  playRoleConfirm,
  playVictoryFanfare,
  setSoundMuted,
} from './utils/soundEngine';
import { TopHeader } from './components/TopHeader';
import { MetricsHud } from './components/MetricsHud';
import { GlossaryDrawer } from './components/GlossaryDrawer';
import { ScenarioHub } from './components/ScenarioHub';
import { CountrySelectionHub } from './components/CountrySelectionHub';
import { ActiveSimulation } from './components/ActiveSimulation';
import { CrisisGameOver } from './components/CrisisGameOver';
import { PostCaseScorecard } from './components/PostCaseScorecard';
import { RoleNameModal } from './components/RoleNameModal';
import { usePlayerName } from './context/PlayerNameContext';

type ViewMode = 'hub' | 'country-select' | 'playing' | 'gameover' | 'scorecard';

function loadInitialLanguage(): LanguageMode {
  try {
    const raw =
      localStorage.getItem(STORAGE_KEYS.LANGUAGE) ??
      localStorage.getItem('fincase_language_mode_v1');
    if (raw === 'en' || raw === 'tr' || raw === 'az' || raw === 'dual') {
      return raw;
    }
  } catch {
    // ignore
  }
  return 'en';
}

function loadInitialDualSecondary(): SecondaryLanguage {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.DUAL_SECONDARY);
    if (raw === 'tr' || raw === 'az') return raw;
  } catch {
    // ignore
  }
  return 'tr';
}

const APPEARANCE_KEY = 'fincase_appearance_mode_v1';

function loadInitialAppearance(): AppearanceMode {
  try {
    const raw = localStorage.getItem(APPEARANCE_KEY);
    if (raw === 'dark' || raw === 'light' || raw === 'colorful') return raw;
  } catch {
    // ignore
  }
  return 'dark';
}

function isAnyMetricInDanger(m: MetricsState): boolean {
  return (
    m.liquidity <= 20 ||
    m.profitability <= 20 ||
    m.marketTrust <= 20 ||
    m.risk >= 80
  );
}

export default function App() {
  const [language, setLanguage] = useState<LanguageMode>(loadInitialLanguage);
  const [dualSecondary, setDualSecondary] = useState<SecondaryLanguage>(
    loadInitialDualSecondary
  );
  const [appearance, setAppearance] = useState<AppearanceMode>(
    loadInitialAppearance
  );
  const [soundMutedState, setSoundMutedState] = useState<boolean>(isSoundMuted);
  const [learnedTermIds, setLearnedTermIds] = useState<string[]>(loadLearnedTerms);
  const [progressMap, setProgressMap] = useState<
    Record<string, SavedScenarioProgress>
  >(loadScenarioProgress);

  // Glossary bottom-sheet / drawer state
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [selectedGlossaryTermId, setSelectedGlossaryTermId] = useState<
    string | null
  >(null);

  // Active simulation state
  const { setTitlePrefix } = usePlayerName();
  const [view, setView] = useState<ViewMode>('hub');
  const [parentHubScenario, setParentHubScenario] = useState<Scenario | null>(
    null
  );
  const [activeScenario, setActiveScenario] = useState<Scenario | null>(null);
  const [pendingStartScenario, setPendingStartScenario] =
    useState<Scenario | null>(null);
  const [runSeed, setRunSeed] = useState<number>(
    () => Math.floor(Math.random() * 1_000_000_000) + 1
  );
  const [quarterIndex, setQuarterIndex] = useState(0);
  const [phase, setPhase] = useState<QuarterPhase>('core');
  const [metrics, setMetrics] = useState<MetricsState>({
    liquidity: 50,
    profitability: 50,
    marketTrust: 50,
    risk: 40,
  });
  const [macro, setMacro] = useState<MacroLedgerState>({});
  const [storyFlags, setStoryFlags] = useState<string[]>([]);
  const [usedPoolEventIds, setUsedPoolEventIds] = useState<string[]>([]);
  const [activePoolEventId, setActivePoolEventId] = useState<string | null>(null);
  const [activeStanceId, setActiveStanceId] = useState<string | null>(null);
  const [triggeredConsequences, setTriggeredConsequences] = useState<
    FlagConsequence[]
  >([]);

  // Turn / Feedback UI state
  const [lastDelta, setLastDelta] = useState<MetricDelta | null>(null);
  const [deltaKey, setDeltaKey] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<DecisionChoice | null>(
    null
  );
  const [selectedStance, setSelectedStance] = useState<QuarterlyStance | null>(
    null
  );
  const [appliedDelta, setAppliedDelta] = useState<MetricDelta | null>(null);
  const [diminishedKeys, setDiminishedKeys] = useState<MetricKey[]>([]);
  const [stanceBonusApplied, setStanceBonusApplied] =
    useState<Partial<MetricDelta> | null>(null);
  const [history, setHistory] = useState<DecisionHistoryItem[]>([]);
  const [metricSnapshots, setMetricSnapshots] = useState<QuarterMetricSnapshot[]>(
    []
  );
  const [encounteredTerms, setEncounteredTerms] = useState<string[]>([]);
  const [failedMetric, setFailedMetric] = useState<MetricKey | null>(null);
  const [customFailInfo, setCustomFailInfo] = useState<FailStateMessage | null>(
    null
  );

  const learnedTermsSet = useMemo(
    () => new Set(learnedTermIds),
    [learnedTermIds]
  );

  // Dynamic role theme based on active scenario (falls back to sleek midnight slate on Hub)
  const activeThemeId =
    view === 'hub'
      ? null
      : view === 'country-select'
        ? parentHubScenario?.themeId ?? null
        : activeScenario?.themeId ?? null;
  const activeTheme = useMemo(
    () => getRoleTheme(activeThemeId, appearance),
    [activeThemeId, appearance]
  );

  useEffect(() => {
    try {
      localStorage.setItem(APPEARANCE_KEY, appearance);
    } catch {
      // ignore
    }
    document.documentElement.dataset.appearance = appearance;
    document.body.style.backgroundColor =
      appearance === 'light'
        ? '#f5f3ee'
        : appearance === 'colorful'
          ? '#1e1b4b'
          : '#0a0e17';
  }, [appearance]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.LANGUAGE, language);
    } catch {
      // ignore
    }
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.DUAL_SECONDARY, dualSecondary);
    } catch {
      // ignore
    }
  }, [dualSecondary]);

  useEffect(() => {
    saveLearnedTerms(learnedTermIds);
  }, [learnedTermIds]);

  useEffect(() => {
    saveScenarioProgress(progressMap);
  }, [progressMap]);

  const handleLanguageChange = (nextMode: LanguageMode) => {
    playClick();
    if (nextMode === 'tr' || nextMode === 'az') {
      setDualSecondary(nextMode);
    }
    setLanguage(nextMode);
  };

  const handleAppearanceChange = (nextMode: AppearanceMode) => {
    playClick();
    setAppearance(nextMode);
  };

  const handleToggleSound = () => {
    const nextMuted = !soundMutedState;
    setSoundMuted(nextMuted);
    setSoundMutedState(nextMuted);
    if (!nextMuted) {
      playClick();
    }
  };

  const markTermLearned = (termId: string) => {
    setLearnedTermIds((prev) =>
      prev.includes(termId) ? prev : [...prev, termId]
    );
  };

  const handleTermClick = (termId: string) => {
    playClick();
    markTermLearned(termId);
    setSelectedGlossaryTermId(termId);
    setGlossaryOpen(true);
  };

  const handleOpenGlossaryLibrary = () => {
    playClick();
    setSelectedGlossaryTermId(null);
    setGlossaryOpen(true);
  };

  const persistRun = (scenario: Scenario, run: ActiveRunState) => {
    const scenarioId = scenario.id;
    const enrichedRun: ActiveRunState = {
      ...run,
      countryId: scenario.countryId,
      runSeed: run.runSeed ?? runSeed,
    };
    setProgressMap((prev) => {
      const existing = prev[scenarioId] ?? {
        scenarioId,
        completedCount: 0,
      };
      const next: Record<string, SavedScenarioProgress> = {
        ...prev,
        [scenarioId]: {
          ...existing,
          activeRun: enrichedRun,
        },
      };
      if (scenario.parentScenarioId && scenario.countryId) {
        const parentExisting = prev[scenario.parentScenarioId] ?? {
          scenarioId: scenario.parentScenarioId,
          completedCount: 0,
        };
        next[scenario.parentScenarioId] = {
          ...parentExisting,
          activeCountryId: scenario.countryId,
        };
      }
      return next;
    });
  };

  const clearActiveRun = (scenarioId: string) => {
    setProgressMap((prev) => {
      const existing = prev[scenarioId];
      if (!existing) return prev;
      const { activeRun: _removed, ...rest } = existing;
      return {
        ...prev,
        [scenarioId]: rest,
      };
    });
  };

  const upsertQuarterSnapshot = (
    current: QuarterMetricSnapshot[],
    quarterNumber: number,
    label: string,
    nextMetrics: MetricsState
  ): QuarterMetricSnapshot[] => {
    const existingIdx = current.findIndex(
      (s) => s.quarterNumber === quarterNumber
    );
    const snap: QuarterMetricSnapshot = {
      quarterNumber,
      label,
      metrics: { ...nextMetrics },
    };
    if (existingIdx >= 0) {
      const copy = [...current];
      copy[existingIdx] = snap;
      return copy;
    }
    return [...current, snap];
  };

  const enterQuarterCorePhase = (
    scenario: Scenario,
    nextQuarterIdx: number,
    baseMetrics: MetricsState,
    baseMacro: MacroLedgerState,
    currentFlags: string[],
    currentUsedPool: string[],
    currentActiveStanceId: string | null,
    currentHistory: DecisionHistoryItem[],
    currentEncountered: string[],
    currentSnapshots: QuarterMetricSnapshot[],
    activeRunSeed: number = runSeed
  ) => {
    const quarter = scenario.quarters[nextQuarterIdx];
    const coreEv = selectCoreEventForQuarter(quarter, currentFlags);
    const flagConsequences = getTriggeredConsequences(coreEv, currentFlags);
    const consequences: FlagConsequence[] =
      nextQuarterIdx > 0
        ? [computeQuarterlyMacroDrag(scenario, currentFlags), ...flagConsequences]
        : flagConsequences;

    let nextMetrics = { ...baseMetrics };
    let nextMacro = applyMacroDelta(
      baseMacro,
      undefined,
      quarter.macroBaseline,
      scenario.macroIndicators
    );
    let consequenceTotalDelta: MetricDelta | null = null;
    const nextHistory = [...currentHistory];

    if (consequences.length > 0) {
      let agg: MetricDelta = {
        liquidity: 0,
        profitability: 0,
        marketTrust: 0,
        risk: 0,
      };
      for (const c of consequences) {
        agg = combineMetricDeltas(agg, c.effects);
        nextMetrics = applyMetricDelta(nextMetrics, c.effects);
        nextMacro = applyMacroDelta(
          nextMacro,
          c.macroEffects,
          undefined,
          scenario.macroIndicators
        );
        nextHistory.push({
          id: `${c.id}-${nextHistory.length}`,
          quarterNumber: quarter.quarterNumber,
          quarterLabel: quarter.label,
          phase: 'consequence',
          eventTitle: c.title,
          choiceLabel: 'FLAG',
          choiceTitle: c.title,
          effects: c.effects,
          metricsAfter: nextMetrics,
        });
      }
      consequenceTotalDelta = agg;
    }

    const nextEncountered = Array.from(
      new Set([...currentEncountered, ...coreEv.keyTerms])
    );
    const nextSnapshots = upsertQuarterSnapshot(
      currentSnapshots,
      quarter.quarterNumber,
      quarter.label,
      nextMetrics
    );

    setQuarterIndex(nextQuarterIdx);
    setPhase('core');
    setMetrics(nextMetrics);
    setMacro(nextMacro);
    setStoryFlags(currentFlags);
    setUsedPoolEventIds(currentUsedPool);
    setActivePoolEventId(null);
    setActiveStanceId(currentActiveStanceId);
    setTriggeredConsequences(consequences);
    setSelectedChoice(null);
    setSelectedStance(null);
    setAppliedDelta(null);
    setDiminishedKeys([]);
    setStanceBonusApplied(null);
    setHistory(nextHistory);
    setMetricSnapshots(nextSnapshots);
    setEncounteredTerms(nextEncountered);

    if (consequenceTotalDelta) {
      setLastDelta(consequenceTotalDelta);
      setDeltaKey((k) => k + 1);
    } else {
      setLastDelta(null);
    }

    const fail = detectFailState(nextMetrics);
    if (fail) {
      playDangerPulse(true);
      setFailedMetric(fail);
      clearActiveRun(scenario.id);
      setView('gameover');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    persistRun(scenario, {
      runSeed: activeRunSeed,
      quarterIndex: nextQuarterIdx,
      phase: 'core',
      metrics: nextMetrics,
      macro: nextMacro,
      storyFlags: currentFlags,
      usedPoolEventIds: currentUsedPool,
      activePoolEventId: null,
      activeStanceId: currentActiveStanceId,
      consequenceAppliedForQuarter: quarter.quarterNumber,
      triggeredConsequences: consequences,
      history: nextHistory,
      metricSnapshots: nextSnapshots,
      encounteredTerms: nextEncountered,
    });

    setView('playing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const launchScenarioImmediate = (scenario: Scenario, resume = false) => {
    const savedRun = resume ? progressMap[scenario.id]?.activeRun : undefined;

    setActiveScenario(scenario);
    setTitlePrefix(scenario.playerTitlePrefix ?? null);
    setFailedMetric(null);
    setCustomFailInfo(null);

    if (savedRun && savedRun.quarterIndex < scenario.quarters.length) {
      setRunSeed(
        savedRun.runSeed ?? Math.floor(Math.random() * 1_000_000_000) + 1
      );
      setQuarterIndex(savedRun.quarterIndex);
      setPhase(savedRun.phase);
      setMetrics(savedRun.metrics);
      setMacro(savedRun.macro);
      setStoryFlags(savedRun.storyFlags);
      setUsedPoolEventIds(savedRun.usedPoolEventIds);
      setActivePoolEventId(savedRun.activePoolEventId);
      setActiveStanceId(savedRun.activeStanceId);
      setTriggeredConsequences(savedRun.triggeredConsequences ?? []);
      setHistory(savedRun.history);
      setMetricSnapshots(
        savedRun.metricSnapshots && savedRun.metricSnapshots.length > 0
          ? savedRun.metricSnapshots
          : [
              {
                quarterNumber: 0,
                label: 'Start',
                metrics: { ...scenario.initialMetrics },
              },
              {
                quarterNumber: scenario.quarters[savedRun.quarterIndex].quarterNumber,
                label: scenario.quarters[savedRun.quarterIndex].label,
                metrics: { ...savedRun.metrics },
              },
            ]
      );
      setEncounteredTerms(savedRun.encounteredTerms);
      setSelectedChoice(null);
      setSelectedStance(null);
      setAppliedDelta(null);
      setDiminishedKeys([]);
      setStanceBonusApplied(null);
      setLastDelta(null);
      setView('playing');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const freshSeed = Math.floor(Math.random() * 1_000_000_000) + 1;
    setRunSeed(freshSeed);

    enterQuarterCorePhase(
      scenario,
      0,
      { ...scenario.initialMetrics },
      { ...scenario.initialMacro },
      [],
      [],
      null,
      [],
      [],
      [
        {
          quarterNumber: 0,
          label: 'Start',
          metrics: { ...scenario.initialMetrics },
        },
      ],
      freshSeed
    );
  };

  const handleStartScenario = (scenario: Scenario, resume = false) => {
    // If this is a multi-country campaign (e.g., 1929 Great Depression):
    if (scenario.countryVariants && scenario.countryVariants.length > 0) {
      setParentHubScenario(scenario);
      if (resume) {
        const savedCountryId = progressMap[scenario.id]?.activeCountryId;
        const targetVariant = scenario.countryVariants.find(
          (v) => v.countryId === savedCountryId
        );
        if (targetVariant && progressMap[targetVariant.id]?.activeRun) {
          launchScenarioImmediate(targetVariant, true);
          return;
        }
      }
      setTitlePrefix(null);
      setView('country-select');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Resuming a saved run jumps straight back into the saved quarter
    if (resume && progressMap[scenario.id]?.activeRun) {
      launchScenarioImmediate(scenario, true);
      return;
    }

    // Starting fresh / replaying opens the role-themed Character Name Modal
    playClick();
    setPendingStartScenario(scenario);
  };

  const handleConfirmRoleName = (scenario: Scenario) => {
    playRoleConfirm(scenario.themeId);
    setPendingStartScenario(null);
    launchScenarioImmediate(scenario, false);
  };

  const currentQuarter = activeScenario
    ? activeScenario.quarters[quarterIndex] ?? null
    : null;

  const currentCoreEvent = useMemo(() => {
    if (!currentQuarter) return null;
    return selectCoreEventForQuarter(currentQuarter, storyFlags);
  }, [currentQuarter, storyFlags]);

  const currentPoolEvent = useMemo(() => {
    if (!activeScenario || !activePoolEventId) return null;
    return (
      activeScenario.eventPool.find((e) => e.id === activePoolEventId) ?? null
    );
  }, [activeScenario, activePoolEventId]);

  const currentActiveStance = useMemo(() => {
    if (!activeScenario) return null;
    return findActiveStance(activeScenario, activeStanceId);
  }, [activeScenario, activeStanceId]);

  const handleSelectChoice = (choice: DecisionChoice) => {
    if (!activeScenario || !currentQuarter || !currentCoreEvent || selectedChoice) {
      return;
    }

    const bonus =
      phase === 'core' && currentActiveStance?.modifier.nextQuarterBonus
        ? currentActiveStance.modifier.nextQuarterBonus
        : null;

    const combinedDelta = combineMetricDeltas(
      choice.effects,
      bonus ?? undefined
    );
    const {
      nextMetrics,
      realizedDelta: effectiveDelta,
      diminishedKeys: hitDiminishing,
    } = applyMetricDeltaWithDiminishing(metrics, combinedDelta);
    const nextMacro = applyMacroDelta(
      macro,
      choice.macroEffects,
      undefined,
      activeScenario.macroIndicators
    );
    const nextFlags = applyFlagUpdates(
      storyFlags,
      choice.addFlags,
      choice.removeFlags
    );

    const eventTitle =
      phase === 'shock' && currentPoolEvent
        ? currentPoolEvent.title
        : currentCoreEvent.title;

    const nextHistoryItem: DecisionHistoryItem = {
      id: `${currentQuarter.quarterNumber}-${phase}-${choice.id}-${history.length}`,
      quarterNumber: currentQuarter.quarterNumber,
      quarterLabel: currentQuarter.label,
      phase,
      eventTitle,
      choiceLabel: choice.label,
      choiceTitle: choice.title,
      effects: effectiveDelta,
      metricsAfter: nextMetrics,
      flagsAdded: choice.addFlags,
    };
    const nextHistory = [...history, nextHistoryItem];

    const stepTerms =
      phase === 'shock' && currentPoolEvent
        ? currentPoolEvent.terms
        : currentCoreEvent.keyTerms;

    const nextEncountered = Array.from(
      new Set([...encounteredTerms, ...stepTerms, ...choice.termsUsed])
    );

    setMetrics(nextMetrics);
    setMacro(nextMacro);
    setStoryFlags(nextFlags);
    setLastDelta(effectiveDelta);
    setAppliedDelta(effectiveDelta);
    setDiminishedKeys(hitDiminishing);
    setStanceBonusApplied(bonus);
    setDeltaKey((k) => k + 1);
    setHistory(nextHistory);
    setMetricSnapshots((prev) =>
      upsertQuarterSnapshot(
        prev,
        currentQuarter.quarterNumber,
        currentQuarter.label,
        nextMetrics
      )
    );
    setEncounteredTerms(nextEncountered);

    const triggeredFail = detectFailState(nextMetrics);
    if (triggeredFail) {
      playDangerPulse(true);
      setFailedMetric(triggeredFail);
      setSelectedChoice(choice);
      clearActiveRun(activeScenario.id);
      setView('gameover');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (isAnyMetricInDanger(nextMetrics)) {
      playDangerPulse(false);
    } else {
      playRoleConfirm(activeScenario.themeId);
    }

    setSelectedChoice(choice);
  };

  const handleSelectStance = (stance: QuarterlyStance) => {
    if (!activeScenario || !currentQuarter || selectedStance) return;

    const { nextMetrics, realizedDelta } = applyMetricDeltaWithDiminishing(
      metrics,
      stance.effects
    );
    const nextMacro = applyMacroDelta(
      macro,
      stance.macroEffects,
      undefined,
      activeScenario.macroIndicators
    );
    const nextFlags = applyFlagUpdates(storyFlags, stance.addFlags);

    const nextHistoryItem: DecisionHistoryItem = {
      id: `${currentQuarter.quarterNumber}-stance-${stance.id}-${history.length}`,
      quarterNumber: currentQuarter.quarterNumber,
      quarterLabel: currentQuarter.label,
      phase: 'stance',
      eventTitle: {
        en: 'Quarterly Stance',
        tr: 'Çeyrek Duruşu',
        az: 'Rüb Mövqeyi',
      },
      choiceLabel: 'STANCE',
      choiceTitle: stance.title,
      effects: realizedDelta,
      metricsAfter: nextMetrics,
    };
    const nextHistory = [...history, nextHistoryItem];

    setMetrics(nextMetrics);
    setMacro(nextMacro);
    setStoryFlags(nextFlags);
    setLastDelta(realizedDelta);
    setDeltaKey((k) => k + 1);
    setHistory(nextHistory);
    setMetricSnapshots((prev) =>
      upsertQuarterSnapshot(
        prev,
        currentQuarter.quarterNumber,
        currentQuarter.label,
        nextMetrics
      )
    );
    setActiveStanceId(stance.id);

    const triggeredFail = detectFailState(nextMetrics);
    if (triggeredFail) {
      playDangerPulse(true);
      setFailedMetric(triggeredFail);
      setSelectedStance(stance);
      clearActiveRun(activeScenario.id);
      setView('gameover');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    playRoleConfirm(activeScenario.themeId);
    setSelectedStance(stance);
  };

  const completeScenario = () => {
    if (!activeScenario) return;
    playVictoryFanfare(activeScenario.themeId);
    const finalScore = calculateExecutiveScore(metrics);
    const archetype = determineExecutiveArchetype(
      metrics,
      activeScenario.archetypeProfile,
      storyFlags
    );

    setProgressMap((prev) => {
      const existing = prev[activeScenario.id] ?? {
        scenarioId: activeScenario.id,
        completedCount: 0,
      };
      const { activeRun: _removed, ...withoutActive } = existing;
      return {
        ...prev,
        [activeScenario.id]: {
          ...withoutActive,
          completedCount: existing.completedCount + 1,
          bestScore:
            existing.bestScore !== undefined
              ? Math.max(existing.bestScore, finalScore)
              : finalScore,
          lastArchetypeId: archetype.id,
          lastCompletedAt: new Date().toISOString(),
        },
      };
    });

    setSelectedChoice(null);
    setSelectedStance(null);
    setView('scorecard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAdvancePhase = () => {
    if (!activeScenario || !currentQuarter) return;

    const nextActiveStanceId = phase === 'core' ? null : activeStanceId;

    if (phase === 'core') {
      if (
        currentQuarter.triggerDynamicEvent !== false &&
        activeScenario.eventPool.length > 0
      ) {
        const { event: drawnEvent, resetPool } = drawDynamicPoolEvent(
          activeScenario,
          metrics,
          storyFlags,
          usedPoolEventIds
        );

        if (drawnEvent) {
          const nextUsed = resetPool
            ? [drawnEvent.id]
            : [...usedPoolEventIds, drawnEvent.id];
          const nextEncountered = Array.from(
            new Set([...encounteredTerms, ...drawnEvent.terms])
          );

          setPhase('shock');
          setActiveStanceId(nextActiveStanceId);
          setActivePoolEventId(drawnEvent.id);
          setUsedPoolEventIds(nextUsed);
          setEncounteredTerms(nextEncountered);
          setSelectedChoice(null);
          setAppliedDelta(null);
          setStanceBonusApplied(null);
          setLastDelta(null);

          persistRun(activeScenario, {
            quarterIndex,
            phase: 'shock',
            metrics,
            macro,
            storyFlags,
            usedPoolEventIds: nextUsed,
            activePoolEventId: drawnEvent.id,
            activeStanceId: nextActiveStanceId,
            consequenceAppliedForQuarter: currentQuarter.quarterNumber,
            triggeredConsequences: [],
            history,
            metricSnapshots,
            encounteredTerms: nextEncountered,
          });

          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
      }

      if (currentQuarter.includeBoardAllocation !== false) {
        setPhase('stance');
        setActiveStanceId(nextActiveStanceId);
        setSelectedChoice(null);
        setSelectedStance(null);
        setAppliedDelta(null);
        setStanceBonusApplied(null);
        setLastDelta(null);

        persistRun(activeScenario, {
          quarterIndex,
          phase: 'stance',
          metrics,
          macro,
          storyFlags,
          usedPoolEventIds,
          activePoolEventId: null,
          activeStanceId: nextActiveStanceId,
          consequenceAppliedForQuarter: currentQuarter.quarterNumber,
          triggeredConsequences: [],
          history,
          metricSnapshots,
          encounteredTerms,
        });

        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    }

    if (phase === 'shock' && currentQuarter.includeBoardAllocation !== false) {
      setPhase('stance');
      setActivePoolEventId(null);
      setSelectedChoice(null);
      setSelectedStance(null);
      setAppliedDelta(null);
      setStanceBonusApplied(null);
      setLastDelta(null);

      persistRun(activeScenario, {
        quarterIndex,
        phase: 'stance',
        metrics,
        macro,
        storyFlags,
        usedPoolEventIds,
        activePoolEventId: null,
        activeStanceId,
        consequenceAppliedForQuarter: currentQuarter.quarterNumber,
        triggeredConsequences: [],
        history,
        metricSnapshots,
        encounteredTerms,
      });

      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const nextQuarterIdx = quarterIndex + 1;
    if (nextQuarterIdx >= activeScenario.quarters.length) {
      completeScenario();
      return;
    }

    // 25% probabilistic sudden closure / supplier boycott when SME Storefront Reputation is Strained
    if (
      activeScenario.enableSmeStatusPills &&
      activeScenario.probabilisticShutdownFail
    ) {
      const { reputation } = computeSmeSecondaryStatus(metrics);
      if (reputation === 'strained' && Math.random() < 0.25) {
        playDangerPulse(true);
        setFailedMetric('marketTrust');
        setCustomFailInfo(activeScenario.probabilisticShutdownFail);
        clearActiveRun(activeScenario.id);
        setView('gameover');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    }

    // Generic 25% probabilistic political/regime collapse (Weimar Germany & USSR)
    if (activeScenario.probabilisticCollapseRule) {
      const rule = activeScenario.probabilisticCollapseRule;
      const riskTriggered =
        rule.riskAbove !== undefined && metrics.risk > rule.riskAbove;
      const trustTriggered =
        rule.trustBelow !== undefined && metrics.marketTrust < rule.trustBelow;
      if ((riskTriggered || trustTriggered) && Math.random() < rule.probability) {
        playDangerPulse(true);
        setFailedMetric(rule.failMessage.metric);
        setCustomFailInfo(rule.failMessage);
        clearActiveRun(activeScenario.id);
        setView('gameover');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    }

    playQuarterAdvance(activeScenario.themeId);
    enterQuarterCorePhase(
      activeScenario,
      nextQuarterIdx,
      metrics,
      macro,
      storyFlags,
      usedPoolEventIds,
      activeStanceId,
      history,
      encounteredTerms,
      metricSnapshots
    );
  };

  const handleReplay = () => {
    if (!activeScenario) return;
    handleStartScenario(activeScenario, false);
  };

  const handleBackToHub = () => {
    if (
      view !== 'country-select' &&
      activeScenario?.parentScenarioId &&
      parentHubScenario
    ) {
      setView('country-select');
      setSelectedChoice(null);
      setSelectedStance(null);
      setTitlePrefix(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setView('hub');
    setParentHubScenario(null);
    setSelectedChoice(null);
    setSelectedStance(null);
    setTitlePrefix(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showHud =
    activeScenario !== null &&
    currentQuarter !== null &&
    (view === 'playing' || view === 'gameover');

  return (
    <div
      data-appearance={appearance}
      className={`min-h-screen text-slate-100 flex flex-col overflow-x-hidden transition-colors duration-300 ${activeTheme.pageBg}`}
    >
      <TopHeader
        language={language}
        dualSecondary={dualSecondary}
        onLanguageChange={handleLanguageChange}
        appearance={appearance}
        onAppearanceChange={handleAppearanceChange}
        soundMuted={soundMutedState}
        onToggleSound={handleToggleSound}
        learnedCount={learnedTermIds.length}
        onOpenGlossary={handleOpenGlossaryLibrary}
        showBackButton={view !== 'hub'}
        onBackToHub={handleBackToHub}
        theme={activeTheme}
        activeThemeId={activeThemeId}
      />

      <main className="mx-auto w-full max-w-[800px] flex-1 px-3 sm:px-4 py-4 sm:py-6 space-y-4 pb-safe">
        {showHud && activeScenario && currentQuarter && (
          <MetricsHud
            metrics={metrics}
            metricLabels={activeScenario.metricLabels}
            macro={macro}
            macroIndicators={activeScenario.macroIndicators}
            lastDelta={lastDelta}
            deltaKey={deltaKey}
            language={language}
            dualSecondary={dualSecondary}
            quarterLabel={currentQuarter.label}
            quarterNumber={currentQuarter.quarterNumber}
            authoredQuarters={activeScenario.quarters.length}
            totalHorizonQuarters={activeScenario.totalHorizonQuarters}
            phase={phase}
            storyFlags={storyFlags}
            flagDirectory={activeScenario.flagDirectory}
            activeStance={currentActiveStance}
            metricSnapshots={metricSnapshots}
            enableSmeStatusPills={activeScenario.enableSmeStatusPills}
            probabilisticCollapseRule={activeScenario.probabilisticCollapseRule}
            countryId={activeScenario.countryId}
            theme={activeTheme}
          />
        )}

        {view === 'hub' && (
          <ScenarioHub
            scenarios={SCENARIOS}
            progressMap={progressMap}
            language={language}
            dualSecondary={dualSecondary}
            appearance={appearance}
            learnedTerms={learnedTermsSet}
            onStartScenario={handleStartScenario}
            onTermClick={handleTermClick}
          />
        )}

        {view === 'country-select' && parentHubScenario && (
          <CountrySelectionHub
            parentScenario={parentHubScenario}
            progressMap={progressMap}
            language={language}
            dualSecondary={dualSecondary}
            learnedTerms={learnedTermsSet}
            theme={activeTheme}
            onSelectCountry={handleStartScenario}
            onTermClick={handleTermClick}
          />
        )}

        {view === 'playing' &&
          activeScenario &&
          currentQuarter &&
          currentCoreEvent && (
            <ActiveSimulation
              scenario={activeScenario}
              quarter={currentQuarter}
              quarterIndex={quarterIndex}
              phase={phase}
              coreEvent={currentCoreEvent}
              poolEvent={currentPoolEvent}
              triggeredConsequences={triggeredConsequences}
              storyFlags={storyFlags}
              activeStance={currentActiveStance}
              selectedChoice={selectedChoice}
              selectedStance={selectedStance}
              appliedDelta={appliedDelta}
              diminishedKeys={diminishedKeys}
              stanceBonusApplied={stanceBonusApplied}
              runSeed={runSeed}
              language={language}
              dualSecondary={dualSecondary}
              learnedTerms={learnedTermsSet}
              theme={activeTheme}
              onSelectChoice={handleSelectChoice}
              onSelectStance={handleSelectStance}
              onAdvancePhase={handleAdvancePhase}
              onTermClick={handleTermClick}
            />
          )}

        {view === 'gameover' && activeScenario && failedMetric && (
          <CrisisGameOver
            scenario={activeScenario}
            failedMetric={failedMetric}
            customFailInfo={customFailInfo}
            history={history}
            language={language}
            dualSecondary={dualSecondary}
            learnedTerms={learnedTermsSet}
            theme={activeTheme}
            onReplay={handleReplay}
            onBackToHub={handleBackToHub}
            onTermClick={handleTermClick}
          />
        )}

        {view === 'scorecard' && activeScenario && (
          <PostCaseScorecard
            scenario={activeScenario}
            finalMetrics={metrics}
            finalMacro={macro}
            storyFlags={storyFlags}
            history={history}
            metricSnapshots={metricSnapshots}
            encounteredTerms={encounteredTerms}
            language={language}
            dualSecondary={dualSecondary}
            learnedTerms={learnedTermsSet}
            theme={activeTheme}
            onReplay={handleReplay}
            onBackToHub={handleBackToHub}
            onTermClick={handleTermClick}
          />
        )}
      </main>

      <GlossaryDrawer
        isOpen={glossaryOpen}
        selectedTermId={selectedGlossaryTermId}
        learnedTerms={learnedTermsSet}
        language={language}
        dualSecondary={dualSecondary}
        theme={activeTheme}
        onClose={() => setGlossaryOpen(false)}
        onSelectTerm={(id) => {
          if (id) markTermLearned(id);
          setSelectedGlossaryTermId(id);
        }}
      />

      <RoleNameModal
        scenario={pendingStartScenario}
        language={language}
        dualSecondary={dualSecondary}
        appearance={appearance}
        onCancel={() => setPendingStartScenario(null)}
        onConfirm={handleConfirmRoleName}
      />

      <Analytics />
    </div>
  );
}
