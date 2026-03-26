import React, { useState, useRef, useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface ReminderModalProps {
  isOpen: boolean;
  onClose: () => void;
  time: string;
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
  onTimeChange: (time: string) => void;
}

export function ReminderModal({ isOpen, onClose, time, enabled, onToggle, onTimeChange }: ReminderModalProps) {
  const [hour, setHour] = useState(time.split(':')[0]);
  const [minute, setMinute] = useState(time.split(':')[1]);

  const hours = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));
  const minutes = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0'));

  const hourRef = useRef<HTMLDivElement>(null);
  const minuteRef = useRef<HTMLDivElement>(null);

  // Sync scroll position on mount
  useEffect(() => {
    if (isOpen) {
      const hIndex = hours.indexOf(hour);
      const mIndex = minutes.indexOf(minute);
      
      if (hourRef.current) hourRef.current.scrollTop = hIndex * 48;
      if (minuteRef.current) minuteRef.current.scrollTop = mIndex * 48;
    }
  }, [isOpen]);

  // Update parent state when hour/minute changes
  useEffect(() => {
    if (isOpen) {
      const newTime = `${hour}:${minute}`;
      if (newTime !== time) {
        onTimeChange(newTime);
      }
    }
  }, [hour, minute, isOpen]);

  const handleScroll = (ref: React.RefObject<HTMLDivElement>, setter: (val: string) => void, items: string[]) => {
    if (!ref.current) return;
    const scrollPos = ref.current.scrollTop;
    const index = Math.round(scrollPos / 48);
    if (items[index] && items[index] !== (ref === hourRef ? hour : minute)) {
      setter(items[index]);
    }
  };

  const handleToggle = async (newEnabled: boolean) => {
    console.log('Toggle clicked:', newEnabled);
    if (newEnabled) {
      try {
        if (!("Notification" in window)) {
          console.warn("Notifications not supported");
          onToggle(true); // Still allow toggle in UI for demo
          return;
        }
        
        if (Notification.permission === "granted") {
          onToggle(true);
        } else if (Notification.permission !== "denied") {
          const permission = await Notification.requestPermission();
          if (permission === "granted") {
            onToggle(true);
          } else {
            console.warn("Notification permission denied by user");
            onToggle(true); // Still allow toggle in UI for demo, but log it
          }
        } else {
          console.warn("Notification permission already denied");
          onToggle(true); // Still allow toggle in UI for demo
        }
      } catch (e) {
        console.error("Error requesting notification permission:", e);
        onToggle(true); // Fallback: allow toggle anyway
      }
    } else {
      onToggle(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-[60]"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 w-full max-w-md mx-auto h-[60%] bg-zen-bg z-[70] flex flex-col shadow-2xl"
          >
            <div className="w-full pt-4 pb-2 flex justify-center items-center cursor-ns-resize group">
              <div className="w-12 h-1 bg-zen-muted/30 group-hover:bg-zen-muted/50 transition-colors rounded-full" />
            </div>

            <div className="w-full px-8 py-4 flex justify-between items-center border-b border-black/[0.05]">
              <h2 className="font-serif text-2xl text-zen-ink tracking-widest font-normal">钟声</h2>
              <button onClick={onClose} className="text-zen-muted hover:text-zen-ink transition-colors p-2">
                <X className="size-6" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 flex flex-col justify-between px-8 py-8 relative">
              <div className="relative w-full h-48 flex justify-center items-center overflow-hidden">
                <div className="absolute top-1/2 left-0 w-full h-12 -translate-y-1/2 border-y border-black/[0.05] pointer-events-none z-10" />
                <div className="absolute inset-0 bg-gradient-to-b from-zen-bg via-transparent to-zen-bg pointer-events-none z-10" />
                
                <div className="flex space-x-12 w-full max-w-xs justify-center z-0 relative">
                  <div 
                    ref={hourRef}
                    onScroll={() => handleScroll(hourRef, setHour, hours)}
                    className="h-48 overflow-y-scroll no-scrollbar snap-y snap-mandatory w-16 text-center"
                  >
                    <div className="h-[72px]" />
                    {hours.map(h => (
                      <div key={h} className={cn(
                        "h-12 flex items-center justify-center snap-center font-serif transition-all duration-300",
                        hour === h ? "text-zen-ink text-4xl font-medium" : "text-zen-muted/40 text-2xl"
                      )}>
                        {h}
                      </div>
                    ))}
                    <div className="h-[72px]" />
                  </div>

                  <div className="h-48 flex items-center justify-center pb-2">
                    <span className="font-serif text-3xl text-zen-ink">:</span>
                  </div>

                  <div 
                    ref={minuteRef}
                    onScroll={() => handleScroll(minuteRef, setMinute, minutes)}
                    className="h-48 overflow-y-scroll no-scrollbar snap-y snap-mandatory w-16 text-center"
                  >
                    <div className="h-[72px]" />
                    {minutes.map(m => (
                      <div key={m} className={cn(
                        "h-12 flex items-center justify-center snap-center font-serif transition-all duration-300",
                        minute === m ? "text-zen-ink text-4xl font-medium" : "text-zen-muted/40 text-2xl"
                      )}>
                        {m}
                      </div>
                    ))}
                    <div className="h-[72px]" />
                  </div>
                </div>
              </div>

              <div className="w-full flex items-center justify-between mt-auto pt-8 border-t border-black/[0.03]">
                <div className="flex flex-col">
                  <span className="font-serif text-lg text-zen-ink tracking-wider">每日回响</span>
                  <span className="text-sm text-zen-muted mt-1">在这个时间提醒我记录今日</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggle(!enabled)}
                  className={cn(
                    "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-300 focus:outline-none ring-offset-2 focus:ring-2 focus:ring-zen-excellent/50",
                    enabled ? "bg-zen-excellent" : "bg-zen-muted/20"
                  )}
                >
                  <span
                    className={cn(
                      "inline-block h-5 w-5 transform rounded-full bg-white transition-transform duration-300 shadow-sm",
                      enabled ? "translate-x-5" : "translate-x-1"
                    )}
                  />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
