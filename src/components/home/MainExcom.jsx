import React from 'react';
import { Award } from 'lucide-react';
import padmavathiPhoto from '../../assets/guests/padmavathi.png';
import kamaleshPhoto from '../../assets/guests/kamalesh.png';
import suhhasPhoto from '../../assets/guests/suhhas.png';
import jagaPhoto from '../../assets/home/jaga.png';
import karthiPhoto from '../../assets/home/karthi.png';

const excomMembers = [
  {
    name: 'Padmavathi S',
    role: 'Chairperson',
    org: 'IEEE Student Branch of Jeppiaar Engineering College',
    photo: padmavathiPhoto
  },
  {
    name: 'Kamaleshwaran M',
    role: 'Secretary',
    org: 'IEEE Student Branch of Jeppiaar Engineering College',
    photo: kamaleshPhoto
  }
];

const committeeMembers = [
  {
    name: 'Karthikeyan',
    role: 'Designing Committee',
    photo: karthiPhoto
  },
  {
    name: 'Suhaas P',
    role: 'Content Committee',
    photo: suhhasPhoto
  },
  {
    name: 'Jagadeswaran P',
    role: 'Website Committee',
    photo: jagaPhoto
  }
];

export default function MainExcom() {
  return (
    <section
      id="main-excom"
      className="py-20 bg-transparent text-[#F5F1E7] relative border-b border-[#DDAF32]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#023D2B]/60 text-[#FFD76A] text-xs font-semibold tracking-wider uppercase mb-3 border border-[#DDAF32]/30">
            <Award className="w-3.5 h-3.5 text-[#DDAF32]" />
            IEEE Student Branch Leadership
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#F5F1E7] tracking-tight leading-tight">
            Main ExCom Members
          </h2>
          <p className="text-base text-[#F5F1E7]/70 mt-4 leading-relaxed font-light">
            IEEE Student Branch of Jeppiaar Engineering College
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-[#046B45] via-[#DDAF32] to-[#00A86B] mx-auto mt-6 rounded-full"></div>
        </div>

        {/* 2-Column ExCom Grid */}
        <div className="max-w-2xl mx-auto grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-10 text-center">
          {excomMembers.map((member) => (
            <div key={member.name} className="flex flex-col items-center">
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full p-1 bg-gradient-to-br from-[#FFD76A] via-[#DDAF32] to-[#046B45] shadow-[0_0_28px_rgba(221,175,50,0.2)] mb-3 sm:mb-4">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-full h-full rounded-full object-cover object-top border-2 border-[#050706]"
                />
              </div>
              <h3 className="text-sm sm:text-lg font-serif font-bold text-[#F5F1E7] leading-snug">
                {member.name}
              </h3>
              <p className="text-[11px] sm:text-sm font-medium text-[#FFD76A] mt-1">
                {member.role}
              </p>
              <p className="text-[10px] sm:text-xs text-[#F5F1E7]/70 mt-0.5 max-w-[210px]">
                {member.org}
              </p>
            </div>
          ))}
        </div>

        {/* Committees Subsection */}
        <div className="mt-20 pt-14 border-t border-[#DDAF32]/20">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h3 className="text-2xl sm:text-4xl font-serif font-bold text-[#F5F1E7] tracking-tight">
              Committees
            </h3>
            <div className="w-12 h-1 bg-gradient-to-r from-[#046B45] via-[#DDAF32] to-[#00A86B] mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {committeeMembers.map((member) => (
              <div key={member.name} className="flex flex-col items-center">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full p-1 bg-gradient-to-br from-[#FFD76A] via-[#DDAF32] to-[#046B45] shadow-[0_0_24px_rgba(221,175,50,0.18)] mb-3 sm:mb-4">
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="w-full h-full rounded-full object-cover object-top border-2 border-[#050706]"
                    />
                  ) : (
                    <div className="w-full h-full rounded-full bg-[#0A1410] border-2 border-[#050706] flex items-center justify-center text-[#FFD76A] font-serif font-bold text-2xl sm:text-3xl">
                      {member.initials}
                    </div>
                  )}
                </div>
                <h4 className="text-base sm:text-lg font-serif font-bold text-[#F5F1E7] leading-snug">
                  {member.name}
                </h4>
                <p className="text-xs sm:text-sm font-medium text-[#FFD76A] mt-1">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
