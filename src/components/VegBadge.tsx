interface VegBadgeProps {
  isVeg: boolean;
  showLabel?: boolean;
  size?: 'sm' | 'md';
}

export function VegBadge({ isVeg, showLabel = false, size = 'sm' }: VegBadgeProps) {
  const boxSize = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  const dotSize = size === 'sm' ? 'w-2 h-2' : 'w-2.5 h-2.5';

  return (
    <span
      className="inline-flex items-center gap-1.5"
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
    >
      <span
        className={`${boxSize} rounded-[4px] border-2 flex items-center justify-center shrink-0 bg-white ${
          isVeg ? 'border-[#15803D]' : 'border-[#EB0029]'
        }`}
      >
        <span
          className={`${dotSize} rounded-full ${
            isVeg ? 'bg-[#15803D]' : 'bg-[#EB0029]'
          }`}
        />
      </span>
      {showLabel && (
        <span className="text-xs font-medium text-[#5C6574]">
          {isVeg ? 'Veg' : 'Non-Veg'}
        </span>
      )}
    </span>
  );
}
