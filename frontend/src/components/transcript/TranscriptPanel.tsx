import React from 'react';
import { useMeetingStore } from '../../store/meetingStore';
import { Mic, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

export const TranscriptPanel: React.FC = () => {
  const status = useMeetingStore(state => state.status);
  const transcript = useMeetingStore(state => state.transcript);

  const isProcessing = status === 'processing';
  const hasTranscript = transcript && transcript.length > 0;
  const wordCount = hasTranscript ? transcript.trim().split(/\s+/).length : 0;

  return (
    <div className="flex-1 flex flex-col bg-bg-surface border border-border-default rounded-lg overflow-hidden min-h-0 min-w-0">
      {/* Header */}
      <div className="h-11 border-b border-border-default bg-bg-elevated/50 flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-2">
          <FileText size={13} className="text-text-muted" />
          <span className="text-[13px] font-semibold text-text-secondary tracking-wide uppercase select-none">
            Transcript
          </span>
        </div>
        {wordCount > 0 && (
          <div className="bg-bg-base text-text-muted text-[11px] px-2.5 py-0.5 rounded-full font-medium font-mono">
            {wordCount.toLocaleString()} words
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-5 relative bg-bg-input/50">
        {/* Empty State */}
        {!isProcessing && !hasTranscript && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-text-muted gap-3">
            <div className="w-12 h-12 rounded-xl bg-bg-elevated flex items-center justify-center">
              <Mic size={22} className="text-text-muted/50" />
            </div>
            <div className="text-center">
              <p className="text-[13px] font-medium text-text-secondary/70">No transcript yet</p>
              <p className="text-[12px] text-text-muted/60 mt-1">Transcript will appear here after recording stops</p>
            </div>
          </div>
        )}

        {/* Skeleton Loading */}
        {isProcessing && !hasTranscript && (
          <div className="space-y-4">
            {[0.75, 1, 0.6, 0.9, 0.5].map((w, i) => (
              <motion.div
                key={i}
                animate={{ opacity: [0.2, 0.5, 0.2] }}
                transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.15 }}
                className="h-3 bg-border-strong/60 rounded-full"
                style={{ width: `${w * 100}%` }}
              />
            ))}
          </div>
        )}

        {/* Transcript Text */}
        {hasTranscript && (
          <div className="text-text-primary text-[13px] leading-[1.8] font-mono whitespace-pre-wrap selection:bg-accent/20">
            {transcript}
          </div>
        )}
      </div>
    </div>
  );
};
