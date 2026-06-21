import React from 'react';
import { Trash2, Calendar, Clock } from 'lucide-react';
import type { MeetingRecord } from '../../store/meetingStore';

interface HistoryEntryProps {
  meeting: MeetingRecord;
  isActive: boolean;
  onClick: () => void;
  onDelete: (e: React.MouseEvent) => void;
}

export const HistoryEntry: React.FC<HistoryEntryProps> = ({ meeting, isActive, onClick, onDelete }) => {
  const dateStr = new Date(meeting.recorded_at).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  });

  const mins = Math.floor(meeting.duration_sec / 60);
  const secs = meeting.duration_sec % 60;
  const durationStr = mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;

  return (
    <div
      className={`
        relative flex flex-col justify-center min-h-[56px] w-full px-4 py-2.5 cursor-pointer transition-all duration-150 group
        ${isActive
          ? 'bg-accent-dim/60 border-l-[3px] border-l-accent'
          : 'border-l-[3px] border-l-transparent hover:bg-bg-elevated/60'
        }
      `}
      onClick={onClick}
    >
      <div className={`text-[13px] font-medium truncate pr-8 transition-colors ${isActive ? 'text-text-primary' : 'text-text-secondary group-hover:text-text-primary'}`}>
        {meeting.title || 'Untitled Meeting'}
      </div>
      <div className="flex items-center gap-3 mt-1">
        <div className="flex items-center gap-1">
          <Calendar size={10} className="text-text-secondary" />
          <span className="text-[11px] text-text-secondary">{dateStr}</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock size={10} className="text-text-secondary" />
          <span className="text-[11px] text-text-secondary">{durationStr}</span>
        </div>
      </div>

      {/* Delete button */}
      <button
        onClick={onDelete}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-text-secondary hover:text-status-error hover:bg-status-error/10 opacity-0 group-hover:opacity-100 transition-all duration-150"
        title="Delete meeting"
      >
        <Trash2 size={13} />
      </button>
    </div>
  );
};
