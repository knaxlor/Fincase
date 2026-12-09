import type { AppearanceMode, ScenarioThemeId } from '../types/simulator';

export interface RoleThemeStyles {
  id: ScenarioThemeId;
  appearance: AppearanceMode;
  /** Page wrapper background & subtle top atmospheric glow */
  pageBg: string;
  headerBg: string;
  headerBorder: string;
  /** Primary card surface & border */
  cardSurface: string;
  cardHoverBorder: string;
  /** Decorative double-line / pillar-inspired frame for institutional role */
  cardFrameClass: string;
  /** Elevated highlight card (feedback, hero, shock) */
  elevatedSurface: string;
  /** Subtle recessed inner box */
  recessedBox: string;
  /** Primary accent text & badge */
  accentText: string;
  accentBadge: string;
  accentDot: string;
  /** Primary CTA button */
  primaryBtn: string;
  /** Secondary button */
  secondaryBtn: string;
  /** Inline highlighted glossary term button */
  termHighlight: string;
  /** Letter badge on choice cards */
  choiceBadge: string;
  /** Active pill / tab */
  activePill: string;
  /** Top decorative rule on Home Card / Event Card */
  topRule: string;
}

const DARK_ROLE_THEMES: Record<ScenarioThemeId, RoleThemeStyles> = {
  'dutch-golden-age': {
    id: 'dutch-golden-age',
    appearance: 'dark',
    pageBg:
      'bg-[#0B1220] bg-[radial-gradient(ellipse_at_top,_rgba(56,189,248,0.11),_rgba(245,158,11,0.06)_42%,_transparent_68%)]',
    headerBg: 'bg-[#0B1220]/92',
    headerBorder: 'border-sky-500/25',
    cardSurface:
      'border-sky-500/30 bg-[#111B2E]/92 backdrop-blur-md shadow-[0_10px_32px_rgba(0,0,0,0.42)]',
    cardHoverBorder: 'hover:border-sky-400/75 hover:bg-[#152238]',
    cardFrameClass: 'ring-1 ring-inset ring-amber-400/12',
    elevatedSurface:
      'border-sky-400/45 bg-gradient-to-b from-[#16243D] to-[#0E1627] ring-1 ring-inset ring-amber-400/18',
    recessedBox: 'border-sky-500/20 bg-[#0A101C]/86',
    accentText: 'text-sky-300',
    accentBadge: 'border-sky-400/40 bg-sky-500/15 text-sky-200',
    accentDot: 'bg-sky-400',
    primaryBtn:
      'bg-sky-400 text-slate-950 hover:bg-sky-300 shadow-[0_0_24px_rgba(56,189,248,0.25)]',
    secondaryBtn:
      'border-sky-500/30 bg-[#111B2E] text-slate-200 hover:border-sky-400/65 hover:text-white',
    termHighlight:
      'text-amber-300 decoration-sky-400/70 hover:bg-sky-500/15 hover:text-amber-200',
    choiceBadge:
      'border-sky-400/40 bg-[#0A101C] text-sky-300 group-hover:border-sky-400 group-hover:bg-sky-400 group-hover:text-slate-950',
    activePill: 'bg-sky-500/22 text-sky-200 ring-1 ring-sky-400/55',
    topRule:
      'bg-gradient-to-r from-[#38BDF8]/90 via-[#F59E0B]/85 to-[#E11D48]/80',
  },
  'corporate-cfo': {
    id: 'corporate-cfo',
    appearance: 'dark',
    pageBg:
      'bg-[#0A0E17] bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.08),_transparent_55%)]',
    headerBg: 'bg-[#0A0E17]/90',
    headerBorder: 'border-slate-800/80',
    cardSurface:
      'border-slate-800/90 bg-[#111827]/85 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.35)]',
    cardHoverBorder: 'hover:border-[#10B981]/60 hover:bg-[#131D2E]/95',
    cardFrameClass: '',
    elevatedSurface:
      'border-[#10B981]/40 bg-gradient-to-b from-[#111F26]/95 to-[#0F172A]/95 backdrop-blur-md',
    recessedBox: 'border-slate-800/80 bg-[#0A0E17]/80',
    accentText: 'text-[#10B981]',
    accentBadge: 'border-[#10B981]/35 bg-[#10B981]/12 text-[#34D399]',
    accentDot: 'bg-[#10B981]',
    primaryBtn:
      'bg-[#10B981] text-slate-950 hover:bg-[#34D399] shadow-[0_0_24px_rgba(16,185,129,0.22)]',
    secondaryBtn:
      'border-slate-800 bg-[#111827] text-slate-200 hover:border-slate-600 hover:text-white',
    termHighlight:
      'text-[#34D399] decoration-[#10B981]/60 hover:bg-[#10B981]/15 hover:text-[#6EE7B7]',
    choiceBadge:
      'border-slate-700/80 bg-[#0A0E17] text-[#34D399] group-hover:border-[#10B981] group-hover:bg-[#10B981] group-hover:text-slate-950',
    activePill: 'bg-[#10B981]/18 text-[#34D399] ring-1 ring-[#10B981]/45',
    topRule: 'bg-gradient-to-r from-[#10B981]/80 via-[#38BDF8]/40 to-transparent',
  },
  'central-bank-mpc': {
    id: 'central-bank-mpc',
    appearance: 'dark',
    pageBg:
      'bg-[#121016] bg-[radial-gradient(ellipse_at_top,_rgba(197,160,89,0.10),_transparent_58%)]',
    headerBg: 'bg-[#121016]/92',
    headerBorder: 'border-[#C5A059]/25',
    cardSurface:
      'border-[#C5A059]/30 bg-[#1A1620]/95 shadow-[0_10px_32px_rgba(0,0,0,0.45)]',
    cardHoverBorder: 'hover:border-[#C5A059]/75 hover:bg-[#211C29]',
    cardFrameClass: 'ring-1 ring-inset ring-[#C5A059]/12',
    elevatedSurface:
      'border-[#C5A059]/50 bg-gradient-to-b from-[#231D29] to-[#17131D] ring-1 ring-inset ring-[#C5A059]/15',
    recessedBox: 'border-[#C5A059]/20 bg-[#110E15]/85',
    accentText: 'text-[#D8B673]',
    accentBadge: 'border-[#C5A059]/45 bg-[#C5A059]/12 text-[#E5C98B]',
    accentDot: 'bg-[#C5A059]',
    primaryBtn:
      'bg-[#C5A059] text-[#141019] hover:bg-[#D8B673] shadow-[0_0_24px_rgba(197,160,89,0.22)]',
    secondaryBtn:
      'border-[#C5A059]/30 bg-[#1A1620] text-[#E5DFD3] hover:border-[#C5A059]/60 hover:text-white',
    termHighlight:
      'text-[#E5C98B] decoration-[#C5A059]/65 hover:bg-[#C5A059]/15 hover:text-[#F3DFB1]',
    choiceBadge:
      'border-[#C5A059]/40 bg-[#121016] text-[#E5C98B] group-hover:border-[#C5A059] group-hover:bg-[#C5A059] group-hover:text-[#121016]',
    activePill: 'bg-[#C5A059]/20 text-[#E5C98B] ring-1 ring-[#C5A059]/50',
    topRule:
      'bg-gradient-to-r from-transparent via-[#C5A059]/85 to-transparent',
  },
  'medieval-treasury': {
    id: 'medieval-treasury',
    appearance: 'dark',
    pageBg:
      'bg-[#14100D] bg-[radial-gradient(ellipse_at_top,_rgba(217,119,6,0.12),_rgba(153,27,27,0.06)_38%,_transparent_65%)]',
    headerBg: 'bg-[#14100D]/92',
    headerBorder: 'border-[#B45309]/35',
    cardSurface:
      'border-[#B45309]/40 bg-[#1F1914]/95 shadow-[0_10px_34px_rgba(0,0,0,0.52)]',
    cardHoverBorder: 'hover:border-[#D97706]/80 hover:bg-[#261E18]',
    cardFrameClass: 'ring-1 ring-inset ring-[#D97706]/15',
    elevatedSurface:
      'border-[#D97706]/55 bg-gradient-to-b from-[#2A2018] to-[#1A1410] ring-1 ring-inset ring-[#991B1B]/25',
    recessedBox: 'border-[#B45309]/25 bg-[#15110E]/88',
    accentText: 'text-[#F59E0B]',
    accentBadge: 'border-[#991B1B]/65 bg-[#991B1B]/25 text-[#FCD34D]',
    accentDot: 'bg-[#D97706]',
    primaryBtn:
      'bg-[#D97706] text-[#14100D] hover:bg-[#F59E0B] shadow-[0_0_24px_rgba(217,119,6,0.28)]',
    secondaryBtn:
      'border-[#B45309]/40 bg-[#1F1914] text-[#EFE6D8] hover:border-[#D97706]/75 hover:text-white',
    termHighlight:
      'text-[#FBBF24] decoration-[#D97706]/70 hover:bg-[#D97706]/15 hover:text-[#FDE68A]',
    choiceBadge:
      'border-[#B45309]/45 bg-[#14100D] text-[#FBBF24] group-hover:border-[#D97706] group-hover:bg-[#D97706] group-hover:text-[#14100D]',
    activePill: 'bg-[#991B1B]/35 text-[#FDE68A] ring-1 ring-[#D97706]/60',
    topRule:
      'bg-gradient-to-r from-[#991B1B]/90 via-[#D97706]/90 to-[#991B1B]/90',
  },
  'turkish-sme': {
    id: 'turkish-sme',
    appearance: 'dark',
    pageBg:
      'bg-[#121110] bg-[radial-gradient(ellipse_at_top,_rgba(234,88,12,0.11),_rgba(13,148,136,0.08)_42%,_transparent_68%)]',
    headerBg: 'bg-[#121110]/92',
    headerBorder: 'border-[#D97706]/30',
    cardSurface:
      'border-[#D97706]/35 bg-[#1C1A17]/95 shadow-[0_10px_32px_rgba(0,0,0,0.48)]',
    cardHoverBorder: 'hover:border-[#EA580C]/75 hover:bg-[#23201C]',
    cardFrameClass: 'ring-1 ring-inset ring-[#0D9488]/15',
    elevatedSurface:
      'border-[#EA580C]/45 bg-gradient-to-b from-[#25201B] to-[#181614] ring-1 ring-inset ring-[#0D9488]/20',
    recessedBox: 'border-[#D97706]/22 bg-[#141210]/88',
    accentText: 'text-[#2DD4BF]',
    accentBadge: 'border-[#0D9488]/50 bg-[#0D9488]/18 text-[#5EEAD4]',
    accentDot: 'bg-[#0D9488]',
    primaryBtn:
      'bg-[#EA580C] text-white btn-ink-white hover:bg-[#F97316] shadow-[0_0_24px_rgba(234,88,12,0.28)]',
    secondaryBtn:
      'border-[#D97706]/35 bg-[#1C1A17] text-[#F5EFE6] hover:border-[#0D9488]/70 hover:text-white',
    termHighlight:
      'text-[#5EEAD4] decoration-[#0D9488]/75 hover:bg-[#0D9488]/18 hover:text-[#99F6E4]',
    choiceBadge:
      'border-[#EA580C]/45 bg-[#141210] text-[#FB923C] group-hover:border-[#EA580C] group-hover:bg-[#EA580C] group-hover:text-white',
    activePill: 'bg-[#0D9488]/25 text-[#5EEAD4] ring-1 ring-[#0D9488]/55',
    topRule:
      'bg-gradient-to-r from-[#EA580C]/90 via-[#D97706]/85 to-[#0D9488]/90',
  },
  'great-depression-1929': {
    id: 'great-depression-1929',
    appearance: 'dark',
    pageBg:
      'bg-[#111111] bg-[radial-gradient(ellipse_at_top,_rgba(184,151,88,0.11),_rgba(158,42,43,0.06)_40%,_transparent_68%)]',
    headerBg: 'bg-[#111111]/94',
    headerBorder: 'border-[#B89758]/35',
    cardSurface:
      'border-[#B89758]/38 bg-[#1B1B1D]/96 shadow-[0_12px_36px_rgba(0,0,0,0.58)]',
    cardHoverBorder: 'hover:border-[#D4B475]/80 hover:bg-[#222225]',
    cardFrameClass: 'ring-1 ring-inset ring-[#B89758]/16',
    elevatedSurface:
      'border-[#B89758]/55 bg-gradient-to-b from-[#242220] to-[#171719] ring-1 ring-inset ring-[#9E2A2B]/28',
    recessedBox: 'border-[#B89758]/24 bg-[#121214]/90',
    accentText: 'text-[#D4B475]',
    accentBadge: 'border-[#9E2A2B]/65 bg-[#9E2A2B]/24 text-[#E7CFA0]',
    accentDot: 'bg-[#B89758]',
    primaryBtn:
      'bg-[#B89758] text-[#111111] hover:bg-[#D4B475] shadow-[0_0_24px_rgba(184,151,88,0.26)]',
    secondaryBtn:
      'border-[#B89758]/40 bg-[#1B1B1D] text-[#EDE7DC] hover:border-[#D4B475]/75 hover:text-white',
    termHighlight:
      'text-[#E7CFA0] decoration-[#B89758]/75 hover:bg-[#B89758]/18 hover:text-[#F6E6C4]',
    choiceBadge:
      'border-[#B89758]/45 bg-[#121214] text-[#D4B475] group-hover:border-[#B89758] group-hover:bg-[#B89758] group-hover:text-[#111111]',
    activePill: 'bg-[#9E2A2B]/32 text-[#F3E2BE] ring-1 ring-[#B89758]/60',
    topRule:
      'bg-gradient-to-r from-[#9E2A2B]/90 via-[#B89758]/95 to-[#9E2A2B]/90',
  },
};

const LIGHT_ACCENTS: Record<
  ScenarioThemeId,
  Pick<
    RoleThemeStyles,
    | 'accentText'
    | 'accentBadge'
    | 'accentDot'
    | 'primaryBtn'
    | 'termHighlight'
    | 'choiceBadge'
    | 'activePill'
    | 'cardHoverBorder'
  >
> = {
  'dutch-golden-age': {
    accentText: 'text-sky-700',
    accentBadge: 'border-sky-300 bg-sky-50 text-sky-900',
    accentDot: 'bg-sky-600',
    primaryBtn:
      'bg-sky-600 text-white btn-ink-white hover:bg-sky-700 shadow-[0_6px_18px_rgba(2,132,199,0.22)]',
    termHighlight:
      'text-sky-700 decoration-sky-500/70 hover:bg-sky-100 hover:text-sky-900',
    choiceBadge:
      'border-sky-300 bg-sky-50 text-sky-800 group-hover:border-sky-600 group-hover:bg-sky-600 group-hover:text-white',
    activePill: 'bg-sky-100 text-sky-900 ring-1 ring-sky-400',
    cardHoverBorder: 'hover:border-sky-400 hover:shadow-md',
  },
  'corporate-cfo': {
    accentText: 'text-emerald-700',
    accentBadge: 'border-emerald-300 bg-emerald-50 text-emerald-900',
    accentDot: 'bg-emerald-600',
    primaryBtn:
      'bg-emerald-600 text-white btn-ink-white hover:bg-emerald-700 shadow-[0_6px_18px_rgba(5,150,105,0.22)]',
    termHighlight:
      'text-emerald-700 decoration-emerald-500/70 hover:bg-emerald-100 hover:text-emerald-900',
    choiceBadge:
      'border-emerald-300 bg-emerald-50 text-emerald-800 group-hover:border-emerald-600 group-hover:bg-emerald-600 group-hover:text-white',
    activePill: 'bg-emerald-100 text-emerald-900 ring-1 ring-emerald-400',
    cardHoverBorder: 'hover:border-emerald-400 hover:shadow-md',
  },
  'central-bank-mpc': {
    accentText: 'text-amber-800',
    accentBadge: 'border-amber-300 bg-amber-50 text-amber-950',
    accentDot: 'bg-amber-700',
    primaryBtn:
      'bg-[#9A742B] text-white btn-ink-white hover:bg-[#826020] shadow-[0_6px_18px_rgba(154,116,43,0.22)]',
    termHighlight:
      'text-amber-800 decoration-amber-600/70 hover:bg-amber-100 hover:text-amber-950',
    choiceBadge:
      'border-amber-300 bg-amber-50 text-amber-900 group-hover:border-[#9A742B] group-hover:bg-[#9A742B] group-hover:text-white',
    activePill: 'bg-amber-100 text-amber-950 ring-1 ring-amber-500',
    cardHoverBorder: 'hover:border-amber-500 hover:shadow-md',
  },
  'medieval-treasury': {
    accentText: 'text-amber-800',
    accentBadge: 'border-red-300 bg-red-50 text-red-900',
    accentDot: 'bg-amber-700',
    primaryBtn:
      'bg-[#B45309] text-white btn-ink-white hover:bg-[#92400E] shadow-[0_6px_18px_rgba(180,83,9,0.22)]',
    termHighlight:
      'text-amber-800 decoration-red-500/70 hover:bg-amber-100 hover:text-amber-950',
    choiceBadge:
      'border-amber-300 bg-amber-50 text-amber-900 group-hover:border-[#B45309] group-hover:bg-[#B45309] group-hover:text-white',
    activePill: 'bg-amber-100 text-amber-950 ring-1 ring-amber-500',
    cardHoverBorder: 'hover:border-amber-500 hover:shadow-md',
  },
  'turkish-sme': {
    accentText: 'text-teal-700',
    accentBadge: 'border-teal-300 bg-teal-50 text-teal-900',
    accentDot: 'bg-teal-600',
    primaryBtn:
      'bg-[#EA580C] text-white btn-ink-white hover:bg-[#C2410C] shadow-[0_6px_18px_rgba(234,88,12,0.22)]',
    termHighlight:
      'text-teal-700 decoration-orange-500/70 hover:bg-teal-100 hover:text-teal-900',
    choiceBadge:
      'border-orange-300 bg-orange-50 text-orange-900 group-hover:border-[#EA580C] group-hover:bg-[#EA580C] group-hover:text-white',
    activePill: 'bg-teal-100 text-teal-900 ring-1 ring-teal-500',
    cardHoverBorder: 'hover:border-orange-400 hover:shadow-md',
  },
  'great-depression-1929': {
    accentText: 'text-[#8C6B2E]',
    accentBadge: 'border-red-300 bg-red-50 text-red-950',
    accentDot: 'bg-[#9E2A2B]',
    primaryBtn:
      'bg-[#8C6B2E] text-white btn-ink-white hover:bg-[#735622] shadow-[0_6px_18px_rgba(140,107,46,0.22)]',
    termHighlight:
      'text-[#8C6B2E] decoration-[#9E2A2B]/70 hover:bg-amber-100 hover:text-[#5C441A]',
    choiceBadge:
      'border-amber-300 bg-stone-100 text-[#8C6B2E] group-hover:border-[#8C6B2E] group-hover:bg-[#8C6B2E] group-hover:text-white',
    activePill: 'bg-red-100 text-red-950 ring-1 ring-[#9E2A2B]/60',
    cardHoverBorder: 'hover:border-[#B89758] hover:shadow-md',
  },
};

function buildLightTheme(id: ScenarioThemeId): RoleThemeStyles {
  const base = DARK_ROLE_THEMES[id];
  const acc = LIGHT_ACCENTS[id];
  return {
    ...base,
    appearance: 'light',
    pageBg:
      'bg-[#F5F3EE] bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.9),_rgba(241,245,249,0.5)_55%,_transparent_80%)]',
    headerBg: 'bg-white/92',
    headerBorder: 'border-slate-200',
    cardSurface:
      'border-slate-200/95 bg-white shadow-[0_8px_28px_rgba(15,23,42,0.06)]',
    cardFrameClass: '',
    elevatedSurface:
      'border-slate-300/90 bg-gradient-to-b from-white to-[#F8FAFC] shadow-[0_14px_36px_rgba(15,23,42,0.09)]',
    recessedBox: 'border-slate-200/90 bg-[#F8FAFC]',
    secondaryBtn:
      'border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50 hover:text-slate-950',
    ...acc,
  };
}

function buildColorfulTheme(id: ScenarioThemeId): RoleThemeStyles {
  const base = DARK_ROLE_THEMES[id];
  return {
    ...base,
    appearance: 'colorful',
    pageBg:
      'bg-[#1E1B4B] bg-[radial-gradient(ellipse_at_top_left,_rgba(6,182,212,0.22),_transparent_52%),radial-gradient(ellipse_at_bottom_right,_rgba(244,63,94,0.18),_transparent_55%)]',
    headerBg: 'bg-[#1E1B4B]/90',
    headerBorder: 'border-indigo-400/35',
    cardSurface:
      'border-indigo-400/35 bg-[#2A2568]/90 backdrop-blur-md shadow-[0_12px_36px_rgba(15,10,45,0.48)]',
    cardHoverBorder: 'hover:border-[#06B6D4]/80 hover:bg-[#312E81]/95',
    cardFrameClass: 'ring-1 ring-inset ring-cyan-300/15',
    elevatedSurface:
      'border-[#06B6D4]/55 bg-gradient-to-b from-[#312E81]/96 to-[#1E1B4B]/96 ring-1 ring-inset ring-rose-400/20',
    recessedBox: 'border-indigo-400/25 bg-[#171440]/85',
    accentText: 'text-cyan-300',
    accentBadge: 'border-cyan-400/45 bg-cyan-400/15 text-cyan-200',
    accentDot: 'bg-[#06B6D4]',
    primaryBtn:
      'bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-[#F43F5E] text-white btn-ink-white hover:brightness-110 shadow-[0_6px_24px_rgba(6,182,212,0.32)]',
    secondaryBtn:
      'border-indigo-400/40 bg-[#2A2568] text-indigo-100 hover:border-cyan-400/75 hover:text-white',
    termHighlight:
      'text-amber-300 decoration-cyan-400/80 hover:bg-cyan-400/20 hover:text-amber-200',
    choiceBadge:
      'border-cyan-400/45 bg-[#171440] text-cyan-300 group-hover:border-[#F43F5E] group-hover:bg-[#F43F5E] group-hover:text-white',
    activePill: 'bg-cyan-400/25 text-cyan-200 ring-1 ring-cyan-300/70',
    topRule:
      'bg-gradient-to-r from-[#06B6D4] via-[#F59E0B] to-[#F43F5E]',
  };
}

export const ROLE_THEMES = DARK_ROLE_THEMES;
export const HUB_DEFAULT_THEME: RoleThemeStyles = DARK_ROLE_THEMES['corporate-cfo'];

export function getRoleTheme(
  themeId?: ScenarioThemeId | null,
  appearance: AppearanceMode = 'dark'
): RoleThemeStyles {
  const resolvedId: ScenarioThemeId =
    themeId && DARK_ROLE_THEMES[themeId] ? themeId : 'corporate-cfo';
  if (appearance === 'light') return buildLightTheme(resolvedId);
  if (appearance === 'colorful') return buildColorfulTheme(resolvedId);
  return DARK_ROLE_THEMES[resolvedId];
}
