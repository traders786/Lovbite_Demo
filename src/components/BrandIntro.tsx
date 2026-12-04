import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Coffee, Sparkles, ArrowRight } from 'lucide-react';
import { asset } from '../lib/asset';

export function BrandIntro() {
  return (
    <section id="story" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto bg-white rounded-[36px] sm:rounded-[48px] p-6 sm:p-10 lg:p-14 shadow-warm-elevated border border-[#FFFAF5]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Authentic Storefront Photo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-[28px] sm:rounded-[34px] overflow-hidden bg-[#F4F1EA]">
              <img
                src={asset('/images/exterior/exterior-day.png')}
                alt="LovBites Café & Kitchen storefront at Om Sai Plaza, Dhanbad"
                loading="lazy"
                className="w-full h-[320px] sm:h-[420px] object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur-sm rounded-[18px] px-4 py-3 shadow-warm-card">
                <p className="font-display font-bold text-sm text-[#010F1C]">
                  Om Sai Plaza · Police Line Road
                </p>
                <p className="text-xs text-[#666666]">Near HDFC Bank, Hirapur, Dhanbad</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Story Copy */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFE7DC] text-[#EB0029] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Our Café &amp; Kitchen
            </span>

            <h2 className="section-heading">Welcome to LovBites</h2>

            <p className="text-lg font-medium text-[#010F1C] leading-snug">
              Where delicious food, refreshing drinks and memorable moments come together.
            </p>

            <p className="text-[16px] text-[#5C6574] leading-relaxed">
              Located on Police Line Road in Hirapur, LovBites brings together the warmth of a
              neighbourhood café and the heartiness of a full-service kitchen. Whether you drop in
              for morning Chole Bhature and Masala Chai, an afternoon Cold Coffee catch-up, or a
              family dinner of Tandoori Kebabs, Indo-Chinese favourites, and Dum Biryani—there’s a
              table waiting for you.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-[20px] bg-[#F4F1EA] p-4 flex items-start gap-3">
                <div className="w-10 h-10 rounded-[12px] bg-[#FFE7DC] text-[#EB0029] flex items-center justify-center shrink-0">
                  <Coffee className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-[#010F1C]">
                    All-Day Café &amp; Dining
                  </h3>
                  <p className="text-xs text-[#666666] mt-0.5">
                    Morning breakfast 8 AM–1 PM &amp; full kitchen 1 PM–11 PM.
                  </p>
                </div>
              </div>

              <div className="rounded-[20px] bg-[#F4F1EA] p-4 flex items-start gap-3">
                <div className="w-10 h-10 rounded-[12px] bg-[#FFE7DC] text-[#FC791A] flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-[#010F1C]">
                    Made Fresh to Order
                  </h3>
                  <p className="text-xs text-[#666666] mt-0.5">
                    North Indian, Indo-Chinese, Continental &amp; Bakery treats.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[14px] bg-[#010F1C] hover:bg-[#EB0029] text-white font-semibold text-sm transition-colors"
              >
                Discover Our Full Menu
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
