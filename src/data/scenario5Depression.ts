import type { Scenario } from '../types/simulator';
import { SCENARIO_5_USA } from './scenario5Usa';
import { SCENARIO_5_TURKEY } from './scenario5Turkey';
import { SCENARIO_5_GERMANY } from './scenario5Germany';
import { SCENARIO_5_USSR } from './scenario5Ussr';

export const SCENARIO_5_GREAT_DEPRESSION: Scenario = {
  id: 'great-depression-1929',
  code: 'CASE-05 // 1929 GLOBAL CRISIS · 4 NATIONS',
  title: {
    en: '1929 Great Depression: Four Nations, Four Destinies',
    tr: '1929 Büyük Buhranı: Dört Ülke, Dört Kader',
    az: '1929 Böyük Depressiyası: Dörd Ölkə, Dörd Tale',
  },
  subtitle: {
    en: 'Choose between the United States, Republic of Türkiye, Weimar Germany, or the Soviet Union—each with a 12-quarter (1929 Q4 – 1932 Q3) historical campaign.',
    tr: 'ABD, Türkiye Cumhuriyeti, Weimar Almanya’sı veya Sovyetler Birliği’ni seçin—her biri 12 çeyreklik (1929 Q4 – 1932 Q3) özgün tarihsel senaryo.',
    az: 'ABŞ, Türkiyə Cümhuriyyəti, Veymar Almaniyası və ya SSRİ-ni seçin—hər biri 12 rüblük (1929 Q4 – 1932 Q3) tarixi kampaniya.',
  },
  role: {
    en: '4 Playable Nations · USA · Türkiye · Weimar · USSR',
    tr: '4 Oynanabilir Ülke · ABD · Türkiye · Weimar · SSCB',
    az: '4 Oynanılan Ölkə · ABŞ · Türkiyə · Veymar · SSRİ',
  },
  companyContext: {
    en: 'Compare New Deal stimulus, Turkish Statism (Devletçilik), Weimar austerity, and Soviet Gosplan across the defining macroeconomic shock of the 20th century.',
    tr: '20. yüzyılın en büyük makroekonomik şokunda New Deal, Türk Devletçiliği, Weimar kemer sıkması ve Sovyet Gosplan modellerini deneyimleyin.',
    az: '20-ci əsrin ən böyük makroiqtisadi böhranında Yeni Kurs, Türk Dövlətçiliyi, Veymar qənaəti və Sovet Qosplan modellərini müqayisə edin.',
  },
  difficulty: 'Advanced',
  difficultyTr: 'Orta–İleri',
  difficultyAz: 'Orta–Yüksək',
  difficultyLevel: 5,
  estimatedMinutes: 35,
  themeId: 'great-depression-1929',
  totalHorizonQuarters: 12,
  archetypeProfile: 'depression-usa',
  scoreLabel: {
    en: 'Historical Score',
    tr: 'Tarihsel Skor',
    az: 'Tarixi Bal',
  },
  metricLabels: SCENARIO_5_USA.metricLabels,
  macroIndicators: [
    {
      key: 'nations',
      label: { en: 'Nations', tr: 'Ülkeler', az: 'Ölkələr' },
      shortLabel: { en: 'NATIONS', tr: 'ÜLKE', az: 'ÖLKƏ' },
      decimals: 0,
      colorRule: 'amber',
    },
    {
      key: 'eraStart',
      label: { en: 'Era', tr: 'Dönem', az: 'Dövr' },
      shortLabel: { en: 'ERA', tr: 'YIL', az: 'İL' },
      decimals: 0,
      colorRule: 'neutral',
    },
  ],
  keyConcepts: [
    'Gold Standard',
    'New Deal',
    'Devletçilik & TCMB',
    'Article 48',
    'Five-Year Plan',
  ],
  initialMetrics: SCENARIO_5_USA.initialMetrics,
  initialMacro: { nations: 4, eraStart: 1929 },
  quarters: SCENARIO_5_USA.quarters,
  eventPool: [
    ...SCENARIO_5_USA.eventPool,
    ...SCENARIO_5_TURKEY.eventPool,
    ...SCENARIO_5_GERMANY.eventPool,
    ...SCENARIO_5_USSR.eventPool,
  ],
  quarterlyStances: SCENARIO_5_USA.quarterlyStances,
  flagDirectory: SCENARIO_5_USA.flagDirectory,
  failStates: SCENARIO_5_USA.failStates,
  interviewTakeaways: SCENARIO_5_USA.interviewTakeaways,
  countryVariants: [
    SCENARIO_5_USA,
    SCENARIO_5_TURKEY,
    SCENARIO_5_GERMANY,
    SCENARIO_5_USSR,
  ],
};
