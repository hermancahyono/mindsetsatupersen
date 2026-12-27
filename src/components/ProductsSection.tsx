import React from 'react';
import { Gift, BookOpen, MapPinned, CheckCircle, Send, ArrowRight, Sparkles, Bot, Wrench } from 'lucide-react';
import { PRODUCTS, TOOLS_RECOMMENDATION } from '../data/siteConfig';
import { Product } from '../types';

const iconMap = {
  gift: Gift,
  book: BookOpen,
  map: MapPinned
};

export const ProductsSection: React.FC = () => {
  return (
    <section id="produk" className="py-16 md:py-24 bg-gradient-to-b from-slate-900 via-slate-900 to-black text-white relative overflow-hidden">

      {/* Background glow effects */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-red-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/80 border border-red-800/80 text-[#FF6B6B] font-bold text-xs uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Produk Digital & Komunitas
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white tracking-tight">
            Pilih Langkah 1% Kamu
          </h2>

          <p className="text-slate-300 text-base sm:text-lg">
            Dari template gratis sampai tantangan 30 hari — semua dikirim dan dikelola otomatis lewat Bot Telegram.
            Mulai dari yang gratis dulu, lalu naik ke langkah berikutnya saat sudah siap.
          </p>
        </div>

        {/* Product Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {PRODUCTS.map((product: Product) => {
            const Icon = iconMap[product.icon];
            return (
              <div
                key={product.id}
                className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between border transition-all relative ${
                  product.highlight
                    ? 'bg-gradient-to-b from-red-950/70 to-slate-900 border-[#FF2B2B] shadow-2xl ring-2 ring-[#FF2B2B]/40 md:-translate-y-2'
                    : 'bg-slate-800/70 border-slate-700 hover:border-red-500/50 shadow-xl hover:-translate-y-1'
                }`}
              >
                {product.highlight && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#FF2B2B] text-white px-4 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider shadow-lg whitespace-nowrap">
                    {product.badge}
                  </div>
                )}

                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#FF2B2B]/15 border border-[#FF2B2B]/40 text-[#FF6B6B] flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    {!product.highlight && (
                      <span className="bg-slate-900 text-slate-300 border border-slate-700 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider">
                        {product.badge}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-xl font-display font-extrabold text-white leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <div className="flex items-baseline gap-1.5 pt-1">
                    <span className="text-3xl sm:text-4xl font-display font-extrabold text-white">
                      {product.price}
                    </span>
                    {product.priceNote && (
                      <span className="text-xs text-slate-400 font-semibold">{product.priceNote}</span>
                    )}
                  </div>

                  <ul className="space-y-2.5 pt-4 border-t border-slate-700/70 text-xs sm:text-sm text-slate-300">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-[#FF6B6B] shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  <a
                    href={product.ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-3.5 px-5 rounded-xl font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2 ${
                      product.highlight
                        ? 'bg-[#FF2B2B] hover:bg-[#D91D1D] text-white'
                        : product.icon === 'gift'
                          ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                          : 'bg-white hover:bg-slate-100 text-slate-900'
                    }`}
                  >
                    <Send className="w-4 h-4" />
                    {product.ctaText}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Slim Strip: Rekomendasi Alat & Sarana Rumahan */}
        <div className="mt-10 bg-slate-800/70 border border-slate-700 rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6">
          <div className="flex items-start gap-3 lg:max-w-xs shrink-0">
            <div className="w-10 h-10 rounded-xl bg-[#FF2B2B]/15 border border-[#FF2B2B]/40 text-[#FF6B6B] flex items-center justify-center shrink-0">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-extrabold text-white text-base leading-snug">
                {TOOLS_RECOMMENDATION.title}
              </h3>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                {TOOLS_RECOMMENDATION.description}
              </p>
            </div>
          </div>

          <div className="flex-1 flex flex-wrap gap-2">
            {TOOLS_RECOMMENDATION.items.map((item) => (
              <span
                key={item}
                className="px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-700 text-[11px] sm:text-xs font-semibold text-slate-300"
              >
                {item}
              </span>
            ))}
          </div>

          <a
            href={TOOLS_RECOMMENDATION.ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-white hover:bg-slate-100 text-slate-900 text-xs font-bold rounded-xl shadow-md transition-all shrink-0"
          >
            <Send className="w-3.5 h-3.5 text-[#FF2B2B]" />
            {TOOLS_RECOMMENDATION.ctaText}
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Footnote */}
        <div className="mt-8 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
          <Bot className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Pengiriman file & akses grup berjalan otomatis 24/7 melalui Bot Telegram.</span>
        </div>

      </div>
    </section>
  );
};
