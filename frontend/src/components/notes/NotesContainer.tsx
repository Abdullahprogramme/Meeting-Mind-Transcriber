import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMeetingStore } from '../../store/meetingStore';
import { SummaryTab } from './SummaryTab';
import { KeyPointsTab } from './KeyPointsTab';
import { ActionItemsTab } from './ActionItemsTab';
import { DecisionsTab } from './DecisionsTab';
import { FlashcardsTab } from './FlashcardsTab';
import { FileText, Target, CheckSquare, Scale, BookOpen, Loader2, NotebookPen } from 'lucide-react';
import { ExportBar } from '../export/ExportBar';

const TABS = [
  { key: 'Summary' as const, label: 'Summary', icon: FileText },
  { key: 'Key Points' as const, label: 'Key Points', icon: Target },
  { key: 'Action Items' as const, label: 'Action Items', icon: CheckSquare },
  { key: 'Decisions' as const, label: 'Decisions', icon: Scale },
  { key: 'Flashcards' as const, label: 'Flashcards', icon: BookOpen },
];

type TabType = typeof TABS[number]['key'];

export const NotesContainer: React.FC = () => {
  const status = useMeetingStore(state => state.status);
  const notes = useMeetingStore(state => state.notes);
  const [activeTab, setActiveTab] = useState<TabType>('Summary');

  const isReady = status === 'done' && notes !== null;
  const isProcessing = status === 'processing';

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        const tabIndex = parseInt(e.key) - 1;
        if (tabIndex >= 0 && tabIndex < TABS.length) {
          setActiveTab(TABS[tabIndex].key);
          e.preventDefault();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="flex-1 flex flex-col bg-bg-surface border border-border-default rounded-lg overflow-hidden min-h-0 min-w-0">
      {/* Tab Bar */}
      <div className="flex bg-bg-elevated/50 border-b border-border-default shrink-0 overflow-x-auto [&::-webkit-scrollbar]:hidden" style={{ scrollbarWidth: 'none' }}>
        {TABS.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`
                relative flex items-center gap-2 px-4 py-3 text-[13px] font-medium whitespace-nowrap transition-all duration-200
                ${isActive
                  ? 'text-text-primary'
                  : 'text-text-muted hover:text-text-secondary hover:bg-bg-elevated/30'
                }
              `}
            >
              <Icon size={14} className={isActive ? 'text-accent' : ''} />
              <span>{tab.label}</span>
              {/* Active indicator */}
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-5 relative bg-bg-input/30">
        {/* Empty State */}
        {!isReady && !isProcessing && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-text-muted gap-3">
            <div className="w-12 h-12 rounded-xl bg-bg-elevated flex items-center justify-center">
              <NotebookPen size={22} className="text-text-muted/50" />
            </div>
            <div className="text-center">
              <p className="text-[13px] font-medium text-text-secondary/70">Notes will appear here</p>
              <p className="text-[12px] text-text-muted/60 mt-1">Record a meeting to generate AI-powered notes</p>
            </div>
          </div>
        )}

        {/* Processing State */}
        {isProcessing && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <div className="relative">
              <div className="w-12 h-12 rounded-xl bg-status-warning/10 flex items-center justify-center">
                <Loader2 size={24} className="text-status-warning animate-spin" />
              </div>
            </div>
            <div className="text-center">
              <p className="text-[13px] font-medium text-status-warning">Generating notes…</p>
              <p className="text-[12px] text-text-muted mt-1">Qwen is summarising your meeting</p>
            </div>
          </div>
        )}

        {/* Tab Content */}
        {isReady && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="h-full"
            >
              {activeTab === 'Summary' && <SummaryTab text={notes.summary} />}
              {activeTab === 'Key Points' && <KeyPointsTab items={notes.key_points} />}
              {activeTab === 'Action Items' && <ActionItemsTab items={notes.action_items} />}
              {activeTab === 'Decisions' && <DecisionsTab items={notes.decisions} />}
              {activeTab === 'Flashcards' && <FlashcardsTab items={notes.flashcards} />}
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* Export Bar */}
      <ExportBar />
    </div>
  );
};
