import React from 'react';
import { RecordingPanel } from '../recorder/RecordingPanel';
import { TranscriptPanel } from '../transcript/TranscriptPanel';
import { NotesContainer } from '../notes/NotesContainer';
import { EmptyStateView } from './EmptyStateView';
import { useMeetingStore } from '../../store/meetingStore';

export const WorkspaceView: React.FC = () => {
  const currentMeetingId = useMeetingStore(state => state.currentMeetingId);
  const status = useMeetingStore(state => state.status);

  const isInitialState = currentMeetingId === null && status === 'idle';

  return (
    <div className="flex-1 flex flex-col p-5 gap-5 h-full overflow-hidden">
      <RecordingPanel />

      {isInitialState ? (
        <EmptyStateView />
      ) : (
        <div className="flex-1 flex gap-5 overflow-hidden min-h-0">
          <TranscriptPanel />
          <NotesContainer />
        </div>
      )}
    </div>
  );
};
