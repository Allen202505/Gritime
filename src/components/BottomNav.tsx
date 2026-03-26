import React, { useState, useEffect } from 'react';
import { LayoutGrid, CircleDot } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface BottomNavProps {
  activeTab: 'years' | 'today';
  onTabChange: (tab: 'years' | 'today') => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 w-full max-w-md mx-auto bg-white/80 backdrop-blur-xl border-t border-black/[0.05] flex justify-around items-center py-4 px-12 z-50">
      <button
        onClick={() => onTabChange('years')}
        className={cn(
          "flex flex-col items-center gap-1 group transition-colors",
          activeTab === 'years' ? "text-zen-ink" : "text-zen-muted"
        )}
      >
        <LayoutGrid className="size-6" strokeWidth={activeTab === 'years' ? 2 : 1.5} />
        <span className="text-[10px] tracking-widest">岁月</span>
      </button>
      <button
        onClick={() => onTabChange('today')}
        className={cn(
          "flex flex-col items-center gap-1 group transition-colors",
          activeTab === 'today' ? "text-zen-ink" : "text-zen-muted"
        )}
      >
        <CircleDot className="size-6" strokeWidth={activeTab === 'today' ? 2 : 1.5} />
        <span className="text-[10px] tracking-widest">今日</span>
      </button>
    </nav>
  );
}
