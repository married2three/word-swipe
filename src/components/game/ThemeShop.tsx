import React from "react";
import { Check, Coins, Lock } from "lucide-react";
import { THEMES } from "@/data/themes";
import { useGame } from "@/contexts/GameContext";

const ThemeShop: React.FC = () => {
  const { coins, activeTheme, unlockedThemes, setActiveTheme, purchaseTheme } = useGame();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-xs font-body text-muted-foreground">
          Buy themes with your coins
        </p>
        <div className="flex items-center gap-1 text-xs font-display font-bold text-foreground">
          <Coins className="w-3.5 h-3.5 text-coin" /> {coins}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 max-h-[260px] overflow-y-auto pr-1">
        {THEMES.map((t) => {
          const owned = unlockedThemes.includes(t.id);
          const active = activeTheme === t.id;
          const canAfford = coins >= t.cost;
          return (
            <button
              key={t.id}
              onClick={() => (owned ? setActiveTheme(t.id) : purchaseTheme(t.id))}
              disabled={!owned && !canAfford}
              className={`relative text-left p-2.5 rounded-2xl border-2 transition-all active:scale-95 disabled:opacity-50 ${
                active ? "border-primary shadow-md" : "border-border hover:border-primary/60"
              }`}
            >
              <div className="flex gap-0.5 mb-2 h-8 rounded-lg overflow-hidden">
                {t.preview.map((c, i) => (
                  <div key={i} className="flex-1" style={{ background: c }} />
                ))}
              </div>
              <div className="flex items-center gap-1">
                <span className="text-base">{t.emoji}</span>
                <span className="font-display font-bold text-xs text-foreground truncate">
                  {t.name}
                </span>
              </div>
              <div className="mt-1 flex items-center justify-between">
                {active ? (
                  <span className="flex items-center gap-1 text-[10px] font-body font-bold text-success">
                    <Check className="w-3 h-3" /> Active
                  </span>
                ) : owned ? (
                  <span className="text-[10px] font-body text-muted-foreground">Tap to use</span>
                ) : (
                  <span className="flex items-center gap-1 text-[10px] font-body font-bold text-foreground">
                    <Coins className="w-3 h-3 text-coin" /> {t.cost}
                  </span>
                )}
                {!owned && (
                  <Lock className="w-3 h-3 text-muted-foreground" />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ThemeShop;