import React from 'react';
import { Layers, Terminal, BookOpen, UserCheck } from 'lucide-react';
import { symposiumData } from '../../data/symposium';

export default function Highlights() {
  const iconMap = {
    societies: Layers,
    events: Terminal,
    departments: BookOpen,
    participants: UserCheck
  };

  return (
    <section className="py-16 bg-navy-900 text-white relative border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Metric Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {symposiumData.highlights.map((item) => {
            const IconComponent = iconMap[item.id] || Layers;
            return (
              <div
                key={item.id}
                className="relative p-6 sm:p-8 rounded-2xl bg-navy-850/80 border border-white/10 hover:border-ieee-light/40 backdrop-blur-sm transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-ieee-blue/20 text-ieee-light flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <IconComponent className="w-5 h-5" />
                </div>
                
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight">
                    {item.value}
                  </span>
                  <span className="text-2xl sm:text-3xl font-serif font-bold text-ieee-light">
                    {item.suffix}
                  </span>
                </div>

                <h4 className="text-sm sm:text-base font-semibold text-slate-200 mb-1">
                  {item.label}
                </h4>

                <p className="text-xs text-slate-400 leading-normal">
                  {item.description}
                </p>

                {item.isPlaceholder && (
                  <span className="mt-3 inline-block text-[9px] font-mono tracking-widest text-slate-400 bg-white/5 px-2 py-0.5 rounded border border-white/5">
                    ESTIMATED
                  </span>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
