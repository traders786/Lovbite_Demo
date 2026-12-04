import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, UtensilsCrossed, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { asset } from '../lib/asset';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Our Story', to: '/#story' },
  { label: 'Menu', to: '/menu' },
  { label: 'Gallery', to: '/#gallery' },
  { label: 'Contact', to: '/#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleNavClick = (to: string) => {
    if (to.startsWith('/#')) {
      const id = to.slice(2);
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setMobileOpen(false);
  };

  const isActive = (to: string) => {
    if (to === '/') return location.pathname === '/' && !location.hash;
    if (to === '/menu') return location.pathname === '/menu';
    return location.pathname === '/' && location.hash === to.slice(1);
  };

  return (
    <header className="no-print sticky top-0 z-50 px-4 sm:px-6 pt-3 sm:pt-4 transition-all duration-300">
      <nav
        aria-label="Primary navigation"
        className={`max-w-7xl mx-auto rounded-[20px] sm:rounded-[24px] px-4 sm:px-6 py-3 flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-warm-elevated border border-[#FFFAF5]'
            : 'bg-[#F4F1EA]/90 backdrop-blur-sm border border-transparent'
        }`}
      >
        {/* Left: Brand Logo */}
        <Link to="/" className="flex items-center shrink-0 focus:outline-none">
          <img
            src={asset('/images/logo/lovbites-logo.svg')}
            alt="LovBites Café & Kitchen, Dhanbad"
            className="h-10 sm:h-11 w-auto"
          />
        </Link>

        {/* Center: Desktop Links */}
        <ul className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <li key={item.label}>
              {item.to.startsWith('/#') ? (
                <button
                  type="button"
                  onClick={() => handleNavClick(item.to)}
                  className={`text-[15px] font-medium transition-colors cursor-pointer ${
                    isActive(item.to)
                      ? 'text-[#EB0029] font-semibold'
                      : 'text-[#010F1C] hover:text-[#EB0029]'
                  }`}
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  to={item.to}
                  className={`text-[15px] font-medium transition-colors ${
                    isActive(item.to)
                      ? 'text-[#EB0029] font-semibold'
                      : 'text-[#010F1C] hover:text-[#EB0029]'
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Right: Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={BUSINESS_INFO.swiggyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[12px] text-sm font-semibold text-[#010F1C] bg-white border border-[#E6E0D4] hover:border-[#FC791A] hover:text-[#FC791A] transition-colors"
          >
            Order Online
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[12px] text-sm font-semibold text-white bg-[#EB0029] hover:bg-[#c90023] shadow-warm-card transition-all"
          >
            <UtensilsCrossed className="w-4 h-4" />
            View Menu
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] text-xs font-semibold text-white bg-[#EB0029]"
          >
            Menu
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="w-11 h-11 rounded-[12px] bg-white flex items-center justify-center text-[#010F1C] shadow-warm-card"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden mt-2 max-w-7xl mx-auto rounded-[24px] bg-white p-5 shadow-warm-elevated border border-[#FFFAF5]">
          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                {item.to.startsWith('/#') ? (
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.to)}
                    className="w-full text-left px-4 py-3 rounded-[12px] text-base font-medium text-[#010F1C] hover:bg-[#FFE7DC] hover:text-[#EB0029] transition-colors"
                  >
                    {item.label}
                  </button>
                ) : (
                  <Link
                    to={item.to}
                    className="block px-4 py-3 rounded-[12px] text-base font-medium text-[#010F1C] hover:bg-[#FFE7DC] hover:text-[#EB0029] transition-colors"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-4 border-t border-[#F4F1EA] flex flex-col gap-2.5">
            <Link
              to="/menu"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[12px] text-sm font-semibold text-white bg-[#EB0029]"
            >
              <UtensilsCrossed className="w-4 h-4" />
              Explore Digital Menu
            </Link>
            <a
              href={BUSINESS_INFO.swiggyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[12px] text-sm font-semibold text-[#010F1C] bg-[#F4F1EA]"
            >
              Order on Swiggy
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
