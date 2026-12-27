import React from 'react';
import { Gift, FileSpreadsheet, ClipboardCheck, Send, ArrowRight, MousePointerClick, Bot, Users } from 'lucide-react';
import { LEAD_MAGNET } from '../data/siteConfig';

const itemIcons = [FileSpreadsheet, ClipboardCheck];
const stepIcons = [MousePointerClick, Bot, Users];

export const LeadMagnetStrip: React.FC = () => {
  return (
    <section id="starter-kit" className="py-14 md:py-20 bg-slate-50 border-t border-slate-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-red-950/70 text-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-slate-800 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#FF2B2B]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">

            {/* Left: Offer */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF2B2B]/15 border border-[#FF2B2B]/40 text-[#FF8A8A] font-bold text-xs uppercase tracking-wider">
                <Gift className="w-4 h-4" />
                {LEAD_MAGNET.badge}
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold text-white tracking-tight leading-tight">
                {LEAD_MAGNET.title}
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                {LEAD_MAGNET.description}
              </p>

              <ul className="grid sm:grid-cols-2 gap-3">
                {LEAD_MAGNET.items.map((item, idx) => {
                  const Icon = itemIcons[idx % itemIcons.length];
                  return (
                    <li key={item.title} className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[#FF2B2B] text-white flex items-center justify-center shrink-0 shadow-md">
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <div>
                        <div className="font-bold text-sm text-white">{item.title}</div>
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed">{item.description}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-3">
                <a
                  href={LEAD_MAGNET.ctaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#FF2B2B] hover:bg-[#D91D1D] text-white font-bold text-sm rounded-xl shadow-lg transition-all transform hover:-translate-y-0.5"
                >
                  <Send className="w-4 h-4" />
                  {LEAD_MAGNET.ctaText}
                  <ArrowRight className="w-4 h-4" />
                </a>
                <span className="text-[11px] text-slate-400 leading-relaxed">{LEAD_MAGNET.footnote}</span>
              </div>
            </div>

            {/* Right: 3-Step Flow */}
            <div className="lg:col-span-5">
              <div className="bg-slate-950/70 backdrop-blur-sm border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="text-xs font-extrabold uppercase tracking-widest text-[#FF6B6B] flex items-center gap-2">
                  <Send className="w-3.5 h-3.5" />
                  Semudah 3 Langkah
                </div>

                <ol className="space-y-3">
                  {LEAD_MAGNET.steps.map((step, idx) => {
                    const Icon = stepIcons[idx % stepIcons.length];
                    return (
                      <li key={step.title} className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#FF2B2B] text-white font-display font-extrabold text-sm flex items-center justify-center shrink-0 shadow-md">
                          {idx + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 font-bold text-sm text-white">
                            <Icon className="w-3.5 h-3.5 text-[#FF8A8A]" />
                            {step.title}
                          </div>
                          <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{step.description}</p>
                        </div>
                      </li>
                    );
                  })}
                </ol>

                <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center gap-2">
                  <Bot className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  Bot membalas otomatis dalam hitungan detik — tanpa perlu daftar akun.
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
