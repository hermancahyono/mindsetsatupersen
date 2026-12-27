import React from 'react';
import { YOUTUBE_CHANNEL_URL, TELEGRAM_CONFIG } from '../data/siteConfig';
import { Youtube, Send, ArrowUp, ExternalLink } from 'lucide-react';

const SECTION_LINKS = [
  { href: '#tentang', label: 'Tentang Kami' },
  { href: '#starter-kit', label: 'Starter Kit Gratis' },
  { href: '#topik', label: 'Video Edukasi' },
  { href: '#kalkulator', label: 'Kalkulator 1%' },
  { href: '#produk', label: 'Produk Digital' },
  { href: '#testimoni', label: 'Testimoni' },
  { href: '#faq', label: 'FAQ' }
];

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">

          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-[#FF2B2B] text-white px-2.5 py-1.5 rounded-lg font-display font-black text-sm tracking-tight leading-tight text-center">
                <span>MINDSET</span><br />
                <span>SATU PERSEN.</span>
              </div>
              <span className="font-display font-extrabold text-white text-xl tracking-tight">
                MINDSET SATU PERSEN
              </span>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Edukasi keuangan dan ekonomi yang sederhana dan mudah dipahami. Mulai dari langkah kecil 1% setiap hari untuk merapikan arus kas dan membangun kebiasaan finansial sehat.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-[#FF2B2B] hover:border-red-900 transition-all"
                title="YouTube @mindsetsatupersen05"
                aria-label="YouTube @mindsetsatupersen05"
              >
                <Youtube className="w-5 h-5 fill-current" />
              </a>

              <a
                href={TELEGRAM_CONFIG.channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-sky-400 hover:border-sky-900 transition-all"
                title="Channel Telegram Mindset Satu Persen"
                aria-label="Channel Telegram Mindset Satu Persen"
              >
                <Send className="w-5 h-5" />
              </a>

              <a
                href={TELEGRAM_CONFIG.deepLinks.community}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:border-emerald-900 transition-all"
                title="Gabung Komunitas via Bot Telegram"
                aria-label="Gabung Komunitas via Bot Telegram"
              >
                <Send className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Section Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider">
              Navigasi
            </h4>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-2 text-sm text-slate-400">
              {SECTION_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-[#FF2B2B] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Channels */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider">
              Channel Resmi
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Tonton video edukasi gratis di YouTube, atau ikut diskusi dan dapatkan template lewat Telegram.
            </p>

            <div className="flex flex-col gap-2.5">
              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-2 px-4 py-2.5 bg-[#FF2B2B] hover:bg-[#D91D1D] text-white text-xs font-bold rounded-xl shadow-md transition-all"
              >
                <span className="inline-flex items-center gap-2">
                  <Youtube className="w-4 h-4 fill-white" />
                  @mindsetsatupersen05
                </span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={TELEGRAM_CONFIG.channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 transition-all"
              >
                <span className="inline-flex items-center gap-2">
                  <Send className="w-4 h-4 text-sky-400" />
                  Channel Telegram
                </span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={TELEGRAM_CONFIG.deepLinks.community}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md transition-all"
              >
                <span className="inline-flex items-center gap-2">
                  <Send className="w-4 h-4" />
                  Gabung Komunitas di Telegram
                </span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © 2026 Mindset Satu Persen. Hak Cipta Dilindungi Undang-Undang.
          </p>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <span>Kembali ke Atas</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
