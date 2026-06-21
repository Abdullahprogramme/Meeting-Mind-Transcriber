import React from 'react';

interface TranscriptLineProps {
  text: string;
  timestamp?: string;
}

export const TranscriptLine: React.FC<TranscriptLineProps> = ({ text, timestamp }) => {
  return (
    <div className="flex gap-4 group hover:bg-bg-elevated/50 py-1.5 px-2 -mx-2 rounded-md transition-colors duration-150">
      {timestamp && (
        <div className="text-text-muted text-[11px] font-mono shrink-0 w-14 pt-[2px] tabular-nums">
          {timestamp}
        </div>
      )}
      <div className="text-text-primary text-[13px] leading-[1.8] font-mono">
        {text}
      </div>
    </div>
  );
};
