import React from 'react';
import { Briefcase, Building2, ShieldCheck, ExternalLink } from 'lucide-react';
import { sponsorsData } from '../../data/sponsors';

export default function SponsorsMarquee() {
  // Duplicate array for seamless infinite marquee loop
  const marqueeItems = [...sponsorsData, ...sponsorsData];

  return (
    <section id="sponsors" className="py-10 bg-transparent border-b border-[#DDAF32]/15 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#023D2B]/60 text-[#FFD76A] text-xs font-semibold tracking-wider uppercase mb-3 border border-[#DDAF32]/30">
          <Briefcase className="w-3.5 h-3.5 text-[#DDAF32]" />
          Industry & Technical Patronage
        </div>
        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#F5F1E7] tracking-tight">
          Sponsors & Technology Partners
        </h2>
        <p className="text-base text-[#F5F1E7]/70 mt-4 max-w-2xl mx-auto font-light leading-relaxed">
          Generously backed by global technology corporations, scientific computing consortiums, and IEEE patrons.
        </p>
        <div className="w-16 h-1 bg-gradient-to-r from-[#046B45] via-[#DDAF32] to-[#00A86B] mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Infinite Horizontal Marquee Stream */}
      <div className="relative w-full py-2 overflow-hidden">
        {/* Left & Right gradient edge fades */}
        <div className="absolute top-0 bottom-0 left-0 w-28 bg-gradient-to-r from-[#050706] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 bottom-0 right-0 w-28 bg-gradient-to-l from-[#050706] to-transparent z-10 pointer-events-none"></div>

        <div className="flex w-max animate-marquee pause-marquee items-center gap-6 sm:gap-8">
          {marqueeItems.map((sponsor, index) => (
            <div
              key={`${sponsor.id}-${index}`}
              className="flex items-center gap-4 px-7 py-4 rounded-2xl bg-[#0A110E]/90 border border-[#DDAF32]/20 shadow-sm hover:border-[#00A86B]/60 hover:shadow-[0_0_24px_rgba(4,107,69,0.25)] transition-all duration-300 shrink-0 min-w-[260px] sm:min-w-[300px]"
            >
              <div className="w-11 h-11 rounded-xl bg-[#023D2B] border border-[#DDAF32]/30 text-[#FFD76A] flex items-center justify-center font-bold text-xs shrink-0 shadow-inner">
                <Building2 className="w-5 h-5 text-[#FFD76A]" />
              </div>
              <div>
                <span className="block text-[10px] font-mono font-bold tracking-widest text-[#00A86B] uppercase">
                  {sponsor.tier}
                </span>
                <span className="block text-base font-bold text-[#F5F1E7] tracking-tight font-serif">
                  {sponsor.name}
                </span>
                <span className="block text-xs text-[#F5F1E7]/55 truncate max-w-[190px]">
                  {sponsor.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
