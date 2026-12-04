import { SearchX, RotateCcw } from 'lucide-react';

interface MenuEmptyStateProps {
  onReset: () => void;
}

export function MenuEmptyState({ onReset }: MenuEmptyStateProps) {
  return (
    <div className="bg-white rounded-[32px] p-10 sm:p-14 text-center shadow-warm-card border border-[#FFFAF5] max-w-lg mx-auto my-10 space-y-4">
      <div className="w-16 h-16 rounded-full bg-[#FFE7DC] text-[#EB0029] flex items-center justify-center mx-auto">
        <SearchX className="w-8 h-8" />
      </div>
      <h3 className="font-display font-bold text-xl text-[#010F1C]">No matching dishes found</h3>
      <p className="text-sm text-[#5C6574]">
        Try a different dish name or clear your filters to see all 214 items on our menu.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="inline-flex items-center gap-2 px-5 py-3 rounded-[14px] bg-[#EB0029] text-white text-sm font-semibold cursor-pointer"
      >
        <RotateCcw className="w-4 h-4" />
        Reset Filters
      </button>
    </div>
  );
}
