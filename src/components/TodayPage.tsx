import React, { useState, useEffect } from 'react';
import { Bell, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { format, isSameDay } from 'date-fns';
import { cn } from '@/src/lib/utils';
import { Mood, JournalEntry } from '@/src/types';
import { getZenDate } from '@/src/lib/dateUtils';
import { ZEN_QUOTES } from '@/src/constants/quotes';

interface TodayPageProps {
  onArchive: (entry: Partial<JournalEntry>) => void;
  onOpenReminder: () => void;
  draftMood: Mood;
  draftContent: string;
  onDraftChange: (content: string, mood: Mood) => void;
  entries: JournalEntry[];
}

const MOODS: { type: Mood; emoji: string; label: string; color: string }[] = [
  { type: 'excellent', emoji: '😊', label: '很棒', color: 'bg-zen-excellent' },
  { type: 'normal', emoji: '😐', label: '一般', color: 'bg-zen-normal' },
  { type: 'bad', emoji: '😔', label: '不好', color: 'bg-zen-bad' },
];

export function TodayPage({ onArchive, onOpenReminder, draftMood, draftContent, onDraftChange, entries }: TodayPageProps) {
  const [lastSaved, setLastSaved] = useState(new Date());
  const [randomQuote] = useState(() => ZEN_QUOTES[Math.floor(Math.random() * ZEN_QUOTES.length)]);
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  const now = new Date();
  const dateStr = getZenDate(now);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [draftContent]);

  // Check if there's already an entry for today
  const todayEntry = (entries || []).find(e => e && e.date && isSameDay(new Date(e.date), now));
  
  // If today's entry exists and draft is empty, we could potentially load it.
  useEffect(() => {
    if (todayEntry && !draftContent && draftMood === 'excellent') {
      onDraftChange(todayEntry.content, todayEntry.mood);
    }
  }, [todayEntry, draftContent, draftMood, onDraftChange]);

  const wordCount = (draftContent || '').trim().length;

  const handleArchive = () => {
    onArchive({
      id: todayEntry?.id, // Pass ID if updating
      mood: draftMood,
      content: draftContent,
      wordCount,
      lastSaved: new Date().toISOString(),
      date: todayEntry?.date || new Date().toISOString(),
    });
    setLastSaved(new Date());
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onDraftChange(e.target.value, draftMood);
  };

  const handleMoodChange = (newMood: Mood) => {
    onDraftChange(draftContent, newMood);
  };

  return (
    <div className="w-full max-w-md mx-auto min-h-screen pt-10 pb-28 px-8 flex flex-col">
      <header className="flex items-center justify-between mb-6 shrink-0">
        <h1 className="text-zen-ink text-3xl font-serif tracking-wide">{dateStr}</h1>
        <button 
          onClick={onOpenReminder}
          className="text-zen-ink/80 hover:text-zen-ink transition-colors"
        >
          <Bell className="size-6" strokeWidth={1.5} />
        </button>
      </header>

      <section className="mb-4 shrink-0">
        <p className="text-[13px] text-zen-muted tracking-widest uppercase mb-3">今日感受</p>
        <div className="flex justify-between gap-3">
          {MOODS.map((m) => (
            <button
              key={m.type}
              onClick={() => handleMoodChange(m.type)}
              className={cn(
                "flex flex-col items-center justify-center py-4 flex-1 rounded-2xl transition-all duration-500 border border-transparent",
                draftMood === m.type 
                  ? cn(m.color, "text-white shadow-sm") 
                  : "bg-transparent text-zen-muted"
              )}
            >
              <span className="text-2xl mb-1">{m.emoji}</span>
              <span className={cn(
                "text-[12px] font-light tracking-wider",
                draftMood === m.type ? "text-white" : "text-zen-muted"
              )}>
                {m.label}
              </span>
            </button>
          ))}
        </div>
      </section>

      <motion.div 
        layout
        className="bg-white rounded-[32px] hairline-border p-8 flex flex-col flex-1 min-h-[320px] shadow-moonlight mb-4"
      >
        <h2 className="text-[13px] text-zen-muted tracking-widest mb-6 shrink-0">今日复盘</h2>
        
        <textarea
          ref={textareaRef}
          value={draftContent}
          onChange={handleContentChange}
          className="w-full bg-transparent border-0 text-zen-ink/80 text-[17px] leading-[2.0] p-0 resize-none focus:ring-0 placeholder:text-zen-muted/30 italic font-body overflow-hidden"
          placeholder="今日何所思，何所得，何所失……"
          rows={1}
        />
        
        {/* Spacer to push the footer to the bottom of the card */}
        <div className="flex-1 min-h-[20px]" />
        
        <div className="flex mt-6 pt-6 border-t border-black/[0.03] justify-between items-center shrink-0">
          <div className="flex flex-col">
            {todayEntry ? (
              <div className="flex items-center gap-2 text-zen-excellent">
                <CheckCircle2 className="size-4" />
                <span className="text-[12px] font-light tracking-wider">今日已归存</span>
              </div>
            ) : (
              <>
                <span className="text-[11px] text-zen-muted/60 font-light italic">
                  已于 {format(lastSaved, 'HH:mm')} 自动暂存
                </span>
                <span className="text-[12px] text-zen-muted font-light tracking-wider">
                  {wordCount} 字
                </span>
              </>
            )}
          </div>
          <button 
            onClick={handleArchive}
            className="py-3 px-8 border border-black/[0.08] rounded-xl text-[14px] text-zen-ink tracking-[0.8em] hover:bg-black/[0.02] transition-colors pl-[1.6em]"
          >
            {todayEntry ? '更新' : '归存'}
          </button>
        </div>
      </motion.div>
      
      <section className="mt-auto text-center pt-2 pb-10 shrink-0">
        <p className="font-serif italic text-zen-muted/40 text-[13px] leading-relaxed max-w-xs mx-auto mb-4">
          “{randomQuote}”
        </p>
        <div className="w-12 h-[0.5px] bg-zen-ink/5 mx-auto"></div>
      </section>
    </div>
  );
}
