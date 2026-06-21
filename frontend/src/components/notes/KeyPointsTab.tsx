import React from 'react';
import { motion, type Variants } from 'framer-motion';

interface KeyPointsTabProps {
  items: string[];
}

export const KeyPointsTab: React.FC<KeyPointsTabProps> = ({ items }) => {
  if (!items || items.length === 0) {
    return (
      <div className="text-text-muted/60 italic text-[13px] text-center py-8">
        No key points extracted.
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
    hidden: { opacity: 0, x: -12 },
    show: { opacity: 1, x: 0, transition: { duration: 0.3, ease: "easeOut" } }
  };

  return (
    <motion.ul
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-3 max-w-[720px] mx-auto pb-6"
    >
      {items.map((point, i) => {
        const text = point.replace(/^-\s*/, '');
        return (
          <motion.li
            key={i}
            variants={itemAnim}
            className="flex items-start gap-3 bg-bg-elevated/60 border-l-[3px] border-accent rounded-md p-4 text-text-primary text-[14px] leading-relaxed hover:bg-bg-elevated transition-colors duration-150"
          >
            <span className="text-[11px] font-mono text-accent/60 font-bold mt-[2px] shrink-0 w-5 text-right">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span>{text}</span>
          </motion.li>
        );
      })}
    </motion.ul>
  );
};
