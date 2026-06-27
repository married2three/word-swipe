export const GAME_STATE_STORAGE_KEY = "wordgame_state";
export const CURRENT_LEVEL_STORAGE_KEY = "wordgame_current_level";
export const UNLOCKED_LEVEL_STORAGE_KEY = "wordgame_unlocked_level";

export const getStoredNumericValue = (key: string, fallback: number) => {
  if (typeof window === "undefined") return fallback;
  const value = Number(window.localStorage.getItem(key));
  return Number.isFinite(value) && value > 0 ? value : fallback;
};

export const persistGameStateSnapshot = <T extends object>(state: T) => {
  const obj = state as { currentLevel?: number; unlockedLevel?: number };
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(GAME_STATE_STORAGE_KEY, JSON.stringify(state));
    if (typeof obj.currentLevel === "number") {
      window.localStorage.setItem(CURRENT_LEVEL_STORAGE_KEY, String(obj.currentLevel));
    }
    if (typeof obj.unlockedLevel === "number") {
      window.localStorage.setItem(UNLOCKED_LEVEL_STORAGE_KEY, String(obj.unlockedLevel));
    }
  } catch {
    // Ignore storage write failures.
  }
};