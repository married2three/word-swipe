import React, { useState, useRef, useCallback, useEffect } from "react";
import { isValidWord, getWordScore } from "@/data/wordLevels";
import { useGame } from "@/contexts/GameContext";
import { playWordFound, playInvalidWord, playLetterSelect } from "@/utils/sounds";

interface LetterGridProps {
  grid: string[][];
  onWordFound: (word: string, score: number) => void;
  foundWords: string[];
  hintCells?: string[]; // e.g. ["0-1", "1-2"]
}

interface CellPos {
  row: number;
  col: number;
}

const LetterGrid: React.FC<LetterGridProps> = ({ grid, onWordFound, foundWords, hintCells }) => {
  const { soundEnabled } = useGame();
  const [selectedCells, setSelectedCells] = useState<CellPos[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [lastWordResult, setLastWordResult] = useState<{ word: string; score: number; valid: boolean } | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cellRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const clearSelectionTimer = useRef<number | null>(null);
  const clearResultTimer = useRef<number | null>(null);
  const selectedCellsRef = useRef<CellPos[]>([]);
  const isDraggingRef = useRef(false);
  const size = grid.length;

  const getCellKey = (row: number, col: number) => `${row}-${col}`;

  const isSelected = (row: number, col: number) =>
    selectedCells.some((c) => c.row === row && c.col === col);

  const isAdjacent = (a: CellPos, b: CellPos) =>
    Math.abs(a.row - b.row) <= 1 && Math.abs(a.col - b.col) <= 1 && !(a.row === b.row && a.col === b.col);

  const getCurrentWord = () => selectedCells.map((c) => grid[c.row][c.col]).join("");

  const getCellFromPoint = (x: number, y: number): CellPos | null => {
    for (const [key, el] of cellRefs.current.entries()) {
      const rect = el.getBoundingClientRect();
      if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
        const [row, col] = key.split("-").map(Number);
        return { row, col };
      }
    }
    return null;
  };

  const clearTimers = useCallback(() => {
    if (clearSelectionTimer.current !== null) { window.clearTimeout(clearSelectionTimer.current); clearSelectionTimer.current = null; }
    if (clearResultTimer.current !== null) { window.clearTimeout(clearResultTimer.current); clearResultTimer.current = null; }
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const handleStart = (row: number, col: number) => {
    isDraggingRef.current = true;
    selectedCellsRef.current = [{ row, col }];
    setIsDragging(true);
    setSelectedCells([{ row, col }]);
    setLastWordResult(null);
    if (soundEnabled) playLetterSelect();
  };

  const handleMove = useCallback(
    (x: number, y: number) => {
      if (!isDraggingRef.current) return;
      const cell = getCellFromPoint(x, y);
      if (!cell) return;

      const current = selectedCellsRef.current;
      const lastCell = current[current.length - 1];
      if (lastCell && lastCell.row === cell.row && lastCell.col === cell.col) return;

      // Allow going back (undo last)
      if (current.length >= 2) {
        const prev = current[current.length - 2];
        if (prev.row === cell.row && prev.col === cell.col) {
          const next = current.slice(0, -1);
          selectedCellsRef.current = next;
          setSelectedCells(next);
          return;
        }
      }

      if (current.some((c) => c.row === cell.row && c.col === cell.col)) return;
      if (lastCell && !isAdjacent(lastCell, cell)) return;

      const next = [...current, cell];
      selectedCellsRef.current = next;
      setSelectedCells(next);
      if (soundEnabled) playLetterSelect();
    },
    [soundEnabled]
  );

  const handleEnd = useCallback(() => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
    const word = selectedCellsRef.current.map((c) => grid[c.row][c.col]).join("");
    if (word.length >= 3) {
      const valid = isValidWord(word) && !foundWords.includes(word.toUpperCase());
      if (valid) {
        const score = getWordScore(word);
        onWordFound(word.toUpperCase(), score);
        setLastWordResult({ word: word.toUpperCase(), score, valid: true });
        if (soundEnabled) playWordFound();
      } else {
        setLastWordResult({ word: word.toUpperCase(), score: 0, valid: false });
        if (soundEnabled) playInvalidWord();
      }
    }
    clearTimers();
    clearSelectionTimer.current = window.setTimeout(() => {
      selectedCellsRef.current = [];
      setSelectedCells([]);
    }, 200);
    clearResultTimer.current = window.setTimeout(() => setLastWordResult(null), 1500);
  }, [foundWords, onWordFound, soundEnabled, clearTimers, grid]);

  // Global listeners for stable touch/mouse tracking
  useEffect(() => {
    if (!isDragging) return;
    const onGlobalMouseMove = (e: MouseEvent) => handleMove(e.clientX, e.clientY);
    const onGlobalMouseUp = () => handleEnd();
    const onGlobalTouchMove = (e: TouchEvent) => { e.preventDefault(); const t = e.touches[0]; if (t) handleMove(t.clientX, t.clientY); };
    const onGlobalTouchEnd = () => handleEnd();
    const prevent = (e: Event) => e.preventDefault();
    window.addEventListener("mousemove", onGlobalMouseMove);
    window.addEventListener("mouseup", onGlobalMouseUp);
    window.addEventListener("touchmove", onGlobalTouchMove, { passive: false });
    window.addEventListener("touchend", onGlobalTouchEnd);
    window.addEventListener("touchcancel", onGlobalTouchEnd);
    window.addEventListener("gesturestart", prevent);
    window.addEventListener("gesturechange", prevent);
    return () => {
      window.removeEventListener("mousemove", onGlobalMouseMove);
      window.removeEventListener("mouseup", onGlobalMouseUp);
      window.removeEventListener("touchmove", onGlobalTouchMove);
      window.removeEventListener("touchend", onGlobalTouchEnd);
      window.removeEventListener("touchcancel", onGlobalTouchEnd);
      window.removeEventListener("gesturestart", prevent);
      window.removeEventListener("gesturechange", prevent);
    };
  }, [isDragging, handleEnd, handleMove]);

  const handleTouchStart = (row: number, col: number) => (e: React.TouchEvent) => {
    e.preventDefault();
    handleStart(row, col);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    e.preventDefault();
    const touch = e.touches[0];
    handleMove(touch.clientX, touch.clientY);
  };

  const handleMouseDown = (row: number, col: number) => () => handleStart(row, col);
  const handleMouseMove = (e: React.MouseEvent) => handleMove(e.clientX, e.clientY);

  const getLinePath = () => {
    if (selectedCells.length < 2) return null;
    const points: { x: number; y: number }[] = [];
    const gridRect = gridRef.current?.getBoundingClientRect();
    if (!gridRect) return null;

    for (const cell of selectedCells) {
      const el = cellRefs.current.get(getCellKey(cell.row, cell.col));
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      points.push({
        x: rect.left + rect.width / 2 - gridRect.left,
        y: rect.top + rect.height / 2 - gridRect.top,
      });
    }
    return points;
  };

  const linePath = getLinePath();

  // Dynamic cell size based on grid size
  const cellSizeClass = size <= 4
    ? "w-16 h-16 sm:w-20 sm:h-20 text-2xl sm:text-3xl"
    : size <= 5
    ? "w-14 h-14 sm:w-16 sm:h-16 text-xl sm:text-2xl"
    : "w-11 h-11 sm:w-14 sm:h-14 text-lg sm:text-xl";

  return (
    <div className="letter-grid-touch-lock relative flex flex-col items-center gap-3">
      {/* Current word display */}
      <div className="h-10 flex items-center justify-center">
        {lastWordResult ? (
          <div
            className={`px-4 py-1.5 rounded-full font-display font-bold text-sm ${
              lastWordResult.valid
                ? "bg-success text-success-foreground"
                : "bg-destructive/20 text-destructive"
            }`}
          >
            {lastWordResult.word} {lastWordResult.valid ? `(+${lastWordResult.score})` : "✗"}
          </div>
        ) : selectedCells.length > 0 ? (
          <div className="px-4 py-1.5 rounded-full bg-primary/30 font-display font-bold text-sm text-foreground">
            {getCurrentWord()}
          </div>
        ) : null}
      </div>

      {/* Grid */}
      <div
        ref={gridRef}
        className="letter-grid-touch-lock relative grid gap-2 p-3 rounded-2xl bg-primary/20 border-4 border-primary/40"
        style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`, touchAction: "none" }}
        onMouseMove={handleMouseMove}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleEnd}
      >
        {/* SVG line overlay */}
        {linePath && linePath.length >= 2 && (
          <svg
            className="absolute inset-0 z-10 pointer-events-none"
            style={{ width: "100%", height: "100%" }}
          >
            <polyline
              points={linePath.map((p) => `${p.x},${p.y}`).join(" ")}
              fill="none"
              stroke="hsl(var(--secondary))"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.7"
            />
          </svg>
        )}

        {grid.map((row, ri) =>
          row.map((letter, ci) => {
            const selected = isSelected(ri, ci);
            const isHinted = hintCells?.includes(getCellKey(ri, ci));
            return (
              <div
                key={getCellKey(ri, ci)}
                ref={(el) => {
                  if (el) cellRefs.current.set(getCellKey(ri, ci), el);
                }}
                onMouseDown={handleMouseDown(ri, ci)}
                onTouchStart={handleTouchStart(ri, ci)}
                className={`
                  relative z-20 ${cellSizeClass} flex items-center justify-center
                  rounded-xl cursor-pointer select-none transition-all duration-100
                  font-display font-black
                  ${
                    selected
                      ? "bg-primary text-primary-foreground scale-95 shadow-inner"
                      : isHinted
                      ? "bg-coin text-coin-foreground shadow-lg border-b-4 border-coin ring-4 ring-coin/50 animate-pulse"
                      : "bg-tile text-tile-foreground shadow-md hover:shadow-lg border-b-4 border-tile-border active:border-b-2 active:translate-y-0.5"
                  }
                `}
              >
                {letter}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default LetterGrid;
