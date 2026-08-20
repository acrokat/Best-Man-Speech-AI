import React from 'react';
import { Check, Lock, Tag } from 'lucide-react';
import { Button } from "@/components/ui/button";

interface UnlockCardProps {
  onUnlock: (option: string) => void;
}

const UnlockCard: React.FC<UnlockCardProps> = ({ onUnlock }) => {
  const handleUnlock = () => {
    onUnlock('all');
  };

  return (
    <div className="relative w-full max-w-md rounded-2xl border border-border/60 bg-card/80 p-6 shadow-lg backdrop-blur-sm">
      {/* Vertical rhythm tightens below sm so the whole card, button included,
          fits on one phone screen under the fixed header. */}
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <div className="flex items-center">
          <Lock className="text-primary mr-2" size={20} />
          <h2 className="font-display text-xl font-medium tracking-tight text-card-foreground">Unlock Full Speech</h2>
        </div>
        <div className="flex items-center rounded-full bg-primary/12 px-3 py-1 text-primary">
          <Tag className="mr-1" size={16} />
          <span className="text-sm font-semibold">Now Free!</span>
        </div>
      </div>

      <ul className="mb-4 space-y-2 sm:mb-5">
        {['Access the complete speech', 'Download as PDF', 'All premium features included'].map((benefit, index) => (
          <li key={index} className="flex items-center text-sm">
            <Check className="text-primary mr-2" size={18} />
            <span className="text-muted-foreground">{benefit}</span>
          </li>
        ))}
      </ul>

      <div className="mb-4 flex items-center justify-between rounded-xl border border-border/60 bg-background/40 p-3 sm:mb-5">
        <span className="font-medium text-card-foreground">Full speech</span>
        <div className="flex items-center">
          <span className="mr-2 text-sm text-muted-foreground/70 line-through">$2.99</span>
          <span className="font-bold text-primary">FREE</span>
        </div>
      </div>

      <Button
        onClick={handleUnlock}
        className="w-full text-base font-semibold"
      >
        Access Now
      </Button>
    </div>
  );
};

export default UnlockCard;
