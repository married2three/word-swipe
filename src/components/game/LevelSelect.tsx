import React from "react";
import { LEVELS } from "@/data/wordLevels";
import { useGame } from "@/contexts/GameContext";
import { Lock, Star, ChevronRight } from "lucide-react";

interface LevelSelectProps {
  onSelectLevel: (levelId: number) => void;
}

const LevelSelect: React.FC<LevelSelectProps> = ({ onSelectLevel }) => {
  const { unlockedLevel } = useGame();

  return (
    <div className="space-y-3">
      <h2 className="font-display font-bold text-2xl text-foreground text-center mb-4">
        Select Level
      </h2>
      <div className="grid grid-cols-2 gap-3">
        {LEVELS.map((level) => {
          const unlocked = level.id <= unlockedLevel;
          const completed = level.id < unlockedLevel;
          return (
            <button
              key={level.id}
              onClick={() => unlocked && onSelectLevel(level.id)}
              disabled={!unlocked}
              className={`
                relative p-4 rounded-2xl font-display font-bold text-lg transition-all
                ${
                  unlocked
                    ? completed
                      ? "bg-success/20 border-2 border-success text-success hover:scale-105"
                      : "bg-primary/20 border-2 border-primary text-foreground hover:scale-105 hover:bg-primary/30"
                    : "bg-muted border-2 border-border text-muted-foreground opacity-60 cursor-not-allowed"
                }
              `}
            >
              <div className="flex items-center justify-between">
                <span>Level {level.id}</span>
                {!unlocked && <Lock className="w-4 h-4" />}
                {completed && <Star className="w-4 h-4 fill-current" />}
                {unlocked && !completed && <ChevronRight className="w-4 h-4" />}
              </div>
              <div className="text-xs font-body font-normal mt-1 opacity-70">
                Target: {level.targetScore}pts
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default LevelSelect;
