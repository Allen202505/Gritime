import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { format, getYear } from 'date-fns';
import { cn } from '@/src/lib/utils';
import { JournalEntry } from '@/src/types';
import { getZenDate, toChineseYear } from '@/src/lib/dateUtils';

interface EntryDetailPageProps {
  entry: JournalEntry;
  onBack: () => void;
}

export function EntryDetailPage({ entry, onBack }: EntryDetailPageProps) {
  const date = new Date(entry.date);
  const dayStr = getZenDate(date);
  const yearStr = `${toChineseYear(getYear(date))}年`;

  const moodColor = {
    excellent: 'bg-zen-excellent',
    normal: 'bg-zen-normal',
    bad: 'bg-zen-bad',
  }[entry.mood];

  return (
    <div className="w-full max-w-md mx-auto min-h-screen bg-zen-bg relative flex flex-col p-8">
      <div className="flex items-start justify-between w-full pt-4 pb-8">
        <button 
          onClick={onBack}
          className="flex size-8 items-center justify-center text-zen-muted hover:text-zen-ink transition-colors"
        >
          <ArrowLeft className="size-7" strokeWidth={1.5} />
        </button>
        <div className={cn("w-8 h-8 flex items-center justify-center shadow-sm", moodColor)}>
          <div className="w-6 h-6 border border-white/30"></div>
        </div>
      </div>

      <div className="flex-1 flex flex-row-reverse mt-12 gap-8">
        <div className="flex flex-col items-center shrink-0">
          <h1 className="font-serif text-zen-ink text-2xl tracking-[0.3em] writing-vertical h-auto">
            {dayStr}
          </h1>
          <p className="font-body text-zen-muted text-sm writing-vertical tracking-widest mt-4">
            {yearStr}
          </p>
        </div>

        <div className="flex-1 pr-4">
          <div className="font-body text-zen-ink text-[17px] leading-[2.2] tracking-wide text-justify whitespace-pre-wrap italic">
            {entry.content}
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 left-0 w-full flex justify-center opacity-30">
        <div className="flex items-center gap-2 text-zen-muted">
          <span className="text-xs tracking-widest">归</span>
        </div>
      </div>
    </div>
  );
}
