import { Search, X } from 'lucide-react';

interface MenuSearchProps {
  query: string;
  onChange: (value: string) => void;
  totalResults: number;
}

export function MenuSearch({ query, onChange, totalResults }: MenuSearchProps) {
  return (
    <div className="relative flex-1 min-w-[240px]">
      <Search className="w-5 h-5 text-[#666666] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
      <input
        type="search"
        value={query}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search dishes, e.g. Biryani, Cold Coffee, Paneer, Noodles..."
        aria-label="Search menu items"
        className="w-full pl-12 pr-24 py-3.5 rounded-[16px] bg-white text-[#010F1C] placeholder-[#666666] text-sm sm:text-base shadow-warm-card border border-[#EAE4D8] focus:outline-none focus:border-[#EB0029] transition-colors"
      />
      <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
        <span className="hidden sm:inline-block text-xs font-medium text-[#666666] bg-[#F4F1EA] px-2.5 py-1 rounded-full">
          {totalResults} items
        </span>
        {query && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Clear search"
            className="w-7 h-7 rounded-full bg-[#F4F1EA] hover:bg-[#FFE7DC] text-[#010F1C] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
