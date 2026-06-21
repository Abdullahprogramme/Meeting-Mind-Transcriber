import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface RecordingTimerProps {
  isRecording: boolean;
}

export const RecordingTimer: React.FC<RecordingTimerProps> = ({ isRecording }) => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isRecording) {
      setSeconds(0);
      interval = setInterval(() => {
        setSeconds(s => s + 1);
      }, 1000);
    } else {
      setSeconds(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');

  return (
    <AnimatePresence>
      {isRecording && (
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 10 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="flex items-center gap-3"
        >
          {/* Recording dot */}
          <div className="w-2 h-2 rounded-full bg-recording-pulse animate-status-pulse" />
          {/* Timer */}
          <span className="font-mono text-[32px] font-semibold text-text-primary tabular-nums tracking-tight">
            {mins}:{secs}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
