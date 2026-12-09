import React, { createContext, useContext, useEffect, useState } from 'react';
import type { BilingualText } from '../types/simulator';

const PLAYER_NAME_KEY = 'fincase_player_name_v1';

interface PlayerNameContextValue {
  playerName: string;
  setPlayerName: (name: string) => void;
  titlePrefix: BilingualText | null;
  setTitlePrefix: (prefix: BilingualText | null) => void;
}

const PlayerNameContext = createContext<PlayerNameContextValue>({
  playerName: '',
  setPlayerName: () => {},
  titlePrefix: null,
  setTitlePrefix: () => {},
});

function loadPlayerName(): string {
  try {
    return localStorage.getItem(PLAYER_NAME_KEY) ?? '';
  } catch {
    return '';
  }
}

export const PlayerNameProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [playerName, setPlayerNameState] = useState<string>(loadPlayerName);
  const [titlePrefix, setTitlePrefix] = useState<BilingualText | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(PLAYER_NAME_KEY, playerName);
    } catch {
      // ignore storage quota errors
    }
  }, [playerName]);

  const setPlayerName = (name: string) => {
    setPlayerNameState(name.slice(0, 28));
  };

  return (
    <PlayerNameContext.Provider
      value={{ playerName, setPlayerName, titlePrefix, setTitlePrefix }}
    >
      {children}
    </PlayerNameContext.Provider>
  );
};

export function usePlayerName(): PlayerNameContextValue {
  return useContext(PlayerNameContext);
}

export function formatPlayerSalutation(
  lang: 'en' | 'tr' | 'az',
  rawName: string,
  titlePrefix?: BilingualText | null
): string {
  const clean = rawName.trim();
  const baseTitle = titlePrefix
    ? lang === 'tr'
      ? titlePrefix.tr
      : lang === 'az'
        ? (titlePrefix.az ?? titlePrefix.tr)
        : titlePrefix.en
    : lang === 'tr'
      ? 'Patron'
      : lang === 'az'
        ? 'Usta'
        : 'Owner';
  return clean ? `${baseTitle} ${clean}` : baseTitle;
}

export function interpolatePlayerText(
  text: string,
  lang: 'en' | 'tr' | 'az',
  rawName: string,
  titlePrefix?: BilingualText | null
): string {
  if (!text.includes('{player}')) return text;
  const salutation = formatPlayerSalutation(lang, rawName, titlePrefix);
  return text.replace(/\{player\}/g, salutation);
}
