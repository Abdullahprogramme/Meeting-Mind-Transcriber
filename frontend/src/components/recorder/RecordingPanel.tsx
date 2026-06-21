import React from 'react';
import { motion } from 'framer-motion';
import { RecordButton } from './RecordButton';
import { RecordingTimer } from './RecordingTimer';
import { AudioVisualiser } from './AudioVisualiser';
import { useRecorder } from '../../hooks/useRecorder';

export const RecordingPanel: React.FC = () => {
  const { status, stream, startRecording, stopRecording } = useRecorder();

  const handleToggle = () => {
    if (status === 'idle' || status === 'done' || status === 'error') {
      startRecording();
    } else if (status === 'recording') {
      stopRecording();
    }
  };

  const isRecording = status === 'recording';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-bg-surface border border-border-default rounded-lg py-6 px-8 flex items-center justify-between shrink-0"
    >
      {/* Left — Audio Visualiser */}
      <div className="flex-1 flex justify-start items-center">
        <AudioVisualiser isRecording={isRecording} stream={stream} />
      </div>

      {/* Center — Record Button */}
      <div className="flex-none mx-6">
        <RecordButton status={status} onToggle={handleToggle} />
      </div>

      {/* Right — Timer */}
      <div className="flex-1 flex justify-end items-center">
        <RecordingTimer isRecording={isRecording} />
      </div>
    </motion.div>
  );
};
