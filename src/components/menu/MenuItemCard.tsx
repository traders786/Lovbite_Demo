import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Star } from 'lucide-react';
import { MenuItem } from '../../data/menu';
import { VegBadge } from '../VegBadge';
import { asset } from '../../lib/asset';

interface MenuItemCardProps {
  item: MenuItem;
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  const [imgSrc, setImgSrc] = useState(asset(item.image));

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      whileHover={{ y: -3 }}
      className="group bg-white rounded-[22px] p-3.5 shadow-warm-card hover:shadow-warm-elevated border border-[#FFFAF5] flex gap-3.5 sm:gap-4 transition-shadow duration-200"
    >
      {/* Thumbnail */}
      <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-[16px] overflow-hidden bg-[#F4F1EA] shrink-0">
        <img
          src={imgSrc}
          alt={item.name}
          loading="lazy"
          onError={() => setImgSrc(asset('/images/food/crispy-starter.jpg'))}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-400 ease-out"
        />
        {item.isFeatured && (
          <span className="absolute bottom-1.5 left-1.5 inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-[#FC791A] text-white text-[10px] font-bold">
            <Star className="w-2.5 h-2.5 fill-white" />
            Popular
          </span>
        )}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <VegBadge isVeg={item.isVeg} />
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#FC791A] truncate">
                {item.subCategory || item.category}
              </span>
            </div>
            {item.availability !== 'ALL DAY' && (
              <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#F4F1EA] text-[#5C6574]">
                <Clock className="w-2.5 h-2.5 text-[#FC791A]" />
                {item.availability}
              </span>
            )}
          </div>

          <h3 className="font-display font-bold text-sm sm:text-base text-[#010F1C] group-hover:text-[#EB0029] transition-colors mt-1 leading-snug">
            {item.name}
          </h3>
          <p className="text-xs text-[#666666] mt-1 line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </div>

        <div className="pt-2 flex items-center justify-between">
          <span className="font-display font-black text-base sm:text-lg text-[#010F1C]">
            {item.priceLabel}
          </span>
          {!item.isAvailable && (
            <span className="text-[11px] font-semibold text-[#EB0029] bg-[#FFE7DC] px-2.5 py-0.5 rounded-full">
              Currently Unavailable
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
