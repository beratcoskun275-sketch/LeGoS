import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/legosData';
import { BrandLogo } from './Icons';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F8FAFC]/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#ust"
          className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#1E3A8A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg px-1 py-1"
        >
          <BrandLogo className="w-8 h-8 shrink-0" />
          <span>Legos İndirme</span>
        </a>

        <nav
          aria-label="Ana gezinme"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-700"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 hover:text-[#2563EB] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#2563EB] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#indir"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1E3A8A] rounded-lg transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
          >
            Hemen İndir
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobil-menu"
            aria-label={mobileOpen ? 'Gezinme menüsünü kapat' : 'Gezinme menüsünü aç'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#1E3A8A] hover:bg-[#EFF6FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobil-menu"
            aria-label="Mobil gezinme"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-slate-200/80 bg-[#F8FAFC] px-4 py-4 space-y-1"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMobile}
                className="block px-3 py-3 text-base font-medium text-slate-800 hover:text-[#2563EB] hover:bg-[#EFF6FF] rounded-lg transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#indir"
              onClick={closeMobile}
              className="block w-full text-center mt-2 px-4 py-3 text-base font-semibold text-white bg-[#2563EB] hover:bg-[#1E3A8A] rounded-lg transition-colors"
            >
              Hemen İndir
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
