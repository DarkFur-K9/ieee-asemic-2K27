import React from 'react';
import { GitCommit, Milestone, Clock, CheckCircle } from 'lucide-react';
import { symposiumData } from '../../data/symposium';

export default function SymposiumFlow() {
  return (
    <section id="flow" className="py-24 bg-navy-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-ieee-light text-xs font-semibold tracking-wider uppercase mb-3">
            <Milestone className="w-3.5 h-3.5" />
            Symposium Itinerary
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight">
            Symposium Flow
          </h2>
          <p className="text-base text-slate-300 mt-4 leading-relaxed">
            A structured four-stage event framework ensuring synchronized inauguration, deep technical immersion, and a united valedictory.
          </p>
          <div className="w-16 h-1 bg-ieee-light mx-auto mt-6 rounded-full"></div>
        </div>

        {/* 4-Stage Flow Line */}
        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-ieee-blue/20 via-ieee-light/40 to-ieee-blue/20 -translate-y-1/2 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {symposiumData.flow.map((stage) => (
              <div
                key={stage.step}
                className="p-6 rounded-2xl bg-navy-900/90 border border-white/10 backdrop-blur-md hover:border-ieee-light/50 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Stage Number & Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono font-bold tracking-widest text-ieee-light px-2.5 py-1 rounded bg-ieee-blue/20 border border-ieee-blue/40">
                      {stage.badge}
                    </span>
                    <span className="text-3xl font-serif font-bold text-white/20 group-hover:text-ieee-light/40 transition-colors">
                      0{stage.step}
                    </span>
                  </div>

                  {/* Stage Title */}
                  <h3 className="text-xl font-serif font-bold text-white mb-2 leading-snug group-hover:text-ieee-light transition-colors">
                    {stage.title}
                  </h3>

                  {/* Tagline */}
                  <div className="text-xs font-mono font-medium text-slate-400 mb-4">
                    {stage.tagline}
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                    {stage.description}
                  </p>
                </div>

                {/* Venue Tag */}
                <div className="pt-4 border-t border-white/10 text-xs font-medium text-slate-400 flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-ieee-light" />
                  <span>Venue: {stage.venue}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
