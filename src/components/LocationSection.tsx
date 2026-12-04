import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, Navigation, UtensilsCrossed } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

export function LocationSection() {
  return (
    <section id="contact" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto bg-white rounded-[36px] sm:rounded-[48px] p-6 sm:p-10 lg:p-12 shadow-warm-elevated border border-[#FFFAF5]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFE7DC] text-[#EB0029] text-xs font-bold uppercase tracking-wider">
                Visit Us Today
              </span>
              <h2 className="section-heading">Come Find Your Happy Place</h2>
              <p className="text-[16px] text-[#5C6574] leading-relaxed">
                Drop by for breakfast, coffee, or dinner in Hirapur, Dhanbad. Walk-ins welcome all
                day!
              </p>
            </div>

            <div className="space-y-4 bg-[#F4F1EA] rounded-[24px] p-5 sm:p-6">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-[12px] bg-white text-[#EB0029] flex items-center justify-center shrink-0 shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-[#010F1C]">Address</h3>
                  <p className="text-sm text-[#5C6574] mt-0.5 leading-relaxed">
                    {BUSINESS_INFO.name}, {BUSINESS_INFO.addressLine1},<br />
                    {BUSINESS_INFO.addressLine2},<br />
                    {BUSINESS_INFO.cityStatePin}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-[12px] bg-white text-[#FC791A] flex items-center justify-center shrink-0 shadow-sm">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-[#010F1C]">Phone</h3>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="text-sm font-semibold text-[#010F1C] hover:text-[#EB0029] mt-0.5 inline-block"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-[12px] bg-white text-[#FC791A] flex items-center justify-center shrink-0 shadow-sm">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-[#010F1C]">Opening Hours</h3>
                  <p className="text-sm text-[#5C6574] mt-0.5">{BUSINESS_INFO.hoursDisplay}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[14px] bg-[#EB0029] hover:bg-[#c90023] text-white text-sm font-semibold shadow-warm-card transition-colors"
              >
                <Navigation className="w-4 h-4" />
                Get Directions
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[14px] bg-[#F4F1EA] hover:bg-[#FFE7DC] text-[#010F1C] hover:text-[#EB0029] text-sm font-semibold transition-colors"
              >
                <Phone className="w-4 h-4 text-[#FC791A]" />
                Call Now
              </a>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[14px] bg-[#010F1C] hover:bg-[#FC791A] text-white text-sm font-semibold transition-colors"
              >
                <UtensilsCrossed className="w-4 h-4" />
                Digital Menu
              </Link>
            </div>
          </div>

          {/* Right: Google Maps Embed */}
          <div className="lg:col-span-7 min-h-[340px] sm:min-h-[420px] rounded-[28px] overflow-hidden bg-[#F4F1EA] border border-[#EAE4D8]">
            <iframe
              title="LovBites Café & Kitchen Dhanbad Location Map"
              src={BUSINESS_INFO.googleMapsEmbedUrl}
              className="w-full h-full min-h-[340px] sm:min-h-[420px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
