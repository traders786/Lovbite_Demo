import { useRef } from 'react';

interface MenuCategoryTabsProps {
  categories: string[];
  activeCategory: string;
  onSelectCategory: (category: string) => void;
}

export function MenuCategoryTabs({
  categories,
  activeCategory,
  onSelectCategory,
}: MenuCategoryTabsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="sticky top-[74px] sm:top-[82px] z-30 bg-[#F4F1EA]/95 backdrop-blur-md py-3 border-b border-[#E6E0D4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={scrollRef}
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5"
          role="tablist"
          aria-label="Menu categories"
        >
          {['All', ...categories].map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(cat)}
                className={`shrink-0 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer min-h-[40px] ${
                  active
                    ? 'bg-[#EB0029] text-white shadow-warm-card'
                    : 'bg-white text-[#5C6574] hover:text-[#010F1C] border border-[#EAE4D8]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
