import React from 'react';
import type {
  BilingualText,
  LanguageMode,
  SecondaryLanguage,
} from '../types/simulator';
import { parseInteractiveText } from '../utils/gameLogic';
import { GLOSSARY_TERMS } from '../data/glossary';
import {
  interpolatePlayerText,
  usePlayerName,
} from '../context/PlayerNameContext';

interface InteractiveTextProps {
  text: string;
  learnedTerms: Set<string>;
  onTermClick: (termId: string) => void;
  className?: string;
  termHighlightClass?: string;
}

export const InteractiveText: React.FC<InteractiveTextProps> = ({
  text,
  learnedTerms,
  onTermClick,
  className = '',
  termHighlightClass = 'text-emerald-300 decoration-emerald-500/60 hover:bg-emerald-500/15 hover:text-emerald-200',
}) => {
  const segments = parseInteractiveText(text);

  return (
    <span className={className}>
      {segments.map((segment, idx) => {
        if (segment.type === 'text') {
          return <React.Fragment key={idx}>{segment.content}</React.Fragment>;
        }
        const term = GLOSSARY_TERMS[segment.termId];
        const isLearned = learnedTerms.has(segment.termId);

        return (
          <button
            key={`${segment.termId}-${idx}`}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onTermClick(segment.termId);
            }}
            title={
              term
                ? `${term.termEn} · ${term.termTr}`
                : 'Inspect term'
            }
            className={`inline-flex items-baseline gap-1 rounded-md px-1.5 py-0.5 -mx-0.5 font-medium underline decoration-dashed underline-offset-4 transition-all active:scale-[0.97] focus:outline-none focus-visible:ring-1 focus-visible:ring-white/50 cursor-pointer ${termHighlightClass}`}
          >
            <span>{segment.label}</span>
            {isLearned && (
              <span
                className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 self-center shrink-0"
                aria-label="Learned"
              />
            )}
          </button>
        );
      })}
    </span>
  );
};

interface BilingualBlockProps {
  text: BilingualText;
  language: LanguageMode;
  dualSecondary: SecondaryLanguage;
  learnedTerms: Set<string>;
  onTermClick: (termId: string) => void;
  primaryClassName?: string;
  secondaryClassName?: string;
  termHighlightClass?: string;
  as?: 'p' | 'div' | 'span';
}

export const BilingualBlock: React.FC<BilingualBlockProps> = ({
  text,
  language,
  dualSecondary,
  learnedTerms,
  onTermClick,
  primaryClassName = 'text-slate-100',
  secondaryClassName = 'text-slate-400',
  termHighlightClass,
  as = 'div',
}) => {
  const Wrapper = as;
  const { playerName, titlePrefix } = usePlayerName();

  const enText = interpolatePlayerText(text.en, 'en', playerName, titlePrefix);
  const trText = interpolatePlayerText(text.tr, 'tr', playerName, titlePrefix);
  const azText = interpolatePlayerText(
    text.az ?? text.tr,
    'az',
    playerName,
    titlePrefix
  );

  if (language === 'en') {
    return (
      <Wrapper className={primaryClassName}>
        <InteractiveText
          text={enText}
          learnedTerms={learnedTerms}
          onTermClick={onTermClick}
          termHighlightClass={termHighlightClass}
        />
      </Wrapper>
    );
  }

  if (language === 'tr') {
    return (
      <Wrapper className={primaryClassName}>
        <InteractiveText
          text={trText}
          learnedTerms={learnedTerms}
          onTermClick={onTermClick}
          termHighlightClass={termHighlightClass}
        />
      </Wrapper>
    );
  }

  if (language === 'az') {
    return (
      <Wrapper className={primaryClassName}>
        <InteractiveText
          text={azText}
          learnedTerms={learnedTerms}
          onTermClick={onTermClick}
          termHighlightClass={termHighlightClass}
        />
      </Wrapper>
    );
  }

  // Dual mode: EN primary + selected TR or AZ secondary
  const secondaryStr = dualSecondary === 'az' ? azText : trText;
  const badgeCode = dualSecondary === 'az' ? 'AZ' : 'TR';

  if (as === 'span') {
    return (
      <span className="inline-flex flex-col gap-0.5">
        <span className={primaryClassName}>
          <InteractiveText
            text={enText}
            learnedTerms={learnedTerms}
            onTermClick={onTermClick}
            termHighlightClass={termHighlightClass}
          />
        </span>
        <span className={`text-[0.86em] font-normal ${secondaryClassName}`}>
          <InteractiveText
            text={secondaryStr}
            learnedTerms={learnedTerms}
            onTermClick={onTermClick}
            termHighlightClass={termHighlightClass}
          />
        </span>
      </span>
    );
  }

  return (
    <div className="space-y-1.5">
      <div className={primaryClassName}>
        <InteractiveText
          text={enText}
          learnedTerms={learnedTerms}
          onTermClick={onTermClick}
          termHighlightClass={termHighlightClass}
        />
      </div>
      <div
        className={`border-l-2 border-white/15 pl-3 text-[0.88em] leading-relaxed ${secondaryClassName}`}
      >
        <span className="mr-1.5 inline-block rounded bg-white/10 px-1 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-slate-300">
          {badgeCode}
        </span>
        <InteractiveText
          text={secondaryStr}
          learnedTerms={learnedTerms}
          onTermClick={onTermClick}
          termHighlightClass={termHighlightClass}
        />
      </div>
    </div>
  );
};
