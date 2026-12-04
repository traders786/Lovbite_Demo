import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { MENU_ITEMS, MENU_CATEGORIES } from '../data/menu';
import { MenuHeader } from '../components/menu/MenuHeader';
import { MenuSearch } from '../components/menu/MenuSearch';
import { MenuFilters, DietFilter } from '../components/menu/MenuFilters';
import { MenuCategoryTabs } from '../components/menu/MenuCategoryTabs';
import { MenuGrid } from '../components/menu/MenuGrid';
import { MenuEmptyState } from '../components/menu/MenuEmptyState';

export function Menu() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';

  const [activeCategory, setActiveCategory] = useState<string>(initialCat);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [diet, setDiet] = useState<DietFilter>('all');
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    document.title = 'Digital Menu — LovBites Café & Kitchen, Dhanbad';
  }, []);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat) {
      setActiveCategory(paramCat);
    }
  }, [searchParams]);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const categoryNames = useMemo(
    () => MENU_CATEGORIES.map((c) => c.name).filter((name) => MENU_ITEMS.some((i) => i.category === name)),
    []
  );

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (activeCategory !== 'All' && item.category !== activeCategory) return false;
      if (diet === 'veg' && !item.isVeg) return false;
      if (diet === 'nonveg' && item.isVeg) return false;
      if (q) {
        const match =
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.subCategory.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [activeCategory, diet, searchQuery]);

  const handleCategorySelect = (cat: string) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
    window.scrollTo({ top: 220, behavior: 'smooth' });
  };

  const handleReset = () => {
    setActiveCategory('All');
    setSearchQuery('');
    setDiet('all');
    setSearchParams({});
  };

  return (
    <main className="min-h-screen pb-20">
      <MenuHeader />

      {/* Search & Diet Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
        <div className="flex flex-col lg:flex-row lg:items-center gap-3.5">
          <MenuSearch
            query={searchQuery}
            onChange={setSearchQuery}
            totalResults={filteredItems.length}
          />
          <MenuFilters diet={diet} onDietChange={setDiet} />
        </div>
      </div>

      {/* Sticky Category Tabs */}
      <MenuCategoryTabs
        categories={categoryNames}
        activeCategory={activeCategory}
        onSelectCategory={handleCategorySelect}
      />

      {/* Menu Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {filteredItems.length === 0 ? (
          <MenuEmptyState onReset={handleReset} />
        ) : (
          <MenuGrid items={filteredItems} activeCategory={activeCategory} />
        )}
      </div>

      {/* Floating Back to Top */}
      {showTopBtn && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-[#EB0029] hover:bg-[#c90023] text-white shadow-warm-elevated flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </main>
  );
}
