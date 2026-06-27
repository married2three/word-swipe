import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";
import {
  GAME_STATE_STORAGE_KEY,
  CURRENT_LEVEL_STORAGE_KEY,
  getStoredNumericValue,
  persistGameStateSnapshot,
} from "@/lib/gameStorage";
import { applyTheme, THEMES } from "@/data/themes";
import {
  requestNotificationPermission,
  startNotificationSchedule,
  stopNotificationSchedule,
} from "@/utils/notifications";

const AVATARS = ["😀","😎","🤓","🧑‍🎤","🦊","🐱","🐸","🦄","🐼","🦁","🐵","🐷"];

interface GameState {
  currentLevel: number;
  playerName: string;
  avatar: string;
  coins: number;
  unlockedLevel: number;
  foundWords: Record<number, string[]>; // levelId -> found words
  soundEnabled: boolean;
  activeTheme: string;
  unlockedThemes: string[];
  notificationsEnabled: boolean;
}

interface GameContextType extends GameState {
  setCurrentLevel: (level: number) => void;
  setPlayerName: (name: string) => void;
  setAvatar: (avatar: string) => void;
  addCoins: (amount: number) => void;
  spendCoins: (amount: number) => boolean;
  completeLevel: (levelId: number) => void;
  addFoundWord: (levelId: number, word: string) => void;
  resetFoundWords: (levelId: number) => void;
  toggleSound: () => void;
  setActiveTheme: (id: string) => void;
  purchaseTheme: (id: string) => boolean;
  toggleNotifications: () => Promise<void>;
  avatarOptions: string[];
}

const defaultState: GameState = {
  currentLevel: 1,
  playerName: "Player",
  avatar: "😀",
  coins: 100,
  unlockedLevel: 1,
  foundWords: {},
  soundEnabled: true,
  activeTheme: "default",
  unlockedThemes: ["default"],
  notificationsEnabled: false,
};

const GameContext = createContext<GameContextType | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GameState>(() => {
    const savedLevel = getStoredNumericValue(CURRENT_LEVEL_STORAGE_KEY, 1);
    try {
      const saved = localStorage.getItem(GAME_STATE_STORAGE_KEY);
      const parsed = saved ? { ...defaultState, ...JSON.parse(saved) } : defaultState;
      return { ...parsed, currentLevel: savedLevel || parsed.currentLevel };
    } catch {
      return { ...defaultState, currentLevel: savedLevel };
    }
  });

  const updateState = useCallback((updater: (s: GameState) => GameState) => {
    setState((current) => {
      const next = updater(current);
      persistGameStateSnapshot(next);
      return next;
    });
  }, []);

  useEffect(() => {
    persistGameStateSnapshot(state);
  }, [state]);

  // Apply theme whenever it changes
  useEffect(() => {
    applyTheme(state.activeTheme);
  }, [state.activeTheme]);

  // Manage notification schedule
  useEffect(() => {
    if (state.notificationsEnabled) {
      startNotificationSchedule(60);
    } else {
      stopNotificationSchedule();
    }
    return () => stopNotificationSchedule();
  }, [state.notificationsEnabled]);

  const setCurrentLevel = useCallback((level: number) => updateState(s => ({ ...s, currentLevel: Math.max(1, level) })), [updateState]);
  const setPlayerName = useCallback((name: string) => updateState(s => ({ ...s, playerName: name })), [updateState]);
  const setAvatar = useCallback((avatar: string) => updateState(s => ({ ...s, avatar })), [updateState]);
  const addCoins = useCallback((amount: number) => updateState(s => ({ ...s, coins: s.coins + amount })), [updateState]);
  const spendCoins = useCallback((amount: number) => {
    let didSpend = false;
    updateState(s => {
      if (s.coins < amount) return s;
      didSpend = true;
      return { ...s, coins: s.coins - amount };
    });
    return didSpend;
  }, [updateState]);
  const completeLevel = useCallback((levelId: number) =>
    updateState(s => ({ ...s, unlockedLevel: Math.max(s.unlockedLevel, levelId + 1) })), [updateState]);
  const addFoundWord = useCallback((levelId: number, word: string) =>
    updateState(s => ({
      ...s,
      foundWords: {
        ...s.foundWords,
        [levelId]: [...(s.foundWords[levelId] || []), word],
      },
    })), [updateState]);
  const resetFoundWords = useCallback((levelId: number) =>
    updateState(s => ({
      ...s,
      foundWords: { ...s.foundWords, [levelId]: [] },
    })), [updateState]);
  const toggleSound = useCallback(() => updateState(s => ({ ...s, soundEnabled: !s.soundEnabled })), [updateState]);

  const setActiveTheme = useCallback((id: string) => updateState(s => {
    if (!s.unlockedThemes.includes(id)) return s;
    return { ...s, activeTheme: id };
  }), [updateState]);

  const purchaseTheme = useCallback((id: string) => {
    let success = false;
    updateState(s => {
      if (s.unlockedThemes.includes(id)) {
        success = true;
        return { ...s, activeTheme: id };
      }
      const theme = THEMES.find(t => t.id === id);
      if (!theme) return s;
      if (s.coins < theme.cost) return s;
      success = true;
      return {
        ...s,
        coins: s.coins - theme.cost,
        unlockedThemes: [...s.unlockedThemes, id],
        activeTheme: id,
      };
    });
    return success;
  }, [updateState]);

  const toggleNotifications = useCallback(async () => {
    if (!state.notificationsEnabled) {
      const granted = await requestNotificationPermission();
      if (!granted) return;
      updateState(s => ({ ...s, notificationsEnabled: true }));
    } else {
      updateState(s => ({ ...s, notificationsEnabled: false }));
    }
  }, [state.notificationsEnabled, updateState]);

  return (
    <GameContext.Provider
      value={{
        ...state,
        setCurrentLevel,
        setPlayerName,
        setAvatar,
        addCoins,
        spendCoins,
        completeLevel,
        addFoundWord,
        resetFoundWords,
        toggleSound,
        setActiveTheme,
        purchaseTheme,
        toggleNotifications,
        avatarOptions: AVATARS,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used within GameProvider");
  return ctx;
}
