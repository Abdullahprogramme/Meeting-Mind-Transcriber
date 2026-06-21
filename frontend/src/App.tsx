import { AppShell } from './components/layout/AppShell';
import { useMeetingStore } from './store/meetingStore';
import { WorkspaceView } from './components/views/WorkspaceView';

function App() {
  const currentMeetingId = useMeetingStore(state => state.currentMeetingId);
  const status = useMeetingStore(state => state.status);

  // Always show workspace — it handles empty/recording/done states internally
  return (
    <AppShell>
      <WorkspaceView />
    </AppShell>
  );
}

export default App;
