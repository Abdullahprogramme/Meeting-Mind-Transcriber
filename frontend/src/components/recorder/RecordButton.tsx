import React from 'react';
import { Mic, Square, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

type RecordStatus = 'idle' | 'recording' | 'processing' | 'done' | 'error';

interface RecordButtonProps {
  status: RecordStatus;
  onToggle: () => void;
}

export const RecordButton: React.FC<RecordButtonProps> = ({ status, onToggle }) => {
  const isIdle = status === 'idle' || status === 'done' || status === 'error';
  const isRecording = status === 'recording';
  const isProcessing = status === 'processing';

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative">
        {/* Pulse ring when recording */}
        {isRecording && (
          <div className="absolute inset-[-8px] rounded-full border-2 border-recording-pulse animate-recording-pulse" />
        )}
        {isRecording && (
          <div className="absolute inset-[-16px] rounded-full border border-recording-pulse/20 animate-recording-pulse" style={{ animationDelay: '0.3s' }} />
        )}

        <motion.button
          onClick={onToggle}
          disabled={isProcessing}
          whileHover={isIdle ? { scale: 1.06 } : {}}
          whileTap={isIdle || isRecording ? { scale: 0.93 } : {}}
          className={`
            relative flex items-center justify-center w-[72px] h-[72px] rounded-full transition-all duration-300 outline-none
            ${isIdle
              ? 'bg-bg-elevated border-2 border-border-strong hover:border-accent text-text-secondary hover:text-accent hover:shadow-[0_0_20px_rgba(124,92,252,0.15)]'
              : ''
            }
            ${isRecording
              ? 'bg-recording-pulse text-white shadow-[0_0_30px_rgba(239,68,68,0.4)] border-2 border-recording-pulse'
              : ''
            }
            ${isProcessing
              ? 'bg-bg-elevated border-2 border-border-strong text-status-warning opacity-60 cursor-not-allowed'
              : ''
            }
          `}
        >
          {isIdle && <Mic size={28} />}
          {isRecording && <Square size={22} fill="currentColor" />}
          {isProcessing && <Loader2 size={28} className="animate-spin" />}
        </motion.button>
      </div>

      <span className={`text-[12px] font-medium transition-colors duration-200 select-none
        ${isIdle ? 'text-text-muted' : ''}
        ${isRecording ? 'text-recording-pulse' : ''}
        ${isProcessing ? 'text-status-warning' : ''}
      `}>
        {isIdle && "Start Recording"}
        {isRecording && "Stop & Transcribe"}
        {isProcessing && "Processing…"}
      </span>
    </div>
  );
};
