import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, Coins, Lightbulb, Timer } from "lucide-react";
import LetterGrid from "@/components/game/LetterGrid";
import { LEVELS, getCoinsForScore, isValidWord, findAllGridWords } from "@/data/wordLevels";
import { useGame } from "@/contexts/GameContext";
import { CURRENT_LEVEL_STORAGE_KEY, UNLOCKED_LEVEL_STORAGE_KEY, getStoredNumericValue } from "@/lib/gameStorage";
import { playHintUsed, playLevelComplete, playTimesUp, startBgm, stopBgm, stopHomeBgm } from "@/utils/sounds";
import { shuffleGrid } from "@/utils/shuffle";
import { toast } from "@/hooks/use-toast";
import CoinShopModal from "@/components/game/CoinShopModal";

const GamePage: React.FC = () => {
  const navigate = useNavigate();
  const { levelId: routeLevelId } = useParams<{ levelId: string }>();
  const [searchParams] = useSearchParams();

  const { coins, addCoins, spendCoins, completeLevel, addFoundWord, resetFoundWords, unlockedLevel, soundEnabled, currentLevel, setCurrentLevel } = useGame();

  const maxLevelId = LEVELS[LEVELS.length - 1]?.id ?? 1;
  const fallbackLevel = Math.min(Math.max(currentLevel || getStoredNumericValue(CURRENT_LEVEL_STORAGE_KEY, 1), 1), maxLevelId);
  const rawLevelId = routeLevelId ?? searchParams.get("level") ?? `${fallbackLevel}`;
  const parsedLevelId = Number.parseInt(rawLevelId, 10);
  const levelId = Number.isNaN(parsedLevelId) ? fallbackLevel : Math.min(Math.max(parsedLevelId, 1), maxLevelId);
  const level = LEVELS.find((l) => l.id === levelId) || LEVELS[0];
  const allowedLevel = Math.min(Math.max(unlockedLevel, getStoredNumericValue(UNLOCKED_LEVEL_STORAGE_KEY, unlockedLevel)), maxLevelId);

  const [score, setScore] = useState(0);
  const [wordsFound, setWordsFound] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState(level.timeLimit);
  const [gameState, setGameState] = useState<"playing" | "won" | "lost">("playing");
  const [hintCells, setHintCells] = useState<string[]>([]);
  const [activeGrid, setActiveGrid] = useState<string[][]>(level.grid);
  const [showCoinShop, setShowCoinShop] = useState(false);

  // Redirect legacy /game?level= to /level/:id, and lock check
  useEffect(() => {
    if (levelId > allowedLevel) {
      navigate(`/level/${allowedLevel}`, { replace: true });
      return;
    }
    if (!routeLevelId) {
      navigate(`/level/${levelId}`, { replace: true });
    }
  }, [allowedLevel, levelId, navigate, routeLevelId]);

  // Reset game state only when the actual level changes.
  useEffect(() => {
    setCurrentLevel(levelId);
    setScore(0);
    setWordsFound([]);
    setTimeLeft(level.timeLimit);
    setGameState("playing");
    setHintCells([]);
    setActiveGrid(shuffleGrid(level.grid));
  }, [levelId, level.timeLimit, setCurrentLevel]);

  // Background music
  useEffect(() => {
    stopHomeBgm();
    if (soundEnabled && gameState === "playing") {
      startBgm();
    } else {
      stopBgm();
    }
    return () => stopBgm();
  }, [soundEnabled, gameState]);

  // Pre-compute all possible words in the active grid for hints
  const allGridWords = useMemo(() => findAllGridWords(activeGrid), [activeGrid]);

  // Timer
  useEffect(() => {
    if (gameState !== "playing") return;
    if (timeLeft <= 0) {
      setGameState("lost");
      if (soundEnabled) playTimesUp();
      return;
    }
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, gameState]);

  // Check win
  useEffect(() => {
    if (score >= level.targetScore && gameState === "playing") {
      setGameState("won");
      // completeLevel and addCoins are called here so state is ready before navigating
      completeLevel(level.id);
      addCoins(getCoinsForScore(score));
      if (soundEnabled) playLevelComplete();
    }
  }, [score, level.targetScore, gameState, level.id, completeLevel, addCoins, soundEnabled]);

  const handleWordFound = useCallback((word: string, wordScore: number) => {
    setScore((s) => s + wordScore);
    setWordsFound((w) => [...w, word]);
    addFoundWord(level.id, word);
  }, [addFoundWord, level.id]);

  const handleHint = () => {
    if (coins < 50) return;
    // Smart pick: real unfound words, prefer 4-5 letters for friendliness
    const unfound = allGridWords.filter((w) => !wordsFound.includes(w.word) && w.word.length >= 3);
    if (unfound.length === 0) {
      toast({ title: "No more words!", description: "You've found everything findable." });
      return;
    }
    const scored = unfound
      .map((w) => {
        const len = w.word.length;
        // Sweet spot 4-5 letters, then 6, then 3
        const score = len === 4 ? 100 : len === 5 ? 95 : len === 6 ? 70 : len === 3 ? 30 : 50;
        return { ...w, score };
      })
      .sort((a, b) => b.score - a.score);

    // Pick from top 5 candidates
    const pool = scored.slice(0, Math.min(5, scored.length));
    const pick = pool[Math.floor(Math.random() * pool.length)];

    if (spendCoins(50)) {
      if (soundEnabled) playHintUsed();
      // Highlight start + end cell so user sees the path direction
      const cells = [
        `${pick.path[0].row}-${pick.path[0].col}`,
        `${pick.path[pick.path.length - 1].row}-${pick.path[pick.path.length - 1].col}`,
      ];
      setHintCells(cells);
      toast({
        title: `Hint: ${pick.word.length} letters`,
        description: `Starts with "${pick.word[0]}" • ends with "${pick.word[pick.word.length - 1]}"`,
      });
      setTimeout(() => setHintCells([]), 5000);
    }
  };

  const handleRestart = () => {
    setScore(0);
    setWordsFound([]);
    setTimeLeft(level.timeLimit);
    setGameState("playing");
    setHintCells([]);
    resetFoundWords(level.id);
    setActiveGrid(shuffleGrid(level.grid));
  };

  const handleNextLevel = useCallback(() => {
    const nextLevel = Math.min(level.id + 1, maxLevelId);
    setCurrentLevel(nextLevel);
    navigate(`/level/${nextLevel}`);
  }, [level.id, maxLevelId, navigate, setCurrentLevel]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  const progress = Math.min((score / level.targetScore) * 100, 100);

  return (
    <div className="game-shell min-h-screen bg-background flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3">
        <button onClick={() => navigate("/")} className="p-2 rounded-xl bg-muted hover:bg-muted/80">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>

        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary font-display font-bold text-sm text-secondary-foreground">
          <Timer className="w-4 h-4" />
          {formatTime(timeLeft)}
        </div>

        <button
          onClick={() => setShowCoinShop(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-coin/20 font-display font-bold text-sm text-coin-foreground hover:bg-coin/30 transition-colors"
        >
          <Coins className="w-4 h-4 text-coin" />
          {coins}
          <span className="text-xs opacity-70 ml-0.5">+</span>
        </button>
      </div>

      {/* Score & Progress */}
      <div className="px-6 py-2">
        <div className="flex items-center justify-between mb-1.5">
          <span className="font-display font-bold text-lg">Level {level.id}</span>
          <span className="font-body text-sm text-muted-foreground">
            {score} / {level.targetScore}
          </span>
        </div>
        <div className="h-3 rounded-full bg-muted overflow-hidden">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs font-body text-muted-foreground">
            Words: {wordsFound.length}
          </span>
          <button
            onClick={handleHint}
            disabled={coins < 50}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-secondary text-secondary-foreground text-xs font-body font-medium hover:opacity-80 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            Hint (50 🪙)
          </button>
        </div>
      </div>

      {/* Game Grid */}
      <div className="game-board flex-1 flex flex-col items-center justify-center px-4 py-4 overflow-hidden">
        {gameState === "playing" ? (
          <LetterGrid
            grid={activeGrid}
            onWordFound={handleWordFound}
            foundWords={wordsFound}
            hintCells={hintCells}
          />
        ) : (
          <div className="text-center space-y-4">
            <div className="text-6xl">{gameState === "won" ? "🎉" : "⏰"}</div>
            <h2 className="font-display font-black text-3xl text-foreground">
              {gameState === "won" ? "Level Complete!" : "Time's Up!"}
            </h2>
            <p className="font-body text-muted-foreground">
              {gameState === "won"
                ? `Score: ${score} • Earned ${getCoinsForScore(score)} coins!`
                : `Score: ${score} / ${level.targetScore}`}
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={handleRestart}
                className="px-6 py-3 rounded-xl bg-secondary text-secondary-foreground font-display font-bold hover:opacity-90"
              >
                Retry
              </button>
              {gameState === "won" && level.id < maxLevelId && (
                <button
                  onClick={handleNextLevel}
                  className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-display font-bold hover:opacity-90"
                >
                  Next Level
                </button>
              )}
              <button
                onClick={() => navigate("/")}
                className="px-6 py-3 rounded-xl bg-muted text-muted-foreground font-display font-bold hover:opacity-90"
              >
                Home
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Found words */}
      {wordsFound.length > 0 && gameState === "playing" && (
        <div className="px-6 pb-4">
          <div className="flex flex-wrap gap-1.5">
            {wordsFound.map((w, i) => (
              <span key={i} className="px-2 py-0.5 rounded-md bg-success/20 text-success text-xs font-body font-medium">
                {w}
              </span>
            ))}
          </div>
        </div>
      )}
      <CoinShopModal open={showCoinShop} onClose={() => setShowCoinShop(false)} />
    </div>
  );
};

export default GamePage;
