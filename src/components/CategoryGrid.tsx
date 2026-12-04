import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menu';
import { asset } from '../lib/asset';

const DISPLAY_CATEGORIES = [
  'Breakfast',
  'Starters & Appetizers',
  'Kebab & Tandoor',
  'Chinese Kitchen',
  'Continental Kitchen',
  'Main Course',
  'Rice & Biryani',
  'Shakes & Mocktails',
  'Beverages',
  'Bakery & Desserts',
];

export function CategoryGrid() {
  const categories = MENU_CATEGORIES.filter((c) => DISPLAY_CATEGORIES.includes(c.name));

  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto space-y-3 mb-10 sm:mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFE7DC] text-[#FC791A] text-xs font-bold uppercase tracking-wider">
            Browse by Craving
          </span>
          <h2 className="section-heading">Explore Our Kitchen</h2>
          <p className="text-[16px] text-[#5C6574]">
            Tap any category below to jump straight into that section of our live digital menu.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {categories.map((cat, idx) => {
            const count = MENU_ITEMS.filter((i) => i.category === cat.name).length;
            return (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.03 }}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  to={`/menu?category=${encodeURIComponent(cat.name)}`}
                  className="group block bg-white rounded-[22px] p-3 shadow-warm-card hover:shadow-warm-elevated border border-[#FFFAF5] transition-shadow duration-300 h-full"
                >
                  <div className="relative aspect-[4/3] rounded-[16px] overflow-hidden bg-[#F4F1EA]">
                    <img
                      src={asset(cat.image)}
                      alt={cat.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                    />
                    <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 text-[#010F1C] group-hover:bg-[#EB0029] group-hover:text-white group-hover:rotate-12 flex items-center justify-center transition-all shadow-sm">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div className="pt-3 px-1">
                    <h3 className="font-display font-bold text-sm sm:text-[15px] text-[#010F1C] group-hover:text-[#EB0029] transition-colors leading-snug">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-[#666666] mt-0.5">{count} items</p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
