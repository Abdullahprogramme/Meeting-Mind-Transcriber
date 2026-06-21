import React from 'react';
import { Mic } from 'lucide-react';
import { motion } from 'framer-motion';

export const EmptyStateView: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-4">
      {/* Mic icon with subtle glow */}
      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        className="w-20 h-20 rounded-2xl bg-bg-elevated border border-border-default flex items-center justify-center shadow-[0_0_40px_rgba(124,92,252,0.08)]"
      >
        <Mic size={36} className="text-text-muted" />
      </motion.div>

      <div className="text-center">
        <h2 className="text-[20px] text-text-secondary font-semibold mb-1.5">
          Ready to record
        </h2>
        <p className="text-[14px] text-text-muted leading-relaxed max-w-[280px]">
          Click the microphone above to start capturing your meeting or lecture
        </p>
      </div>

      {/* Keyboard hint */}
      <div className="flex items-center gap-2 mt-2">
        <kbd className="text-[11px] text-text-muted/60 bg-bg-elevated border border-border-default rounded px-2 py-0.5 font-mono">
          Space
        </kbd>
        <span className="text-[11px] text-text-muted/40">to start recording</span>
      </div>
    </div>
  );
};
