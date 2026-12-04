import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, ArrowRight, UtensilsCrossed, Sparkles } from 'lucide-react';
import { asset } from '../lib/asset';

const HERO_SPOTLIGHTS = [
  {
    image: '/images/hero/crispy-starter.jpg',
    tag: 'Guest Favourite',
    title: 'Crispy Starters & Café Bites',
    price: 'From ₹149',
  },
  {
    image: '/images/food/dum-biryani.jpg',
    tag: 'Signature Kitchen',
    title: 'Hyderabadi Dum Biryani',
    price: 'From ₹249',
  },
  {
    image: '/images/beverages/chocolate-shake.jpg',
    tag: 'Café Chillers',
    title: 'Thick Shakes & Cold Coffee',
    price: 'From ₹139',
  },
];

export function Hero() {
  const [spotlightIdx, setSpotlightIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSpotlightIdx((prev) => (prev + 1) % HERO_SPOTLIGHTS.length);
    }, 3800);
    return () => clearInterval(timer);
  }, []);

  const currentSpot = HERO_SPOTLIGHTS[spotlightIdx];

  return (
    <section className="relative pt-6 sm:pt-10 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Subtle warm decorative background glow */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.5, 0.35] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#FFE7DC] blur-3xl -z-10"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.06, 1], opacity: [0.25, 0.4, 0.25] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="pointer-events-none absolute -bottom-24 -left-24 w-[360px] h-[360px] rounded-full bg-[#FFE7DC] blur-3xl -z-10"
      />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Editorial Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="lg:col-span-6 space-y-6 sm:space-y-7"
        >
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white shadow-warm-card border border-[#FFFAF5]"
          >
            <MapPin className="w-4 h-4 text-[#EB0029]" />
            <span className="text-xs sm:text-sm font-semibold text-[#010F1C] tracking-wide">
              Om Sai Plaza · Hirapur, Dhanbad
            </span>
          </motion.div>

          <h1 className="hero-headline">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="block"
            >
              Good Food.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25 }}
              className="block"
            >
              Great Moments.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.35 }}
              className="block text-[#EB0029]"
            >
              A Little More Love.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-base sm:text-lg text-[#5C6574] max-w-xl leading-relaxed"
          >
            From your favourite North Indian &amp; Indo-Chinese comfort food to freshly brewed
            coffees, thick shakes, and café bites—discover something delicious at LovBites.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.45 }}
            className="flex flex-wrap items-center gap-3.5 pt-1"
          >
            <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-[14px] bg-[#EB0029] hover:bg-[#c90023] text-white font-semibold text-base shadow-warm-elevated transition-colors"
              >
                <UtensilsCrossed className="w-5 h-5" />
                Explore Our Menu
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.98 }}>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-[14px] bg-white hover:bg-[#FFE7DC] text-[#010F1C] hover:text-[#EB0029] font-semibold text-base shadow-warm-card border border-[#FFFAF5] transition-colors"
              >
                Find Our Café
                <ArrowRight className="w-4 h-4 text-[#FC791A]" />
              </a>
            </motion.div>
          </motion.div>

          {/* Quick Trust Strip */}
          <div className="pt-4 flex flex-wrap items-center gap-6 text-sm text-[#666666]">
            <div>
              <span className="block font-display font-black text-xl text-[#010F1C]">214+</span>
              <span>Freshly Prepared Dishes</span>
            </div>
            <div className="h-8 w-px bg-[#DFD8CA]" />
            <div>
              <span className="block font-display font-black text-xl text-[#010F1C]">8 AM – 11 PM</span>
              <span>Open All Week</span>
            </div>
            <div className="h-8 w-px bg-[#DFD8CA]" />
            <div>
              <span className="block font-display font-black text-xl text-[#FC791A]">Dine-In</span>
              <span>&amp; Quick Takeaway</span>
            </div>
          </div>
        </motion.div>

        {/* Right: Image-Led Real LovBites Photography */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut', delay: 0.15 }}
          className="lg:col-span-6 relative"
        >
          <div className="group relative rounded-[36px] sm:rounded-[44px] overflow-hidden bg-white p-2.5 sm:p-3 shadow-warm-elevated border border-[#FFFAF5]">
            <div className="overflow-hidden rounded-[28px] sm:rounded-[34px]">
              <img
                src={asset('/images/hero/interior-main.png')}
                alt="Inside LovBites Café & Kitchen in Hirapur, Dhanbad"
                className="w-full h-[340px] sm:h-[440px] lg:h-[500px] object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
              />
            </div>

            {/* Interactive Rotating Floating Dish Card */}
            <motion.button
              type="button"
              onClick={() => setSpotlightIdx((prev) => (prev + 1) % HERO_SPOTLIGHTS.length)}
              whileHover={{ scale: 1.03, y: -3 }}
              whileTap={{ scale: 0.98 }}
              animate={{ y: [0, -4, 0] }}
              transition={{ y: { duration: 4, repeat: Infinity, ease: 'easeInOut' } }}
              title="Tap to preview more LovBites favourites"
              className="absolute bottom-5 left-5 sm:bottom-7 sm:left-7 bg-white/95 backdrop-blur-md rounded-[20px] p-3 pr-4 shadow-warm-elevated border border-[#FFFAF5] flex items-center gap-3.5 max-w-[285px] text-left cursor-pointer"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={spotlightIdx}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center gap-3.5"
                >
                  <img
                    src={asset(currentSpot.image)}
                    alt={currentSpot.title}
                    className="w-14 h-14 rounded-[14px] object-cover shrink-0"
                  />
                  <div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#FC791A]">
                      <Sparkles className="w-3 h-3" />
                      {currentSpot.tag}
                    </span>
                    <p className="font-display font-bold text-sm text-[#010F1C] leading-tight">
                      {currentSpot.title}
                    </p>
                    <span className="text-[11px] font-semibold text-[#EB0029]">
                      {currentSpot.price}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.button>

            {/* Top-right Café Hours Pill with live pulse */}
            <div className="hidden sm:flex absolute top-7 right-7 bg-[#010F1C]/85 backdrop-blur-md text-white rounded-full px-4 py-2 text-xs font-semibold items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FC791A] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FC791A]" />
              </span>
              Hirapur · Dhanbad
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
