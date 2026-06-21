import React, { useEffect } from 'react';
import { Download, FileText, FileDown } from 'lucide-react';
import { useMeetingStore } from '../../store/meetingStore';

import { useToastStore } from '../../store/toastStore';

export const ExportBar: React.FC = () => {
  const currentMeetingId = useMeetingStore(state => state.currentMeetingId);
  const status = useMeetingStore(state => state.status);
  const meetings = useMeetingStore(state => state.meetings);
  const addToast = useToastStore(state => state.addToast);

  const handleDownload = async (format: 'markdown' | 'pdf') => {
    if (!currentMeetingId) return;
    
    const meeting = meetings.find(m => m.id === currentMeetingId);
    const title = meeting?.title ? meeting.title.toLowerCase().replace(/[^a-z0-9]+/g, '_') : 'meeting';
    const defaultName = `${title}.${format === 'markdown' ? 'md' : 'pdf'}`;
    
    try {
      if ((window as any).electronAPI?.openSaveDialog) {
        const options = {
          defaultPath: defaultName,
          title: `Save ${format === 'markdown' ? 'Markdown' : 'PDF'} Export`,
          filters: format === 'markdown' 
            ? [{ name: 'Markdown', extensions: ['md'] }]
            : [{ name: 'PDF', extensions: ['pdf'] }]
        };
        const result = await (window as any).electronAPI.openSaveDialog(options);
        
        if (result && !result.canceled && result.filePath) {
          const res = await fetch(`http://127.0.0.1:8766/api/export/${currentMeetingId}/save_to?format=${format}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ destination: result.filePath })
          });
          if (!res.ok) throw new Error('Failed to save file');
          
          addToast({ type: 'success', message: 'File saved successfully' });
        }
      } else {
        // Fallback for browser
        const url = `http://127.0.0.1:8766/api/export/${currentMeetingId}/${format}`;
        const response = await fetch(url);
        if (!response.ok) throw new Error('Download failed');
        const blob = await response.blob();
        const objectUrl = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = objectUrl;
        a.download = defaultName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(objectUrl);
        addToast({ type: 'success', message: 'File downloaded' });
      }
    } catch (error) {
      console.error('Download error:', error);
      addToast({ type: 'error', message: 'Failed to export file' });
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'e') {
        if (status === 'done' && currentMeetingId !== null) {
          e.preventDefault();
          handleDownload('markdown');
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [status, currentMeetingId]);

  if (status !== 'done' || currentMeetingId === null) {
    return null;
  }

  return (
    <div className="flex bg-bg-elevated/60 border-t border-border-default shrink-0 p-2.5 gap-2.5">
      <button
        onClick={() => handleDownload('markdown')}
        className="flex-1 flex items-center justify-center gap-2 bg-bg-surface border border-border-strong text-text-secondary text-[13px] font-medium px-4 py-2.5 rounded-md hover:bg-bg-elevated hover:border-accent hover:text-text-primary transition-all duration-200 active:scale-[0.98]"
      >
        <FileText size={15} />
        Download Markdown
      </button>
      <button
        onClick={() => handleDownload('pdf')}
        className="flex-1 flex items-center justify-center gap-2 bg-bg-surface border border-border-strong text-text-secondary text-[13px] font-medium px-4 py-2.5 rounded-md hover:bg-bg-elevated hover:border-accent hover:text-text-primary transition-all duration-200 active:scale-[0.98]"
      >
        <FileDown size={15} />
        Download PDF
      </button>
    </div>
  );
};
