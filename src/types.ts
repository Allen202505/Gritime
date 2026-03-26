export type Mood = 'excellent' | 'normal' | 'bad';

export interface JournalEntry {
  id: string;
  date: string; // ISO string
  mood: Mood;
  content: string;
  wordCount: number;
  lastSaved: string; // ISO string
}

export interface AppState {
  entries: JournalEntry[];
  reminderTime: string; // "HH:mm"
  reminderEnabled: boolean;
  draftMood: Mood;
  draftContent: string;
}
