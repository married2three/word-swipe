import React from "react";
import { X } from "lucide-react";

interface AboutModalProps {
  open: boolean;
  onClose: () => void;
}

const AboutModal: React.FC<AboutModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 backdrop-blur-sm">
      <div className="bg-card rounded-3xl p-6 w-[90%] max-w-sm shadow-2xl border-4 border-primary/30">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-xl text-card-foreground">About</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-muted">
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        <div className="space-y-3 font-body text-muted-foreground text-sm">
          <p className="text-foreground font-medium text-base">
            🔤 Word Swipe
          </p>
          <p>
            Swipe across letters to form words! Each valid word earns points. 
            Reach the target score to unlock the next level.
          </p>
          <p>
            Longer words = more points. Earn coins to buy hints!
          </p>
          <div className="pt-2 border-t border-border">
            <p className="text-xs">3 letters = 100pts • 4 = 200pts • 5 = 400pts • 6 = 800pts</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutModal;
