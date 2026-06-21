import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';

interface Flashcard {
  question: string;
  answer: string;
}

interface FlashcardsTabProps {
  items: Flashcard[];
}

export const FlashcardsTab: React.FC<FlashcardsTabProps> = ({ items }) => {
  if (!items || items.length === 0) {
    return (
      <div className="text-text-muted/60 italic text-[13px] text-center py-8">
        No flashcards generated.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-6">
      {items.map((card, i) => (
        <FlashcardItem key={i} card={card} index={i} />
      ))}
    </div>
  );
};

const FlashcardItem: React.FC<{ card: Flashcard; index: number }> = ({ card, index }) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="relative w-full h-[180px] cursor-pointer group"
      style={{ perspective: '1000px' }}
      onClick={() => setFlipped(!flipped)}
    >
      <div
        className="w-full h-full transition-transform duration-500 relative"
        style={{
          transformStyle: 'preserve-3d',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 bg-bg-elevated border border-border-strong rounded-lg p-5 flex flex-col overflow-hidden"
          style={{ backfaceVisibility: 'hidden' }}
        >
          {/* Accent top bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-accent rounded-t-lg" />

          <div className="flex items-center justify-between mb-3 mt-1">
            <span className="text-text-muted text-[11px] font-bold uppercase tracking-wider">Q</span>
            <div className="flex items-center gap-1 text-text-muted/40 text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">
              <RotateCcw size={10} />
              <span>Flip</span>
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center">
            <p className="text-text-primary text-[14px] leading-relaxed text-center">
              {card.question}
            </p>
          </div>

          {/* Card number */}
          <span className="absolute bottom-3 right-4 text-[10px] text-text-muted/30 font-mono">
            {index + 1}
          </span>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 bg-accent-dim border border-accent/30 rounded-lg p-5 flex flex-col overflow-hidden"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          {/* Accent top bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-accent rounded-t-lg" />

          <div className="flex items-center justify-between mb-3 mt-1">
            <span className="text-accent text-[11px] font-bold uppercase tracking-wider">A</span>
            <div className="flex items-center gap-1 text-accent/40 text-[10px]">
              <RotateCcw size={10} />
              <span>Flip</span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            <p className="text-text-primary text-[14px] leading-relaxed">
              {card.answer}
            </p>
          </div>

          {/* Card number */}
          <span className="absolute bottom-3 right-4 text-[10px] text-accent/30 font-mono">
            {index + 1}
          </span>
        </div>
      </div>
    </div>
  );
};
