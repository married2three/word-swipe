import React, { useState } from "react";
import { X, Coins, Check } from "lucide-react";
import { useGame } from "@/contexts/GameContext";
import { toast } from "@/hooks/use-toast";

interface CoinPack {
  id: string;
  coins: number;
  price: string;
  bonus?: string;
  popular?: boolean;
}

const PACKS: CoinPack[] = [
  { id: "small", coins: 500, price: "$0.99" },
  { id: "medium", coins: 1200, price: "$1.99", bonus: "+20%" },
  { id: "large", coins: 3500, price: "$4.99", bonus: "+40%", popular: true },
  { id: "huge", coins: 8000, price: "$9.99", bonus: "+60%" },
  { id: "mega", coins: 20000, price: "$19.99", bonus: "Best value" },
];

interface Props {
  open: boolean;
  onClose: () => void;
}

const CoinShopModal: React.FC<Props> = ({ open, onClose }) => {
  const { addCoins, playerName } = useGame();
  const [confirming, setConfirming] = useState<CoinPack | null>(null);
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState<number | null>(null);

  if (!open) return null;

  const handleBuy = (pack: CoinPack) => setConfirming(pack);

  const handleConfirm = () => {
    if (!confirming) return;
    setProcessing(true);
    // Simulate App Store payment processing
    setTimeout(() => {
      addCoins(confirming.coins);
      setSuccess(confirming.coins);
      setProcessing(false);
      toast({
        title: "Purchase complete! 🪙",
        description: `${confirming.coins.toLocaleString()} coins added.`,
      });
      setTimeout(() => {
        setSuccess(null);
        setConfirming(null);
        onClose();
      }, 1200);
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/40 backdrop-blur-sm p-4">
      <div className="bg-card rounded-3xl w-full max-w-sm shadow-2xl border-4 border-coin/40 max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-2">
            <Coins className="w-6 h-6 text-coin" />
            <h2 className="font-display font-bold text-xl text-card-foreground">Get Coins</h2>
          </div>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-muted">
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        <div className="p-4 space-y-2.5 overflow-y-auto">
          {PACKS.map((pack) => (
            <button
              key={pack.id}
              onClick={() => handleBuy(pack)}
              className={`w-full flex items-center justify-between gap-3 p-3 rounded-2xl transition-all ${
                pack.popular
                  ? "bg-gradient-to-r from-coin/30 to-primary/20 border-2 border-coin"
                  : "bg-muted hover:bg-muted/70 border-2 border-transparent"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="text-3xl">🪙</div>
                <div className="text-left min-w-0">
                  <div className="font-display font-bold text-foreground">
                    {pack.coins.toLocaleString()} coins
                  </div>
                  {pack.bonus && (
                    <div className="text-[11px] font-body text-coin-foreground/80">
                      {pack.bonus}
                    </div>
                  )}
                </div>
              </div>
              <div className="px-3 py-1.5 rounded-full bg-primary text-primary-foreground font-display font-bold text-sm shrink-0">
                {pack.price}
              </div>
            </button>
          ))}
        </div>

        <div className="p-3 text-center text-[10px] text-muted-foreground font-body border-t border-border">
          Demo purchases — no real charges
        </div>
      </div>

      {/* iOS-style confirmation */}
      {confirming && (
        <div className="absolute inset-0 flex items-center justify-center bg-foreground/50 backdrop-blur-md p-6">
          <div className="bg-card rounded-2xl w-full max-w-[280px] overflow-hidden shadow-2xl">
            {success !== null ? (
              <div className="p-6 text-center space-y-3">
                <div className="w-14 h-14 mx-auto rounded-full bg-success flex items-center justify-center">
                  <Check className="w-8 h-8 text-success-foreground" />
                </div>
                <div className="font-display font-bold text-card-foreground">
                  +{success.toLocaleString()} coins
                </div>
              </div>
            ) : (
              <>
                <div className="p-5 text-center space-y-2 border-b border-border">
                  <div className="text-xs font-body text-muted-foreground uppercase tracking-wide">
                    Confirm Purchase
                  </div>
                  <div className="font-display font-bold text-card-foreground">
                    Word Swipe
                  </div>
                  <div className="text-sm font-body text-muted-foreground">
                    {confirming.coins.toLocaleString()} coins for {confirming.price}
                  </div>
                  <div className="text-[11px] font-body text-muted-foreground">
                    {playerName}'s Apple ID
                  </div>
                </div>
                {processing ? (
                  <div className="p-4 text-center font-body text-sm text-muted-foreground">
                    Processing…
                  </div>
                ) : (
                  <div className="grid grid-cols-2 divide-x divide-border border-t border-border">
                    <button
                      onClick={() => setConfirming(null)}
                      className="py-3 font-body text-primary hover:bg-muted"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleConfirm}
                      className="py-3 font-display font-bold text-primary hover:bg-muted"
                    >
                      Pay
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CoinShopModal;