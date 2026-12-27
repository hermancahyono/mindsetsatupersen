import React, { useState } from 'react';
import { Menu, X, Sparkles, Send } from 'lucide-react';
import { TELEGRAM_CONFIG } from '../data/siteConfig';

const NAV_LINKS = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#starter-kit', label: 'Starter Kit' },
  { href: '#topik', label: 'Edukasi' },
  { href: '#kalkulator', label: 'Kalkulator', highlight: true },
  { href: '#produk', label: 'Produk' }
];

export const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo Brand */}
          <a href="#" className="flex items-center gap-3 group focus:outline-hidden" aria-label="Mindset Satu Persen - Beranda">
            <div className="bg-[#FF2B2B] text-white px-3 py-2 rounded-lg font-display font-extrabold tracking-tight text-lg sm:text-xl shadow-md group-hover:scale-105 transition-transform duration-200 flex flex-col leading-none text-center">
              <span>MINDSET</span>
              <span>SATU</span>
              <span>PERSEN.</span>
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-display font-extrabold text-slate-900 tracking-tight text-lg group-hover:text-[#FF2B2B] transition-colors">
                MINDSET SATU PERSEN
              </span>
              <span className="text-xs font-semibold text-slate-500 tracking-wider uppercase">
                Edukasi Finansial & Ekonomi
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Navigasi utama">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-slate-700 hover:text-[#FF2B2B] transition-colors flex items-center gap-1.5"
              >
                {link.highlight && <Sparkles className="w-4 h-4 text-[#FF2B2B]" />}
                {link.label}
              </a>
            ))}
          </nav>

          {/* Single Primary CTA */}
          <div className="hidden md:flex items-center">
            <a
              href={TELEGRAM_CONFIG.deepLinks.community}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-[#FF2B2B] hover:bg-[#D91D1D] rounded-xl shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              <Send className="w-4 h-4" />
              Gabung Telegram
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 text-slate-700 hover:bg-slate-100 rounded-lg focus:outline-hidden"
              aria-label="Toggle navigasi"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-1.5 px-3 py-2.5 text-base font-semibold text-slate-800 hover:bg-slate-50 rounded-lg"
            >
              {link.highlight && <Sparkles className="w-4 h-4 text-[#FF2B2B]" />}
              {link.label}
            </a>
          ))}

          <div className="pt-3 border-t border-slate-100">
            <a
              href={TELEGRAM_CONFIG.deepLinks.community}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-white bg-[#FF2B2B] hover:bg-[#D91D1D] rounded-xl shadow-md transition-colors"
            >
              <Send className="w-4 h-4" />
              Gabung Telegram
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
