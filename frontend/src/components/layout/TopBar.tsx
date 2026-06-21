import React, { useState, useEffect, useRef } from 'react';
import { useMeetingStore } from '../../store/meetingStore';
import { Circle, Minus, Square, X } from 'lucide-react';

export const TopBar: React.FC = () => {
  const currentMeetingId = useMeetingStore(state => state.currentMeetingId);
  const meetings = useMeetingStore(state => state.meetings);
  const updateMeetingTitle = useMeetingStore(state => (state as any).updateMeetingTitle);
  const status = useMeetingStore(state => state.status);

  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const currentMeeting = meetings.find(m => m.id === currentMeetingId);
  const displayTitle = currentMeeting?.title || "Untitled Meeting";

  const handleEditClick = () => {
    if (status !== 'done' || !currentMeetingId) return;
    setEditTitle(displayTitle);
    setIsEditing(true);
  };

  const handleBlur = () => {
    setIsEditing(false);
    if (editTitle.trim() && editTitle !== displayTitle && currentMeetingId && updateMeetingTitle) {
      updateMeetingTitle(currentMeetingId, editTitle.trim());
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleBlur();
    if (e.key === 'Escape') setIsEditing(false);
  };

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleMinimize = () => {
    if ((window as any).electronAPI) {
      (window as any).electronAPI.minimizeApp();
    }
  };

  const handleMaximize = () => {
    if ((window as any).electronAPI) {
      (window as any).electronAPI.maximizeApp();
    }
  };

  const handleClose = () => {
    if ((window as any).electronAPI) {
      (window as any).electronAPI.closeApp();
    }
  };

  // Status dot config
  const statusConfig = {
    idle: { color: 'bg-text-muted', label: 'Ready' },
    recording: { color: 'bg-recording-pulse', label: 'Recording' },
    processing: { color: 'bg-status-warning', label: 'Processing' },
    done: { color: 'bg-status-success', label: 'Done' },
    error: { color: 'bg-status-error', label: 'Error' },
  };
  const currentStatus = statusConfig[status] || statusConfig.idle;

  return (
    <div
      className="h-[52px] bg-bg-surface border-b border-border-default flex items-center px-5 shrink-0 drag"
    >
      {/* Brand */}
      <div
        className="flex items-center gap-3 w-[180px] no-drag"
      >
        {/* Logo mark */}
        <div className="relative flex items-center justify-center overflow-visible">
          <img src="./app.png" alt="App Icon" className="w-14 h-14 object-contain drop-shadow-sm" />
        </div>
        <span className="font-sans text-[13px] font-extrabold bg-gradient-to-r from-accent to-accent/70 bg-clip-text text-transparent tracking-[0.1em] select-none uppercase drop-shadow-sm">
          MeetingMind
        </span>
      </div>

      {/* Center — meeting title + status */}
      <div
        className="flex-1 flex items-center justify-center gap-3 no-drag"
      >
        {currentMeetingId !== null && (
          <>
            {/* Status dot */}
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${currentStatus.color} ${status === 'recording' ? 'animate-status-pulse' : ''}`} />
              <span className="text-[11px] text-text-muted font-medium uppercase tracking-wide">
                {currentStatus.label}
              </span>
            </div>

            {/* Separator */}
            <div className="w-px h-4 bg-border-strong" />

            {/* Title */}
            {status === 'done' ? (
              isEditing ? (
                <input
                  ref={inputRef}
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  onBlur={handleBlur}
                  onKeyDown={handleKeyDown}
                  className="bg-bg-input border border-border-accent text-text-primary text-[14px] font-medium px-3 py-1 rounded-md w-[300px] text-center outline-none transition-all"
                />
              ) : (
                <button
                  onClick={handleEditClick}
                  className="text-text-secondary hover:text-text-primary text-[14px] font-medium cursor-pointer transition-colors duration-200 max-w-[400px] truncate px-3 py-1 rounded-md hover:bg-bg-elevated/50"
                  title="Click to edit title"
                >
                  {displayTitle}
                </button>
              )
            ) : (
              <span className="text-text-secondary text-[14px] font-medium max-w-[400px] truncate">
                {status === 'idle' ? '' : displayTitle}
              </span>
            )}
          </>
        )}
      </div>

      {/* Right - Window Controls */}
      <div 
        className="flex items-center gap-2 w-[120px] justify-end no-drag"
      >
        <button 
          onClick={handleMinimize}
          className="p-1.5 text-text-muted hover:text-text-primary hover:bg-bg-elevated rounded transition-colors"
          title="Minimize"
        >
          <Minus size={14} />
        </button>
        <button 
          onClick={handleMaximize}
          className="p-1.5 text-text-muted hover:text-text-primary hover:bg-bg-elevated rounded transition-colors"
          title="Maximize/Restore"
        >
          <Square size={12} />
        </button>
        <button 
          onClick={handleClose}
          className="p-1.5 text-text-muted hover:text-white hover:bg-status-error rounded transition-colors"
          title="Close"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
};
