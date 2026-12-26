import React from 'react';
import { Network, ArrowUpRight, Cpu, Radio, Zap, Sun, HeartHandshake, AudioWaveform, Sparkles } from 'lucide-react';
import { societiesData } from '../../data/societies';

export default function CollaborativeNetwork() {
  const iconMap = {
    CS: Cpu,
    ComSoc: Radio,
    PES: Zap,
    Photonics: Sun,
    SIGHT: HeartHandshake,
    SPS: AudioWaveform,
    WIE: Sparkles,
  };

  return (
    <section id="societies" className="py-24 bg-surface-light relative border-b border-surface-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ieee-pale text-ieee-blue text-xs font-semibold tracking-wider uppercase mb-3">
            <Network className="w-3.5 h-3.5" />
            Interdisciplinary Synergy
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-navy-900 tracking-tight">
            OUR COLLABORATIVE NETWORK
          </h2>
          <p className="text-base text-slate-600 mt-4 leading-relaxed">
            Bridging specialized IEEE Student Chapters with academic engineering departments to co-host rigorous technical competitions.
          </p>
          <div className="w-16 h-1 bg-ieee-blue mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Societies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {societiesData.map((society) => {
            const Icon = iconMap[society.code] || Cpu;
            return (
              <div
                key={society.id}
                className="group p-8 rounded-2xl bg-white border border-surface-border hover:border-ieee-blue/40 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar with Society Badge & Code */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-navy-900 text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                      <Icon className="w-6 h-6 text-ieee-light" />
                    </div>
                    <span className="text-xs font-mono font-bold tracking-wider px-2.5 py-1 rounded-md bg-slate-100 text-navy-900 border border-slate-200">
                      {society.code}
                    </span>
                  </div>

                  {/* Society Name */}
                  <h3 className="text-xl font-serif font-bold text-navy-900 mb-2 leading-tight group-hover:text-ieee-blue transition-colors">
                    {society.name}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {society.description}
                  </p>
                </div>

                {/* Collaborating Departments Section */}
                <div className="pt-6 border-t border-slate-100">
                  <span className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2 font-mono">
                    Collaborating Departments
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {society.collaboratingDepartments.map((dept, i) => (
                      <span
                        key={i}
                        className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-50 text-slate-700 border border-slate-200"
                      >
                        {dept}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
