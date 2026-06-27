import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Coins, Settings, Info, Play, ChevronRight } from "lucide-react";
import { useGame } from "@/contexts/GameContext";
import ProfileModal from "@/components/game/ProfileModal";
import SettingsModal from "@/components/game/SettingsModal";
import AboutModal from "@/components/game/AboutModal";
import LevelSelect from "@/components/game/LevelSelect";
import { startHomeBgm, stopHomeBgm, stopBgm } from "@/utils/sounds";
import CoinShopModal from "@/components/game/CoinShopModal";

const Index: React.FC = () => {
  const navigate = useNavigate();
  const { playerName, avatar, coins, unlockedLevel, setCurrentLevel, soundEnabled } = useGame();
  const [showProfile, setShowProfile] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [showLevels, setShowLevels] = useState(false);
  const [showCoinShop, setShowCoinShop] = useState(false);

  useEffect(() => {
    stopBgm();
    if (soundEnabled) startHomeBgm();
    else stopHomeBgm();
    return () => stopHomeBgm();
  }, [soundEnabled]);

  const handleSelectLevel = (levelId: number) => {
    setCurrentLevel(levelId);
    navigate(`/level/${levelId}`);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-4">
        {/* Profile */}
        <button
          onClick={() => setShowProfile(true)}
          className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-card border-2 border-border hover:border-primary transition-colors"
        >
          <span className="text-2xl">{avatar}</span>
          <span className="font-display font-bold text-sm text-card-foreground truncate max-w-[80px]">
            {playerName}
          </span>
        </button>

        {/* Coins */}
        <button
          onClick={() => setShowCoinShop(true)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-coin/20 border-2 border-coin/30 hover:bg-coin/30 transition-colors"
        >
          <Coins className="w-5 h-5 text-coin" />
          <span className="font-display font-bold text-foreground">{coins}</span>
          <span className="text-foreground/60 font-bold ml-0.5">+</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        {showLevels ? (
          <div className="w-full max-w-sm">
            <button
              onClick={() => setShowLevels(false)}
              className="mb-4 text-sm font-body text-muted-foreground hover:text-foreground"
            >
              ← Back
            </button>
            <LevelSelect onSelectLevel={handleSelectLevel} />
          </div>
        ) : (
          <div className="text-center space-y-8">
            {/* Logo */}
            <div className="space-y-2">
              <h1 className="font-display font-black text-5xl sm:text-6xl text-foreground tracking-tight">
                Word
                <span className="text-primary"> Swipe</span>
              </h1>
              <p className="font-body text-muted-foreground text-sm">
                Swipe letters • Build words • Beat levels
              </p>
            </div>

            {/* Play Button */}
            <button
              onClick={() => setShowLevels(true)}
              className="group relative mx-auto flex items-center gap-3 px-10 py-5 rounded-2xl bg-primary text-primary-foreground font-display font-black text-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95"
            >
              <Play className="w-7 h-7 fill-current" />
              PLAY
              <ChevronRight className="w-6 h-6 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
            </button>

            {/* Menu Buttons */}
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setShowSettings(true)}
                className="flex flex-col items-center gap-1 p-4 rounded-2xl bg-secondary text-secondary-foreground hover:scale-105 transition-transform"
              >
                <Settings className="w-6 h-6" />
                <span className="text-xs font-body font-medium">Settings</span>
              </button>
              <button
                onClick={() => setShowAbout(true)}
                className="flex flex-col items-center gap-1 p-4 rounded-2xl bg-secondary text-secondary-foreground hover:scale-105 transition-transform"
              >
                <Info className="w-6 h-6" />
                <span className="text-xs font-body font-medium">About</span>
              </button>
            </div>

            {/* Current progress */}
            <p className="text-xs font-body text-muted-foreground">
              Level {unlockedLevel} unlocked
            </p>
          </div>
        )}
      </div>

      {/* Modals */}
      <ProfileModal open={showProfile} onClose={() => setShowProfile(false)} />
      <SettingsModal open={showSettings} onClose={() => setShowSettings(false)} />
      <AboutModal open={showAbout} onClose={() => setShowAbout(false)} />
      <CoinShopModal open={showCoinShop} onClose={() => setShowCoinShop(false)} />
    </div>
  );
};

export default Index;
