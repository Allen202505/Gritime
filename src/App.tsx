/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { TodayPage } from './components/TodayPage';
import { YearsPage } from './components/YearsPage';
import { EntryDetailPage } from './components/EntryDetailPage';
import { ReminderModal } from './components/ReminderModal';
import { BottomNav } from './components/BottomNav';
import { AppState, JournalEntry, Mood } from './types';

const STORAGE_KEY = 'time_grid_app_state';

const INITIAL_ENTRIES: JournalEntry[] = [];

export default function App() {
  const [activeTab, setActiveTab] = useState<'years' | 'today'>('today');
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);
  const [isReminderOpen, setIsReminderOpen] = useState(false);
  
  const [state, setState] = useState<AppState>(() => {
    const defaultState: AppState = {
      entries: INITIAL_ENTRIES,
      reminderTime: '22:30',
      reminderEnabled: false,
      draftMood: 'excellent',
      draftContent: '',
    };

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        console.log('Loaded state from storage:', parsed);
        return { ...defaultState, ...parsed };
      }
    } catch (e) {
      console.error('Failed to load state from storage:', e);
    }
    return defaultState;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      console.log('State persisted to storage');
    } catch (e) {
      console.error('Failed to persist state to storage:', e);
    }
  }, [state]);

  const handleArchive = (entryData: Partial<JournalEntry>) => {
    let finalEntry: JournalEntry;
    if (entryData.id) {
      // Update existing entry
      const existing = state.entries.find(e => e.id === entryData.id);
      finalEntry = { ...existing, ...entryData, lastSaved: new Date().toISOString() } as JournalEntry;
      setState(prev => ({
        ...prev,
        entries: prev.entries.map(e => e.id === entryData.id ? finalEntry : e),
      }));
    } else {
      // Create new entry
      finalEntry = {
        id: Math.random().toString(36).substr(2, 9),
        date: entryData.date || new Date().toISOString(),
        mood: entryData.mood || 'normal',
        content: entryData.content || '',
        wordCount: entryData.wordCount || 0,
        lastSaved: entryData.lastSaved || new Date().toISOString(),
      };

      setState(prev => ({
        ...prev,
        entries: [finalEntry, ...prev.entries],
        draftContent: '', // Clear draft after archiving
        draftMood: 'excellent',
      }));
    }
    
    // Show the detail page for the archived/updated entry
    setSelectedEntry(finalEntry);
  };

  const handleDraftChange = (content: string, mood: Mood) => {
    setState(prev => ({
      ...prev,
      draftContent: content,
      draftMood: mood,
    }));
  };

  const handleTimeChange = (time: string) => {
    setState(prev => ({ ...prev, reminderTime: time }));
  };

  const handleToggleReminder = (enabled: boolean) => {
    setState(prev => ({ ...prev, reminderEnabled: enabled }));
  };

  return (
    <div className="min-h-screen bg-zen-bg font-body selection:bg-zen-excellent/20">
      {selectedEntry ? (
        <EntryDetailPage 
          entry={selectedEntry} 
          onBack={() => setSelectedEntry(null)} 
        />
      ) : activeTab === 'today' ? (
        <TodayPage 
          onArchive={handleArchive} 
          onOpenReminder={() => setIsReminderOpen(true)}
          draftMood={state.draftMood}
          draftContent={state.draftContent}
          onDraftChange={handleDraftChange}
          entries={state.entries}
        />
      ) : (
        <YearsPage 
          entries={state.entries} 
          onSelectDate={setSelectedEntry}
        />
      )}

      {!selectedEntry && (
        <BottomNav 
          activeTab={activeTab} 
          onTabChange={setActiveTab} 
        />
      )}

      <ReminderModal
        isOpen={isReminderOpen}
        onClose={() => setIsReminderOpen(false)}
        time={state.reminderTime}
        enabled={state.reminderEnabled}
        onToggle={handleToggleReminder}
        onTimeChange={handleTimeChange}
      />
    </div>
  );
}
