import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import { MENU_ITEMS } from '../data/menu';
import { VegBadge } from './VegBadge';
import { asset } from '../lib/asset';

export function FeaturedMenu() {
  const featured = MENU_ITEMS.filter((item) => item.isFeatured).slice(0, 8);

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45 }}
            className="space-y-3"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFE7DC] text-[#EB0029] text-xs font-bold uppercase tracking-wider">
              Signature Picks
            </span>
            <h2 className="section-heading">Made to Make You Crave More</h2>
          </motion.div>

          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[14px] bg-white hover:bg-[#EB0029] text-[#010F1C] hover:text-white font-semibold text-sm shadow-warm-card transition-all shrink-0 self-start sm:self-auto"
            >
              View All 214 Dishes
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -6 }}
              className="group bg-white rounded-[24px] p-3.5 shadow-warm-card hover:shadow-warm-elevated border border-[#FFFAF5] flex flex-col justify-between transition-shadow duration-300"
            >
              <div>
                <div className="relative aspect-[4/3] rounded-[18px] overflow-hidden bg-[#F4F1EA]">
                  <img
                    src={asset(item.image)}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute top-3 left-3">
                    <VegBadge isVeg={item.isVeg} />
                  </div>
                  {item.availability !== 'ALL DAY' && (
                    <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#010F1C]/80 text-white text-[11px] font-medium backdrop-blur-sm">
                      <Clock className="w-3 h-3 text-[#FC791A]" />
                      {item.availability}
                    </span>
                  )}
                </div>

                <div className="pt-4 px-1.5 space-y-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#FC791A]">
                    {item.category}
                  </span>
                  <h3 className="font-display font-bold text-base text-[#010F1C] leading-snug line-clamp-1 group-hover:text-[#EB0029] transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#666666] leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="pt-4 mt-3 px-1.5 border-t border-[#F4F1EA] flex items-center justify-between">
                <span className="font-display font-black text-lg text-[#010F1C]">
                  {item.priceLabel}
                </span>
                <Link
                  to={`/menu?category=${encodeURIComponent(item.category)}`}
                  className="text-xs font-semibold text-[#EB0029] hover:underline inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                >
                  View in Menu
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
