import { Link } from 'react-router-dom';
import { Home, UtensilsCrossed } from 'lucide-react';

export function NotFound() {
  return (
    <main className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="bg-white rounded-[36px] p-10 sm:p-14 text-center shadow-warm-elevated border border-[#FFFAF5] max-w-lg w-full space-y-5">
        <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFE7DC] text-[#EB0029] text-xs font-bold uppercase tracking-wider">
          404 · Page Not Found
        </span>
        <h1 className="font-display font-black text-3xl sm:text-4xl text-[#010F1C]">
          Oops, wrong table!
        </h1>
        <p className="text-sm sm:text-base text-[#5C6574]">
          The page you’re looking for isn’t here, but our kitchen is open and ready for you.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-[14px] bg-[#010F1C] text-white text-sm font-semibold"
          >
            <Home className="w-4 h-4" />
            Go Home
          </Link>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-[14px] bg-[#EB0029] text-white text-sm font-semibold"
          >
            <UtensilsCrossed className="w-4 h-4" />
            View Menu
          </Link>
        </div>
      </div>
    </main>
  );
}
