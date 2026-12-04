import { motion } from 'framer-motion';
import { Coffee, Users, Utensils, Heart } from 'lucide-react';
import { asset } from '../lib/asset';

const HIGHLIGHTS = [
  {
    icon: Utensils,
    title: 'Comfortable Dining',
    description:
      'Spacious, well-lit indoor seating with warm arched windows and cozy corners for relaxed meals.',
  },
  {
    icon: Coffee,
    title: 'Café & Bakery Counter',
    description:
      'Freshly brewed cappuccinos, signature cold coffee, thick shakes, and pastries ready all day.',
  },
  {
    icon: Users,
    title: 'Family & Friends',
    description:
      'From group platters and tandoori starters to hearty biryanis and continental pizzas for everyone.',
  },
  {
    icon: Heart,
    title: 'Casual Café Moments',
    description:
      'Leave a note on our guest memory wall and make LovBites your favourite hangout spot in Hirapur.',
  },
];

export function ExperienceSection() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-6 space-y-6"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFE7DC] text-[#EB0029] text-xs font-bold uppercase tracking-wider">
            The LovBites Experience
          </span>
          <h2 className="section-heading">More Than Just a Meal</h2>
          <p className="text-[16px] text-[#5C6574] leading-relaxed">
            Whether you’re grabbing a quick morning breakfast, catching up over coffee, or
            celebrating with friends and family, our space is designed to feel warm, vibrant, and
            unhurried.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-[22px] p-5 shadow-warm-card border border-[#FFFAF5] space-y-2.5"
                >
                  <div className="w-11 h-11 rounded-[14px] bg-[#FFE7DC] text-[#EB0029] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#010F1C]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Right: Real Ambience Collage */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="lg:col-span-6 grid grid-cols-2 gap-4"
        >
          <div className="space-y-4">
            <div className="rounded-[28px] overflow-hidden bg-white p-2 shadow-warm-card">
              <img
                src={asset('/images/interior/interior-seating.jpg')}
                alt="Comfortable seating at LovBites Café Dhanbad"
                loading="lazy"
                className="w-full h-56 sm:h-64 object-cover rounded-[20px]"
              />
            </div>
            <div className="rounded-[28px] overflow-hidden bg-white p-2 shadow-warm-card">
              <img
                src={asset('/images/beverages/duo-cappuccino.jpg')}
                alt="Freshly poured cappuccinos at LovBites"
                loading="lazy"
                className="w-full h-44 sm:h-48 object-cover rounded-[20px]"
              />
            </div>
          </div>

          <div className="space-y-4 pt-8">
            <div className="rounded-[28px] overflow-hidden bg-white p-2 shadow-warm-card">
              <img
                src={asset('/images/interior/interior-notes-wall.jpg')}
                alt="LovBites customer sticky notes wall"
                loading="lazy"
                className="w-full h-44 sm:h-52 object-cover rounded-[20px]"
              />
            </div>
            <div className="rounded-[28px] overflow-hidden bg-white p-2 shadow-warm-card">
              <img
                src={asset('/images/interior/interior-counter.jpg')}
                alt="LovBites café & bakery display counter"
                loading="lazy"
                className="w-full h-56 sm:h-60 object-cover rounded-[20px]"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
