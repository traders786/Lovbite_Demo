import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, QrCode, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { asset } from '../lib/asset';

export function Footer() {
  return (
    <footer className="no-print bg-white border-t border-[#EAE4D8] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <img
              src={asset('/images/logo/lovbites-logo.svg')}
              alt="LovBites Café & Kitchen"
              className="h-11 w-auto"
            />
            <p className="text-[15px] leading-relaxed text-[#5C6574]">
              {BUSINESS_INFO.tagline} A warm, welcoming café &amp; kitchen in the heart of Hirapur, Dhanbad.
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFE7DC] text-[#EB0029] text-xs font-semibold">
              Open Daily · {BUSINESS_INFO.hoursDisplay}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-lg text-[#010F1C] mb-4">Explore</h3>
            <ul className="space-y-2.5 text-[15px]">
              <li>
                <Link to="/" className="text-[#5C6574] hover:text-[#EB0029] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/menu" className="text-[#5C6574] hover:text-[#EB0029] transition-colors">
                  Digital Food Menu
                </Link>
              </li>
              <li>
                <a href="/#story" className="text-[#5C6574] hover:text-[#EB0029] transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="/#gallery" className="text-[#5C6574] hover:text-[#EB0029] transition-colors">
                  Café Gallery
                </a>
              </li>
              <li>
                <Link
                  to="/admin/qr-code"
                  className="inline-flex items-center gap-1.5 text-[#5C6574] hover:text-[#EB0029] transition-colors"
                >
                  <QrCode className="w-4 h-4" />
                  QR Menu Print Kit
                </Link>
              </li>
            </ul>
          </div>

          {/* Visit Us */}
          <div>
            <h3 className="font-display font-bold text-lg text-[#010F1C] mb-4">Visit LovBites</h3>
            <ul className="space-y-3 text-[15px] text-[#5C6574]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#EB0029] shrink-0 mt-1" />
                <span>
                  {BUSINESS_INFO.addressLine1},<br />
                  {BUSINESS_INFO.addressLine2},<br />
                  {BUSINESS_INFO.cityStatePin}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FC791A] shrink-0" />
                <a href={BUSINESS_INFO.phoneHref} className="hover:text-[#EB0029] font-medium">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#FC791A] shrink-0" />
                <span>{BUSINESS_INFO.hoursDisplay}</span>
              </li>
            </ul>
          </div>

          {/* Online & QR */}
          <div className="space-y-4">
            <h3 className="font-display font-bold text-lg text-[#010F1C] mb-4">Order &amp; Listings</h3>
            <div className="flex flex-col gap-2.5">
              <a
                href={BUSINESS_INFO.swiggyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between px-4 py-2.5 rounded-[12px] bg-[#F4F1EA] hover:bg-[#FFE7DC] text-[#010F1C] text-sm font-medium transition-colors"
              >
                Order on Swiggy
                <ExternalLink className="w-4 h-4 text-[#FC791A]" />
              </a>
              <a
                href={BUSINESS_INFO.districtUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between px-4 py-2.5 rounded-[12px] bg-[#F4F1EA] hover:bg-[#FFE7DC] text-[#010F1C] text-sm font-medium transition-colors"
              >
                View on District
                <ExternalLink className="w-4 h-4 text-[#FC791A]" />
              </a>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between px-4 py-2.5 rounded-[12px] bg-[#F4F1EA] hover:bg-[#FFE7DC] text-[#010F1C] text-sm font-medium transition-colors"
              >
                Google Maps Directions
                <ExternalLink className="w-4 h-4 text-[#EB0029]" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#F4F1EA] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#666666]">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.fullName}. All rights reserved.</p>
          <p>Hirapur, Dhanbad · Jharkhand 826007</p>
        </div>
      </div>
    </footer>
  );
}
