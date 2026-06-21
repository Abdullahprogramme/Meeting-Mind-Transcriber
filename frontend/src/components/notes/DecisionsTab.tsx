import React from 'react';
import { motion, type Variants } from 'framer-motion';

interface DecisionsTabProps {
  items: string[];
}

export const DecisionsTab: React.FC<DecisionsTabProps> = ({ items }) => {
  if (!items || items.length === 0) {
    return (
      <div className="text-text-muted/60 italic text-[13px] text-center py-8">
        No explicit decisions recorded.
      </div>
    );
  }

  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.06 }
    }
  };

  const itemAnim: Variants = {
    hidden: { opacity: 0, x: -8 },
    show: { opacity: 1, x: 0, transition: { duration: 0.25, ease: "easeOut" } }
  };

  return (
    <motion.ul
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-3 max-w-[720px] mx-auto pb-6"
    >
      {items.map((decision, i) => {
        const text = decision.replace(/^-\s*/, '');
        return (
          <motion.li
            key={i}
            variants={itemAnim}
            className="flex items-start gap-3 p-4 rounded-lg bg-bg-elevated/40 hover:bg-bg-elevated/70 transition-colors duration-150 group"
          >
            <span className="text-accent text-[16px] leading-none mt-[2px] shrink-0">◆</span>
            <span className="text-text-primary text-[14px] leading-relaxed">{text}</span>
          </motion.li>
        );
      })}
    </motion.ul>
  );
};
