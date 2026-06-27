import React, { useState } from "react";
import { useGame } from "@/contexts/GameContext";
import { X } from "lucide-react";

interface ProfileModalProps {
  open: boolean;
  onClose: () => void;
}

const ProfileModal: React.FC<ProfileModalProps> = ({ open, onClose }) => {
  const { playerName, avatar, setPlayerName, setAvatar, avatarOptions } = useGame();
  const [name, setName] = useState(playerName);

  if (!open) return null;

  const handleSave = () => {
    if (name.trim()) setPlayerName(name.trim());
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 backdrop-blur-sm">
      <div className="bg-card rounded-3xl p-6 w-[90%] max-w-sm shadow-2xl border-4 border-primary/30">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-xl text-card-foreground">Profile</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-muted">
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-body font-medium text-muted-foreground mb-1 block">Your Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-muted border-2 border-border font-body text-foreground focus:outline-none focus:border-primary"
              maxLength={20}
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="text-sm font-body font-medium text-muted-foreground mb-2 block">Pick Avatar</label>
            <div className="grid grid-cols-6 gap-2">
              {avatarOptions.map((av) => (
                <button
                  key={av}
                  onClick={() => setAvatar(av)}
                  className={`text-2xl p-2 rounded-xl transition-all ${
                    avatar === av
                      ? "bg-primary scale-110 shadow-md"
                      : "bg-muted hover:bg-muted/80"
                  }`}
                >
                  {av}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleSave}
            className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-display font-bold text-lg hover:opacity-90 transition-opacity"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
