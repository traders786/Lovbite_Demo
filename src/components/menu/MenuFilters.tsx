import { VegBadge } from '../VegBadge';

export type DietFilter = 'all' | 'veg' | 'nonveg';

interface MenuFiltersProps {
  diet: DietFilter;
  onDietChange: (diet: DietFilter) => void;
}

export function MenuFilters({ diet, onDietChange }: MenuFiltersProps) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <button
        type="button"
        onClick={() => onDietChange('all')}
        className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer min-h-[42px] ${
          diet === 'all'
            ? 'bg-[#010F1C] text-white shadow-warm-card'
            : 'bg-white text-[#5C6574] hover:text-[#010F1C] border border-[#EAE4D8]'
        }`}
      >
        All Dishes
      </button>

      <button
        type="button"
        onClick={() => onDietChange(diet === 'veg' ? 'all' : 'veg')}
        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer min-h-[42px] ${
          diet === 'veg'
            ? 'bg-[#15803D] text-white shadow-warm-card'
            : 'bg-white text-[#010F1C] hover:bg-[#F0FDF4] border border-[#EAE4D8]'
        }`}
      >
        <VegBadge isVeg={true} />
        Pure Veg
      </button>

      <button
        type="button"
        onClick={() => onDietChange(diet === 'nonveg' ? 'all' : 'nonveg')}
        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer min-h-[42px] ${
          diet === 'nonveg'
            ? 'bg-[#EB0029] text-white shadow-warm-card'
            : 'bg-white text-[#010F1C] hover:bg-[#FFE7DC] border border-[#EAE4D8]'
        }`}
      >
        <VegBadge isVeg={false} />
        Non-Veg
      </button>
    </div>
  );
}
