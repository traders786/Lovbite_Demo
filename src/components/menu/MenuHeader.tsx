import { MapPin, Clock, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/business';
import { asset } from '../../lib/asset';

export function MenuHeader() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 pt-4 pb-6">
      <div className="max-w-7xl mx-auto relative rounded-[28px] sm:rounded-[36px] overflow-hidden bg-white shadow-warm-elevated border border-[#FFFAF5]">
        <div className="grid grid-cols-1 md:grid-cols-12 items-center">
          <div className="md:col-span-7 p-6 sm:p-8 lg:p-10 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFE7DC] text-[#EB0029] text-xs font-bold uppercase tracking-wider">
              Digital Food Menu
            </div>
            <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#010F1C] tracking-tight">
              LovBites Café &amp; Kitchen
            </h1>
            <p className="text-sm sm:text-base text-[#5C6574] max-w-xl">
              Freshly prepared North Indian, Indo-Chinese, Continental, Breakfast &amp; Café
              beverages. Browse by category or search your favourite dish below.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs sm:text-sm text-[#666666]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#EB0029]" />
                Hirapur, Dhanbad
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#FC791A]" />
                {BUSINESS_INFO.hoursDisplay}
              </span>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-[#EB0029] font-medium"
              >
                <Phone className="w-4 h-4 text-[#FC791A]" />
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="md:col-span-5 h-44 sm:h-56 md:h-full min-h-[210px] relative">
            <img
              src={asset('/images/food/tandoori-tikka.jpg')}
              alt="Freshly grilled dishes at LovBites Dhanbad"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-white/30 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
