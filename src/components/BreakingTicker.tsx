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
    <div className="w-full bg-[#f8f4eb] border-b border-[#e5decb] py-2.5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Left Notices Label */}
        <div className="flex items-center gap-2 pr-4 border-r border-stone-300 shrink-0">
          <Megaphone className="w-3.5 h-3.5 text-[#8c5d22]" />
          <span className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#8c5d22]">
            NOTICES
          </span>
        </div>

        {/* Center Scrolling Announcements */}
        <div className="flex-1 overflow-hidden">
          <div className="animate-kvk-ticker items-center gap-8 text-xs text-stone-700">
            {[...notices, ...notices].map((notice, idx) => (
              <button
                key={`${notice.id}-${idx}`}
                type="button"
                onClick={() => handleNoticeClick(notice.category)}
                className="hover:text-[#255234] hover:underline font-medium whitespace-nowrap shrink-0 transition-colors"
              >
                {notice.title}
              </button>
            ))}
          </div>
        </div>

        {/* Right Updated Stamp */}
        <span className="hidden md:inline text-[11px] text-stone-500 tabular-nums shrink-0">
          Updated {lastUpdatedLabel}
        </span>
      </div>
    </div>
  );
};
