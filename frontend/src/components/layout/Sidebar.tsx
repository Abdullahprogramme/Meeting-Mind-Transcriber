import React, { useEffect } from 'react';
import { useMeetingStore } from '../../store/meetingStore';
import { HistoryEntry } from '../history/HistoryEntry';
import { Plus, Clock, Inbox } from 'lucide-react';

export const Sidebar: React.FC = () => {
  const meetings = useMeetingStore(state => state.meetings);
  const currentMeetingId = useMeetingStore(state => state.currentMeetingId);
  const loadHistory = useMeetingStore(state => state.loadHistory);
  const loadMeeting = useMeetingStore(state => state.loadMeeting);
  const deleteMeeting = useMeetingStore(state => state.deleteMeeting);
  const createNewMeeting = useMeetingStore(state => state.createNewMeeting);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  return (
    <div className="w-[260px] bg-bg-surface border-r border-border-default flex flex-col shrink-0">
      {/* New Meeting Button */}
      <div className="p-3 pt-4">
        <button
          onClick={createNewMeeting}
          className="w-full h-[40px] bg-accent hover:bg-accent-hover text-text-on-accent rounded-md text-[13px] font-semibold transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.98] shadow-sm hover:shadow-md hover:shadow-accent/10"
        >
          <Plus size={16} strokeWidth={2.5} />
          New Meeting
        </button>
      </div>

      {/* Section Label */}
      <div className="px-4 py-3 flex items-center gap-2">
        <Clock size={12} className="text-text-muted" />
        <span className="text-[11px] uppercase tracking-[0.12em] text-text-muted font-semibold select-none">
          Past Meetings
        </span>
        {meetings.length > 0 && (
          <span className="ml-auto text-[10px] text-text-muted bg-bg-elevated rounded-full px-2 py-0.5 font-medium">
            {meetings.length}
          </span>
        )}
      </div>

      {/* Divider */}
      <div className="mx-3 h-px bg-border-default" />

      {/* Meetings List */}
      <div className="flex-1 overflow-y-auto py-1">
        {meetings.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
            <div className="w-10 h-10 rounded-lg bg-bg-elevated flex items-center justify-center mb-3">
              <Inbox size={18} className="text-text-muted" />
            </div>
            <p className="text-[12px] text-text-muted leading-relaxed">
              No past meetings yet.
              <br />
              <span className="text-text-muted/60">Start recording to see them here.</span>
            </p>
          </div>
        ) : (
          meetings.map(meeting => (
            <HistoryEntry
              key={meeting.id}
              meeting={meeting}
              isActive={currentMeetingId === meeting.id}
              onClick={() => loadMeeting(meeting.id)}
              onDelete={(e) => {
                e.stopPropagation();
                if (confirm(`Delete meeting "${meeting.title}"?`)) {
                  deleteMeeting(meeting.id);
                }
              }}
            />
          ))
        )}
      </div>
    </div>
  );
};
