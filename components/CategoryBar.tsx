'use client';

import { useState, useRef } from 'react';
import { cn } from '@/lib/utils';

const categories = [
  'All Stays',
  'Tea Estates',
  'Farms',
  'Mountains',
  'Castles',
  'Tropical',
  'Arctic',
  'Desert',
  'Heritage',
  'Modern',
  'Rustic'
];

export function CategoryBar() {
  const [activeCategory, setActiveCategory] = useState('All Stays');
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="bg-background py-8 border-y border-border/40">
      <div className="max-w-[2520px] mx-auto xl:px-20 md:px-10 px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="flex items-center gap-4 overflow-x-auto no-scrollbar scroll-smooth">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "text-sm font-black uppercase tracking-[0.2em] whitespace-nowrap px-4 py-2 transition-all duration-300 relative",
                  activeCategory === cat 
                    ? "text-primary" 
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {cat}
                {activeCategory === cat && (
                  <div className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary animate-in fade-in slide-in-from-bottom-1" />
                )}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-6">
             <div className="h-px w-20 bg-border hidden lg:block" />
             <button className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground hover:text-primary transition-colors flex items-center gap-3 group">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                Advanced Filters
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
