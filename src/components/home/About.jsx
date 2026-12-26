import React from 'react';
import { Target, Compass, Lightbulb, Users, CheckCircle2 } from 'lucide-react';
import { symposiumData } from '../../data/symposium';

export default function About() {
  const pillars = [
    {
      icon: Target,
      title: "Vision & Academic Rigor",
      description: symposiumData.about.vision
    },
    {
      icon: Compass,
      title: "Symposium Purpose",
      description: symposiumData.about.purpose
    },
    {
      icon: Lightbulb,
      title: "Technical Learning Focus",
      description: symposiumData.about.technicalLearningFocus
    }
  ];

  return (
    <section id="about" className="py-24 bg-white text-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ieee-pale text-ieee-blue text-xs font-semibold tracking-wider uppercase mb-3">
            <Users className="w-3.5 h-3.5" />
            About The Symposium
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-navy-900 tracking-tight leading-tight">
            A Confluence of Engineering Rigor & Breakthrough Innovation
          </h2>
          <div className="w-16 h-1 bg-ieee-blue mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Lead Narrative */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <p className="text-lg sm:text-xl text-slate-600 font-normal leading-relaxed">
            {symposiumData.about.introduction}
          </p>
        </div>

        {/* 3 Strategic Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="group p-8 rounded-2xl bg-surface-light border border-surface-border hover:border-ieee-blue/40 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-ieee-pale text-ieee-blue flex items-center justify-center mb-6 group-hover:bg-ieee-blue group-hover:text-white transition-colors duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-navy-900 mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-200/60 flex items-center gap-2 text-xs font-semibold text-ieee-blue">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Strictly Non-Trivial Technical Curriculum</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
