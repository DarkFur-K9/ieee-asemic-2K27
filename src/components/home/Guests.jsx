import React from 'react';
import { Award, UserCheck, Calendar, MapPin, Sparkles, Shield, BookmarkCheck } from 'lucide-react';
import { guestsData } from '../../data/guests';
import jeppiaarPhoto from '../../assets/guests/jeppiaar.png';
import regeenaPhoto from '../../assets/guests/regeena.png';
import margarettePhoto from '../../assets/guests/margarette.png';
import shaleeshaPhoto from '../../assets/guests/shaleesha.png';
import senthilPhoto from '../../assets/guests/senthil.png';
import nanammalPhoto from '../../assets/guests/nanammal.png';

export default function Guests() {
  return (
    <section id="guests" className="py-24 bg-transparent text-[#F5F1E7] relative border-b border-[#DDAF32]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#023D2B]/60 text-[#FFD76A] text-xs font-semibold tracking-wider uppercase mb-3 border border-[#DDAF32]/30">
            <Award className="w-3.5 h-3.5 text-[#DDAF32]" />
            Distinguished Assembly
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#F5F1E7] tracking-tight leading-tight">
            Guests of Honor
          </h2>
          <p className="text-base text-[#F5F1E7]/70 mt-4 leading-relaxed font-light">
            Convening visionary research leaders, IEEE Fellows, and corporate executives to deliver transformative plenaries.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-[#046B45] via-[#DDAF32] to-[#00A86B] mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Centered Tribute: With the Blessings Of */}
        <div className="max-w-md mx-auto mb-14 text-center">
          <span className="inline-block text-xs sm:text-sm font-serif italic font-semibold tracking-[0.14em] text-[#FFD76A] mb-4 px-5 py-1.5 rounded-full bg-[#023D2B]/60 border border-[#DDAF32]/40">
            With the Blessings Of
          </span>
          <div className="w-40 h-40 sm:w-44 sm:h-44 mx-auto rounded-full p-1 bg-gradient-to-br from-[#FFD76A] via-[#DDAF32] to-[#046B45] shadow-[0_0_32px_rgba(221,175,50,0.22)] mb-4">
            <img
              src={jeppiaarPhoto}
              alt="[Late] Hon. Col. Dr. JEPPIAAR"
              className="w-full h-full rounded-full object-cover object-top border-2 border-[#050706]"
            />
          </div>
          <h3 className="text-lg sm:text-xl font-serif font-bold text-[#F5F1E7] leading-snug">
            [Late] Hon. Col. Dr. JEPPIAAR
          </h3>
          <p className="text-xs sm:text-sm font-medium text-[#FFD76A] mt-1">
            Founder
          </p>
          <p className="text-xs text-[#F5F1E7]/70 mt-0.5">
            Jeppiaar Educational Trust
          </p>
        </div>

        {/* Next Row: Under the Guidance Of */}
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <span className="inline-block text-xs sm:text-sm font-serif italic font-semibold tracking-[0.14em] text-[#FFD76A] mb-8 px-5 py-1.5 rounded-full bg-[#023D2B]/60 border border-[#DDAF32]/40">
            Under the Guidance Of
          </span>
          <div className="grid grid-cols-2 gap-4 sm:gap-10">
            <div className="flex flex-col items-center">
              <div className="w-28 h-28 sm:w-40 sm:h-40 rounded-full p-1 bg-gradient-to-br from-[#FFD76A] via-[#DDAF32] to-[#046B45] shadow-[0_0_28px_rgba(221,175,50,0.2)] mb-3 sm:mb-4">
                <img
                  src={regeenaPhoto}
                  alt="Dr. REGEENA J MURALI"
                  className="w-full h-full rounded-full object-cover object-top border-2 border-[#050706]"
                />
              </div>
              <h3 className="text-sm sm:text-lg font-serif font-bold text-[#F5F1E7] leading-snug">
                Dr. REGEENA J MURALI
              </h3>
              <p className="text-[11px] sm:text-sm font-medium text-[#FFD76A] mt-1">
                Founder &amp; Chancellor, Jeppiaar University
              </p>
              <p className="text-[10px] sm:text-xs text-[#F5F1E7]/70 mt-0.5">
                Chairman, Jeppiaar Engineering College
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-28 h-28 sm:w-40 sm:h-40 rounded-full p-1 bg-gradient-to-br from-[#FFD76A] via-[#DDAF32] to-[#046B45] shadow-[0_0_28px_rgba(221,175,50,0.2)] mb-3 sm:mb-4">
                <img
                  src={margarettePhoto}
                  alt="Dr. MARGARETTE R"
                  className="w-full h-full rounded-full object-cover object-top border-2 border-[#050706]"
                />
              </div>
              <h3 className="text-sm sm:text-lg font-serif font-bold text-[#F5F1E7] leading-snug">
                Dr. MARGARETTE R
              </h3>
              <p className="text-[11px] sm:text-sm font-medium text-[#FFD76A] mt-1">
                Director
              </p>
              <p className="text-[10px] sm:text-xs text-[#F5F1E7]/70 mt-0.5">
                Jeppiaar Engineering College
              </p>
            </div>
          </div>
        </div>

        {/* Next Row: In the Presence Of */}
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-block text-xs sm:text-sm font-serif italic font-semibold tracking-[0.14em] text-[#FFD76A] mb-8 px-5 py-1.5 rounded-full bg-[#023D2B]/60 border border-[#DDAF32]/40">
            In the Presence Of
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-8 sm:gap-10">
            <div className="flex flex-col items-center">
              <div className="w-28 h-28 sm:w-40 sm:h-40 rounded-full p-1 bg-gradient-to-br from-[#FFD76A] via-[#DDAF32] to-[#046B45] shadow-[0_0_28px_rgba(221,175,50,0.2)] mb-3 sm:mb-4">
                <img
                  src={shaleeshaPhoto}
                  alt="Dr. SHALEESHA A. STANLEY"
                  className="w-full h-full rounded-full object-cover object-top border-2 border-[#050706]"
                />
              </div>
              <h3 className="text-sm sm:text-lg font-serif font-bold text-[#F5F1E7] leading-snug">
                Dr. SHALEESHA A. STANLEY
              </h3>
              <p className="text-[11px] sm:text-sm font-medium text-[#FFD76A] mt-1">
                Dean - Academics
              </p>
              <p className="text-[10px] sm:text-xs text-[#F5F1E7]/70 mt-0.5">
                Jeppiaar Engineering College
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-28 h-28 sm:w-40 sm:h-40 rounded-full p-1 bg-gradient-to-br from-[#FFD76A] via-[#DDAF32] to-[#046B45] shadow-[0_0_28px_rgba(221,175,50,0.2)] mb-3 sm:mb-4">
                <img
                  src={senthilPhoto}
                  alt="Dr. K. SENTHIL KUMAR"
                  className="w-full h-full rounded-full object-cover object-top border-2 border-[#050706]"
                />
              </div>
              <h3 className="text-sm sm:text-lg font-serif font-bold text-[#F5F1E7] leading-snug">
                Dr. K. SENTHIL KUMAR
              </h3>
              <p className="text-[11px] sm:text-sm font-medium text-[#FFD76A] mt-1">
                Principal
              </p>
              <p className="text-[10px] sm:text-xs text-[#F5F1E7]/70 mt-0.5">
                Jeppiaar Engineering College
              </p>
            </div>

            <div className="col-span-2 sm:col-span-1 flex flex-col items-center justify-self-center">
              <div className="w-28 h-28 sm:w-40 sm:h-40 rounded-full p-1 bg-gradient-to-br from-[#FFD76A] via-[#DDAF32] to-[#046B45] shadow-[0_0_28px_rgba(221,175,50,0.2)] mb-3 sm:mb-4">
                <img
                  src={nanammalPhoto}
                  alt="Dr. V. Nanammal"
                  className="w-full h-full rounded-full object-cover object-top border-2 border-[#050706]"
                />
              </div>
              <h3 className="text-sm sm:text-lg font-serif font-bold text-[#F5F1E7] leading-snug">
                Dr. V. Nanammal
              </h3>
              <p className="text-[11px] sm:text-sm font-medium text-[#FFD76A] mt-1">
                Associate Professor - ECE • IEEE SB Counsellor
              </p>
              <p className="text-[10px] sm:text-xs text-[#F5F1E7]/70 mt-0.5">
                Jeppiaar Engineering College
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
