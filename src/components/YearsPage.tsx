import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Smile, Meh, Frown } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay, isSameDay, getYear, isSameMonth, addMonths, subMonths } from 'date-fns';
import { cn } from '@/src/lib/utils';
import { JournalEntry, Mood } from '@/src/types';
import { toChineseYear, toChineseMonth, getYearProgress, getSolarTerm } from '@/src/lib/dateUtils';
import { ZEN_QUOTES } from '@/src/constants/quotes';

interface YearsPageProps {
  entries: JournalEntry[];
  onSelectDate: (entry: JournalEntry) => void;
}

export function YearsPage({ entries, onSelectDate }: YearsPageProps) {
  const [viewDate, setViewDate] = useState(new Date());
  const [randomQuote] = useState(() => ZEN_QUOTES[Math.floor(Math.random() * ZEN_QUOTES.length)]);
  
  const now = new Date();
  const currentYear = getYear(viewDate);
  const monthStart = startOfMonth(viewDate);
  const monthEnd = endOfMonth(viewDate);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
  const startDay = getDay(monthStart);
  const progress = getYearProgress(now);

  const handlePrevMonth = () => {
    setViewDate(prev => subMonths(prev, 1));
  };

  const handleNextMonth = () => {
    setViewDate(prev => addMonths(prev, 1));
  };

  const moodCounts = (entries || [])
    .filter(entry => entry && entry.date && isSameMonth(new Date(entry.date), viewDate))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .reduce((acc, entry) => {
      const dateKey = format(new Date(entry.date), 'yyyy-MM-dd');
      if (!acc.processedDays.has(dateKey)) {
        acc.processedDays.add(dateKey);
        acc.counts[entry.mood] = (acc.counts[entry.mood] || 0) + 1;
      }
      return acc;
    }, { counts: {} as Record<Mood, number>, processedDays: new Set<string>() }).counts;

  const getDayMood = (date: Date) => {
    return (entries || []).find(e => e && e.date && isSameDay(new Date(e.date), date))?.mood;
  };

  return (
    <div className="w-full max-w-md mx-auto h-screen pt-6 pb-20 px-6 flex flex-col bg-white overflow-hidden">
      <header className="mb-3 shrink-0">
        <div className="flex justify-between items-start mb-1.5">
          <div className="flex flex-col">
            <h1 className="font-serif text-lg font-light tracking-[0.25em] text-zen-ink">
              {toChineseYear(currentYear)}
            </h1>
            <span className="text-[6px] text-zen-ink/40 tracking-[0.4em] mt-0.5 uppercase font-light">The Flow of Time</span>
          </div>
        </div>
        <div className="flex flex-col gap-1 w-full">
          <div className="flex justify-between items-baseline">
            <span className="text-[6px] tracking-widest text-zen-ink/40 uppercase">今年进度</span>
            <span className="text-[8px] tracking-widest text-zen-ink">{progress}%</span>
          </div>
          <div className="h-[0.5px] w-full bg-zen-ink/5 relative">
            <div className="h-[1px] bg-zen-ink absolute top-[-0.25px]" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      </header>

      <section className="mb-3 shrink-0">
        <div className="rounded-xl shadow-moonlight overflow-hidden border border-black/[0.05] bg-white">
          <div className="flex items-center justify-between px-4 py-2.5">
            <button 
              onClick={handlePrevMonth}
              className="p-1 hover:bg-zen-bg rounded-full transition-colors"
            >
              <ChevronLeft className="size-3.5 text-zen-muted" />
            </button>
            <div className="text-center">
              <h2 className="font-serif text-xl tracking-tighter text-zen-ink leading-tight">{toChineseMonth(viewDate.getMonth())}</h2>
              <p className="text-[7px] tracking-[0.2em] uppercase text-zen-muted mt-0 opacity-60">
                {toChineseYear(currentYear)} · {getSolarTerm(viewDate)}
              </p>
            </div>
            <button 
              onClick={handleNextMonth}
              className="p-1 hover:bg-zen-bg rounded-full transition-colors"
            >
              <ChevronRight className="size-3.5 text-zen-muted" />
            </button>
          </div>

          <div className="px-4 pb-3">
            <div className="grid grid-cols-7 gap-1 mb-1.5">
              {['日', '一', '二', '三', '四', '五', '六'].map(d => (
                <div key={d} className="text-center text-[7px] tracking-widest text-zen-muted uppercase">{d}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: startDay }).map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square" />
              ))}
              {days.map(day => {
                const mood = getDayMood(day);
                const entry = entries.find(e => isSameDay(new Date(e.date), day));
                return (
                  <button
                    key={day.toISOString()}
                    onClick={() => entry && onSelectDate(entry)}
                    className={cn(
                      "aspect-square rounded-md flex items-center justify-center text-[8px] transition-all",
                      mood === 'excellent' && "bg-zen-excellent text-white font-medium",
                      mood === 'normal' && "bg-zen-normal text-white font-medium",
                      mood === 'bad' && "bg-zen-bad text-white font-medium",
                      !mood && "bg-zen-bg text-zen-muted/30"
                    )}
                  >
                    {format(day, 'd')}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-2 mb-4 shrink-0">
        <div className="flex items-baseline justify-between mb-2">
          <h3 className="font-serif text-sm text-zen-ink">月度分布</h3>
          <span className="text-[7px] tracking-widest text-zen-muted uppercase">月度心境统计</span>
        </div>
        <div className="grid grid-cols-3 gap-2.5 mb-6">
          <div className="bg-zen-bg rounded-lg p-1.5 text-center border border-black/[0.02] flex flex-col items-center">
            <Smile className="size-5 mb-0.5 text-zen-excellent" fill="currentColor" fillOpacity={0.2} />
            <div className="text-[7px] text-zen-muted mb-0 font-medium">很棒</div>
            <div className="font-serif text-base text-zen-ink">{moodCounts.excellent || 0}</div>
          </div>
          <div className="bg-zen-bg rounded-lg p-1.5 text-center border border-black/[0.02] flex flex-col items-center">
            <Meh className="size-5 mb-0.5 text-zen-normal" fill="currentColor" fillOpacity={0.2} />
            <div className="text-[7px] text-zen-muted mb-0 font-medium">一般</div>
            <div className="font-serif text-base text-zen-ink">{moodCounts.normal || 0}</div>
          </div>
          <div className="bg-zen-bg rounded-lg p-1.5 text-center border border-black/[0.02] flex flex-col items-center">
            <Frown className="size-5 mb-0.5 text-zen-bad" fill="currentColor" fillOpacity={0.2} />
            <div className="text-[7px] text-zen-muted mb-0 font-medium">不好</div>
            <div className="font-serif text-base text-zen-ink">{moodCounts.bad || 0}</div>
          </div>
        </div>

        <div className="text-center">
          <p className="font-serif italic text-zen-muted/40 text-[13px] leading-relaxed max-w-xs mx-auto mb-4">
            “{randomQuote}”
          </p>
          <div className="w-12 h-[0.5px] bg-zen-ink/5 mx-auto"></div>
        </div>
      </section>
    </div>
  );
}
