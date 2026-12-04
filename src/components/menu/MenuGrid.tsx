import { MenuItem } from '../../data/menu';
import { MenuItemCard } from './MenuItemCard';

interface MenuGridProps {
  items: MenuItem[];
  activeCategory: string;
}

export function MenuGrid({ items, activeCategory }: MenuGridProps) {
  // Group by category when viewing 'All' so browsing is structured
  if (activeCategory === 'All') {
    const grouped = items.reduce<Record<string, MenuItem[]>>((acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    }, {});

    return (
      <div className="space-y-12">
        {Object.entries(grouped).map(([category, catItems]) => (
          <section key={category} aria-label={category}>
            <div className="flex items-baseline justify-between mb-5 border-b border-[#E6E0D4] pb-2.5">
              <h2 className="font-display font-black text-2xl sm:text-3xl text-[#010F1C]">
                {category}
              </h2>
              <span className="text-xs sm:text-sm font-semibold text-[#FC791A]">
                {catItems.length} {catItems.length === 1 ? 'dish' : 'dishes'}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {catItems.map((item) => (
                <MenuItemCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        ))}
      </div>
    );
  }

  return (
    <section aria-label={activeCategory}>
      <div className="flex items-baseline justify-between mb-5 border-b border-[#E6E0D4] pb-2.5">
        <h2 className="font-display font-black text-2xl sm:text-3xl text-[#010F1C]">
          {activeCategory}
        </h2>
        <span className="text-xs sm:text-sm font-semibold text-[#FC791A]">
          {items.length} {items.length === 1 ? 'dish' : 'dishes'}
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {items.map((item) => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
