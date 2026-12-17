import React from 'react';
import { Megaphone } from 'lucide-react';
import { NavTabId } from './Navbar';
import { useKvkCms } from '../context/KvkCmsContext';

interface BreakingTickerProps {
  onNavigateTab?: (tab: NavTabId) => void;
}

export const BreakingTicker: React.FC<BreakingTickerProps> = ({ onNavigateTab }) => {
  const { notices, lastUpdatedLabel } = useKvkCms();

  const handleNoticeClick = (category: string) => {
    if (!onNavigateTab) return;
    if (category === 'Advisory') {
      onNavigateTab('weather');
    } else if (category === 'Event') {
      onNavigateTab('events');
    } else {
      onNavigateTab('custom-hiring');
    }
  };

  return (
    <div className="w-full bg-white/85 backdrop-blur-sm border-b border-slate-200/80 py-2.5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 pr-4 border-r border-slate-200 shrink-0">
          <Megaphone className="w-3.5 h-3.5 text-emerald-600" />
          <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-emerald-700">
            Notices
          </span>
        </div>

        <div className="flex-1 overflow-hidden">
          <div className="animate-kvk-ticker items-center gap-8 text-xs text-slate-600">
            {[...notices, ...notices].map((notice, idx) => (
              <button
                key={`${notice.id}-${idx}`}
                type="button"
                onClick={() => handleNoticeClick(notice.category)}
                className="hover:text-emerald-700 hover:underline font-medium whitespace-nowrap shrink-0 transition-colors"
              >
                {notice.title}
              </button>
            ))}
          </div>
        </div>

        <span className="hidden md:inline text-[11px] text-slate-500 tabular-nums shrink-0">
          Updated {lastUpdatedLabel}
        </span>
      </div>
    </div>
  );
};
