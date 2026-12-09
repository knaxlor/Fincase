import React, { useMemo, useState } from 'react';
import {
  X,
  CheckCircle2,
  Search,
  BookOpen,
  Briefcase,
  ChevronLeft,
} from 'lucide-react';
import type {
  GlossaryTerm,
  LanguageMode,
  SecondaryLanguage,
} from '../types/simulator';
import type { RoleThemeStyles } from '../utils/themes';
import { GLOSSARY_LIST, GLOSSARY_TERMS } from '../data/glossary';

interface GlossaryDrawerProps {
  isOpen: boolean;
  selectedTermId: string | null;
  learnedTerms: Set<string>;
  language: LanguageMode;
  dualSecondary: SecondaryLanguage;
  theme: RoleThemeStyles;
  onClose: () => void;
  onSelectTerm: (termId: string | null) => void;
}

export const GlossaryDrawer: React.FC<GlossaryDrawerProps> = ({
  isOpen,
  selectedTermId,
  learnedTerms,
  language,
  dualSecondary,
  theme,
  onClose,
  onSelectTerm,
}) => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'learned'>('all');

  const selectedTerm: GlossaryTerm | null = selectedTermId
    ? GLOSSARY_TERMS[selectedTermId] ?? null
    : null;

  const filteredTerms = useMemo(() => {
    const q = search.trim().toLowerCase();
    return GLOSSARY_LIST.filter((term) => {
      if (filter === 'learned' && !learnedTerms.has(term.id)) return false;
      if (!q) return true;
      return (
        term.termEn.toLowerCase().includes(q) ||
        term.termTr.toLowerCase().includes(q) ||
        (term.termAz?.toLowerCase().includes(q) ?? false) ||
        term.category.toLowerCase().includes(q)
      );
    });
  }, [search, filter, learnedTerms]);

  if (!isOpen) return null;

  const isLight = theme.appearance === 'light';
  const isColorful = theme.appearance === 'colorful';

  const backdropClass = isLight
    ? 'bg-slate-900/40'
    : isColorful
      ? 'bg-[#0C0A24]/75'
      : 'bg-black/75';

  const sheetClass = isLight
    ? 'border-slate-200 bg-white text-slate-900 shadow-[0_-12px_40px_rgba(15,23,42,0.14)] sm:shadow-2xl'
    : isColorful
      ? 'border-indigo-400/35 bg-[#1E1B4B] text-indigo-50 shadow-[0_0_42px_rgba(15,10,45,0.7)]'
      : 'border-white/15 bg-[#0F1420] text-slate-100 shadow-2xl';

  const dividerClass = isLight
    ? 'border-slate-200'
    : isColorful
      ? 'border-indigo-400/25'
      : 'border-white/10';

  const innerCardClass = isLight
    ? 'border-slate-200 bg-[#F8FAFC]'
    : isColorful
      ? 'border-indigo-400/30 bg-[#272463]'
      : 'border-white/10 bg-black/30';

  const listCardClass = isLight
    ? 'border-slate-200 bg-[#F8FAFC] hover:border-slate-300 hover:bg-white'
    : isColorful
      ? 'border-indigo-400/30 bg-[#272463] hover:border-cyan-400/65 hover:bg-[#312E81]'
      : 'border-white/10 bg-black/25 hover:border-white/25 hover:bg-white/5';

  const inputClass = isLight
    ? 'border-slate-200 bg-[#F8FAFC] text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:bg-white'
    : isColorful
      ? 'border-indigo-400/30 bg-[#272463] text-white placeholder:text-indigo-300/65 focus:border-cyan-400/75'
      : 'border-white/10 bg-black/35 text-slate-100 placeholder:text-slate-500 focus:border-white/30';

  const segmentedWrapClass = isLight
    ? 'border-slate-200 bg-slate-100'
    : isColorful
      ? 'border-indigo-400/30 bg-[#272463]'
      : 'border-white/10 bg-black/35';

  const activeAllTabClass = isLight
    ? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-200'
    : isColorful
      ? 'bg-cyan-400/25 text-cyan-100 ring-1 ring-cyan-300/60'
      : 'bg-white/15 text-white';

  const activeLearnedTabClass = isLight
    ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-300'
    : isColorful
      ? 'bg-emerald-400/25 text-emerald-200 ring-1 ring-emerald-300/50'
      : 'bg-emerald-500/20 text-emerald-300';

  const inactiveTabClass = isLight
    ? 'text-slate-500 hover:text-slate-800'
    : isColorful
      ? 'text-indigo-200/75 hover:text-white'
      : 'text-slate-400 hover:text-slate-200';

  const learnedPercent = Math.round(
    (learnedTerms.size / GLOSSARY_LIST.length) * 100
  );

  const secondaryLang: SecondaryLanguage =
    language === 'az' || (language === 'dual' && dualSecondary === 'az')
      ? 'az'
      : 'tr';

  const getSecondaryTermName = (term: GlossaryTerm) =>
    secondaryLang === 'az' ? (term.termAz ?? term.termTr) : term.termTr;

  const getSecondaryDefinition = (term: GlossaryTerm) =>
    secondaryLang === 'az'
      ? (term.definitionAz ?? term.definitionTr)
      : term.definitionTr;

  const getSecondaryBusiness = (term: GlossaryTerm) =>
    secondaryLang === 'az'
      ? (term.businessMeaning.az ?? term.businessMeaning.tr)
      : term.businessMeaning.tr;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-end sm:items-stretch"
      role="dialog"
      aria-modal="true"
      aria-label="Glossary"
    >
      {/* Backdrop */}
      <div
        className={`fixed inset-0 backdrop-blur-xs transition-opacity ${backdropClass}`}
        onClick={onClose}
      />

      {/* Mobile Bottom Sheet (<640px) / Desktop Side Drawer (>=640px) */}
      <div
        className={`relative z-10 flex max-h-[85vh] w-full flex-col overflow-hidden rounded-t-3xl border-t sm:max-h-none sm:h-full sm:max-w-md sm:rounded-none sm:border-l sm:border-t-0 animate-bottom-sheet sm:animate-slide-up pb-safe ${sheetClass}`}
      >
        {/* Role Accent Top Rule */}
        <div className={`h-1 w-full shrink-0 ${theme.topRule}`} />

        {/* Mobile Drag Handle */}
        <div
          className="flex justify-center pt-2.5 pb-1 sm:hidden cursor-pointer"
          onClick={onClose}
        >
          <div
            className={`h-1.5 w-11 rounded-full ${
              isLight
                ? 'bg-slate-300'
                : isColorful
                  ? 'bg-indigo-300/50'
                  : 'bg-slate-600/80'
            }`}
          />
        </div>

        {/* Header */}
        <div
          className={`flex items-center justify-between border-b px-4 sm:px-5 py-3 ${dividerClass}`}
        >
          <div className="flex items-center gap-2">
            {selectedTerm ? (
              <button
                type="button"
                onClick={() => onSelectTerm(null)}
                className={`inline-flex min-h-[44px] items-center gap-1 rounded-xl border px-3 text-xs font-medium active:scale-[0.97] cursor-pointer transition-colors ${theme.secondaryBtn}`}
              >
                <ChevronLeft className="h-4 w-4" />
                <span>
                  {language === 'tr'
                    ? 'Tümü'
                    : language === 'az'
                      ? 'Hamısı'
                      : 'All'}
                </span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <BookOpen className={`h-4 w-4 ${theme.accentText}`} />
                <h2
                  className={`text-sm font-semibold tracking-wide ${
                    isLight ? 'text-slate-900' : 'text-white'
                  }`}
                >
                  {language === 'tr'
                    ? 'Sözlük'
                    : language === 'az'
                      ? 'Lüğət'
                      : 'Glossary'}
                </h2>
                <span
                  className={`rounded-md px-2 py-0.5 text-[11px] font-semibold tabular-nums ${
                    isLight
                      ? 'bg-slate-100 text-slate-700'
                      : isColorful
                        ? 'bg-indigo-500/30 text-cyan-200'
                        : 'bg-white/8 text-slate-300'
                  }`}
                >
                  {learnedTerms.size}/{GLOSSARY_LIST.length}
                </span>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close glossary"
            className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition-colors active:scale-[0.95] cursor-pointer ${
              isLight
                ? 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                : isColorful
                  ? 'text-indigo-200 hover:bg-indigo-500/30 hover:text-white'
                  : 'text-slate-400 hover:bg-white/10 hover:text-white'
            }`}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-4">
          {selectedTerm ? (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                      isLight
                        ? 'bg-slate-100 text-slate-600'
                        : isColorful
                          ? 'bg-indigo-500/30 text-indigo-200'
                          : 'bg-white/8 text-slate-400'
                    }`}
                  >
                    {selectedTerm.category}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                      isLight
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                        : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                    }`}
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    {language === 'tr'
                      ? 'Öğrenildi'
                      : language === 'az'
                        ? 'Öyrənildi'
                        : 'Learned'}
                  </span>
                </div>

                <h3
                  className={`text-xl font-bold tracking-tight ${theme.accentText}`}
                >
                  {selectedTerm.termEn}
                </h3>

                <p
                  className={`text-sm font-medium ${
                    isLight
                      ? 'text-slate-700'
                      : isColorful
                        ? 'text-indigo-100'
                        : 'text-slate-300'
                  }`}
                >
                  <span
                    className={`mr-1.5 rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase ${
                      isLight
                        ? 'bg-slate-200/80 text-slate-700'
                        : isColorful
                          ? 'bg-indigo-500/35 text-cyan-200'
                          : 'bg-white/10 text-slate-300'
                    }`}
                  >
                    {secondaryLang.toUpperCase()}
                  </span>
                  {getSecondaryTermName(selectedTerm)}
                </p>
              </div>

              {/* English Definition */}
              <div className={`rounded-xl border p-3.5 space-y-1 ${innerCardClass}`}>
                <div
                  className={`text-[10px] font-semibold uppercase tracking-wider ${
                    isLight
                      ? 'text-slate-500'
                      : isColorful
                        ? 'text-cyan-300/80'
                        : 'text-slate-500'
                  }`}
                >
                  EN
                </div>
                <p
                  className={`text-sm leading-relaxed ${
                    isLight
                      ? 'text-slate-800'
                      : isColorful
                        ? 'text-indigo-50'
                        : 'text-slate-200'
                  }`}
                >
                  {selectedTerm.definitionEn}
                </p>
              </div>

              {/* Secondary Definition (TR or AZ) */}
              <div className={`rounded-xl border p-3.5 space-y-1 ${innerCardClass}`}>
                <div
                  className={`text-[10px] font-semibold uppercase tracking-wider ${
                    isLight
                      ? 'text-slate-500'
                      : isColorful
                        ? 'text-cyan-300/80'
                        : 'text-slate-500'
                  }`}
                >
                  {secondaryLang.toUpperCase()}
                </div>
                <p
                  className={`text-sm leading-relaxed ${
                    isLight
                      ? 'text-slate-800'
                      : isColorful
                        ? 'text-indigo-50'
                        : 'text-slate-200'
                  }`}
                >
                  {getSecondaryDefinition(selectedTerm)}
                </p>
              </div>

              {/* Practical Meaning */}
              <div className={`rounded-xl border p-3.5 space-y-2 ${theme.accentBadge}`}>
                <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider">
                  <Briefcase className="h-3.5 w-3.5" />
                  <span>
                    {language === 'tr'
                      ? 'Pratik Anlamı'
                      : language === 'az'
                        ? 'Praktiki Mənası'
                        : 'In Practice'}
                  </span>
                </div>
                {(language === 'en' || language === 'dual') && (
                  <p
                    className={`text-sm leading-relaxed ${
                      isLight ? 'text-slate-900' : 'text-slate-100'
                    }`}
                  >
                    {selectedTerm.businessMeaning.en}
                  </p>
                )}
                {(language === 'tr' || language === 'az' || language === 'dual') && (
                  <p
                    className={`text-sm leading-relaxed ${
                      language === 'dual'
                        ? isLight
                          ? 'border-l-2 border-slate-400/50 pl-3 text-slate-700'
                          : 'border-l-2 border-white/25 pl-3 text-slate-300'
                        : isLight
                          ? 'text-slate-900'
                          : 'text-slate-100'
                    }`}
                  >
                    {getSecondaryBusiness(selectedTerm)}
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-3.5">
              {/* Compact Progress Bar */}
              <div
                className={`h-1.5 w-full overflow-hidden rounded-full ${
                  isLight
                    ? 'bg-slate-200'
                    : isColorful
                      ? 'bg-indigo-950/80'
                      : 'bg-white/10'
                }`}
              >
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    isColorful ? 'bg-cyan-400' : 'bg-emerald-500'
                  }`}
                  style={{ width: `${learnedPercent}%` }}
                />
              </div>

              {/* Search & Filter */}
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search
                    className={`pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 ${
                      isLight
                        ? 'text-slate-400'
                        : isColorful
                          ? 'text-indigo-300'
                          : 'text-slate-500'
                    }`}
                  />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={
                      language === 'tr'
                        ? 'Ara...'
                        : language === 'az'
                          ? 'Axtar...'
                          : 'Search...'
                    }
                    className={`min-h-[44px] w-full rounded-xl border py-2 pl-9 pr-3 text-sm focus:outline-none transition-colors ${inputClass}`}
                  />
                </div>
                <div
                  className={`inline-flex rounded-xl border p-0.5 ${segmentedWrapClass}`}
                >
                  <button
                    type="button"
                    onClick={() => setFilter('all')}
                    className={`min-h-[40px] rounded-lg px-3 text-xs font-semibold cursor-pointer transition-colors ${
                      filter === 'all' ? activeAllTabClass : inactiveTabClass
                    }`}
                  >
                    {language === 'tr'
                      ? 'Tümü'
                      : language === 'az'
                        ? 'Hamısı'
                        : 'All'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilter('learned')}
                    className={`min-h-[40px] rounded-lg px-3 text-xs font-semibold cursor-pointer transition-colors ${
                      filter === 'learned'
                        ? activeLearnedTabClass
                        : inactiveTabClass
                    }`}
                  >
                    {learnedTerms.size}
                  </button>
                </div>
              </div>

              {/* Term List */}
              {filteredTerms.length === 0 ? (
                <div
                  className={`rounded-xl border border-dashed py-10 text-center text-xs ${
                    isLight
                      ? 'border-slate-300 text-slate-500'
                      : isColorful
                        ? 'border-indigo-400/35 text-indigo-300/75'
                        : 'border-white/10 text-slate-500'
                  }`}
                >
                  {language === 'tr'
                    ? 'Sonuç yok.'
                    : language === 'az'
                      ? 'Nəticə yoxdur.'
                      : 'No results.'}
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredTerms.map((term) => {
                    const isLearned = learnedTerms.has(term.id);
                    return (
                      <button
                        key={term.id}
                        type="button"
                        onClick={() => onSelectTerm(term.id)}
                        className={`min-h-[52px] w-full rounded-xl border px-3.5 py-3 text-left transition-all active:scale-[0.98] cursor-pointer ${listCardClass}`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <div
                              className={`truncate text-sm font-semibold ${
                                isLight ? 'text-slate-900' : 'text-white'
                              }`}
                            >
                              {term.termEn}
                            </div>
                            <div
                              className={`truncate text-xs ${
                                isLight
                                  ? 'text-slate-600'
                                  : isColorful
                                    ? 'text-indigo-200/80'
                                    : 'text-slate-400'
                              }`}
                            >
                              {getSecondaryTermName(term)}
                            </div>
                          </div>
                          {isLearned && (
                            <CheckCircle2
                              className={`h-4 w-4 shrink-0 ${
                                isLight ? 'text-emerald-600' : 'text-emerald-400'
                              }`}
                            />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
