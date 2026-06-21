import React, { useState } from 'react';
import { ArrowRight, Calendar } from 'lucide-react';

interface ActionItemsTabProps {
  items: string[];
}

export const ActionItemsTab: React.FC<ActionItemsTabProps> = ({ items }) => {
  const [checked, setChecked] = useState<Set<number>>(new Set());

  if (!items || items.length === 0) {
    return (
      <div className="text-text-muted/60 italic text-[13px] text-center py-8">
        No action items assigned.
      </div>
    );
  }

  const toggle = (i: number) => {
    const next = new Set(checked);
    if (next.has(i)) next.delete(i);
    else next.add(i);
    setChecked(next);
  };

  return (
    <div className="space-y-3 max-w-[720px] mx-auto pb-6">
      {items.map((itemStr, i) => {
        const isChecked = checked.has(i);
        let owner = "";
        let text = itemStr.replace(/^-\s*/, '');
        let deadline = "";

        // Parse owner: [Person] → action
        const ownerMatch = text.match(/^\[(.*?)\]\s*→?\s*(.*)/);
        if (ownerMatch) {
          owner = ownerMatch[1];
          text = ownerMatch[2];
        }

        // Parse deadline: (Deadline: ...) or (by ...)
        const deadlineMatch = text.match(/(.*?)\s*\((?:Deadline:|by)\s*(.*?)\)\s*$/i);
        if (deadlineMatch) {
          text = deadlineMatch[1];
          deadline = deadlineMatch[2];
        }

        return (
          <div
            key={i}
            className={`
              flex items-start gap-3 p-4 rounded-lg transition-all duration-200 group
              ${isChecked
                ? 'bg-bg-elevated/30 opacity-50'
                : 'bg-bg-elevated/60 hover:bg-bg-elevated'
              }
            `}
          >
            <input
              type="checkbox"
              checked={isChecked}
              onChange={() => toggle(i)}
              className="mt-0.5"
            />
            <div className={`flex-1 flex flex-col gap-1.5 ${isChecked ? 'line-through' : ''}`}>
              <div className="flex items-center gap-2 flex-wrap">
                {owner && (
                  <>
                    <span className="bg-accent-dim text-accent text-[11px] px-2.5 py-0.5 rounded-full font-semibold tracking-wide">
                      {owner}
                    </span>
                    <ArrowRight size={12} className="text-text-muted" />
                  </>
                )}
                <span className={`text-[14px] leading-relaxed ${isChecked ? 'text-text-muted' : 'text-text-primary'}`}>
                  {text}
                </span>
              </div>
              {deadline && (
                <div className="flex items-center gap-1.5 ml-0.5">
                  <Calendar size={11} className="text-text-muted" />
                  <span className="text-[11px] text-text-secondary font-medium">
                    {deadline}
                  </span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
