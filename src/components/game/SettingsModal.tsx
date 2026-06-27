import React, { useState } from "react";
import {
  X, Volume2, VolumeX, Bell, BellOff, Mail, Star, Palette, ChevronRight, ChevronLeft,
} from "lucide-react";
import { useGame } from "@/contexts/GameContext";
import ThemeShop from "./ThemeShop";
import { toast } from "@/hooks/use-toast";

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
}

type View = "main" | "themes" | "contact";

const SettingsModal: React.FC<SettingsModalProps> = ({ open, onClose }) => {
  const { soundEnabled, toggleSound, notificationsEnabled, toggleNotifications } = useGame();
  const [view, setView] = useState<View>("main");

  if (!open) return null;

  const close = () => {
    setView("main");
    onClose();
  };

  const handleRate = () => {
    toast({
      title: "Thank you! ⭐",
      description: "Your feedback helps Word Swipe grow.",
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 backdrop-blur-sm p-4">
      <div className="bg-card rounded-3xl p-5 w-full max-w-sm shadow-2xl border-4 border-primary/30 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            {view !== "main" && (
              <button onClick={() => setView("main")} className="p-1 rounded-full hover:bg-muted">
                <ChevronLeft className="w-5 h-5 text-muted-foreground" />
              </button>
            )}
            <h2 className="font-display font-bold text-xl text-card-foreground">
              {view === "main" ? "Settings" : view === "themes" ? "Themes" : "Contact"}
            </h2>
          </div>
          <button onClick={close} className="p-1 rounded-full hover:bg-muted">
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {view === "main" && (
          <div className="space-y-2.5">
            <Row
              icon={soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
              label="Sound"
              right={<Toggle on={soundEnabled} onClick={toggleSound} />}
            />
            <Row
              icon={notificationsEnabled ? <Bell className="w-5 h-5" /> : <BellOff className="w-5 h-5" />}
              label="Notifications"
              hint="Get friendly reminders to play"
              right={<Toggle on={notificationsEnabled} onClick={() => void toggleNotifications()} />}
            />
            <NavRow
              icon={<Palette className="w-5 h-5" />}
              label="Theme Shop"
              hint="Unlock new looks with coins"
              onClick={() => setView("themes")}
            />
            <NavRow
              icon={<Star className="w-5 h-5" />}
              label="Rate the game"
              hint="Help us grow ⭐"
              onClick={handleRate}
            />
            <NavRow
              icon={<Mail className="w-5 h-5" />}
              label="Contact us"
              hint="Send feedback or report issues"
              onClick={() => setView("contact")}
            />
          </div>
        )}

        {view === "themes" && <ThemeShop />}

        {view === "contact" && (
          <div className="space-y-3 font-body text-sm text-muted-foreground">
            <p>We'd love to hear from you!</p>
            <a
              href="mailto:hello@wordswipe.app"
              className="block w-full text-center px-4 py-3 rounded-xl bg-primary text-primary-foreground font-display font-bold hover:opacity-90"
            >
              hello@wordswipe.app
            </a>
            <p className="text-xs">
              Tell us what you love, what's broken, or what words we should add.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

const Row: React.FC<{ icon: React.ReactNode; label: string; hint?: string; right: React.ReactNode }> = ({ icon, label, hint, right }) => (
  <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-muted">
    <div className="flex items-center gap-3 min-w-0">
      <span className="text-foreground">{icon}</span>
      <div className="min-w-0">
        <div className="font-body font-medium text-foreground truncate">{label}</div>
        {hint && <div className="text-[11px] text-muted-foreground truncate">{hint}</div>}
      </div>
    </div>
    {right}
  </div>
);

const NavRow: React.FC<{ icon: React.ReactNode; label: string; hint?: string; onClick: () => void }> = ({ icon, label, hint, onClick }) => (
  <button onClick={onClick} className="w-full flex items-center justify-between gap-3 p-3 rounded-xl bg-muted hover:bg-muted/70 transition-colors text-left">
    <div className="flex items-center gap-3 min-w-0">
      <span className="text-foreground">{icon}</span>
      <div className="min-w-0">
        <div className="font-body font-medium text-foreground truncate">{label}</div>
        {hint && <div className="text-[11px] text-muted-foreground truncate">{hint}</div>}
      </div>
    </div>
    <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
  </button>
);

const Toggle: React.FC<{ on: boolean; onClick: () => void }> = ({ on, onClick }) => (
  <button
    onClick={onClick}
    className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${
      on ? "bg-primary" : "bg-border"
    }`}
  >
    <span
      className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-card shadow transition-transform ${
        on ? "translate-x-5" : "translate-x-0"
      }`}
    />
  </button>
);

export default SettingsModal;
