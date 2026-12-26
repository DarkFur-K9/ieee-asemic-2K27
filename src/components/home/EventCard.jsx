import React from 'react';
import { Calendar, MapPin, Users, ArrowRight, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function EventCard({ event, onQuickView }) {
  return (
    <div className="group rounded-2xl bg-[#0A110E]/95 border border-[#DDAF32]/25 hover:border-[#00A86B]/70 shadow-lg hover:shadow-[0_0_28px_rgba(4,107,69,0.28)] transition-all duration-300 flex flex-col justify-between overflow-hidden">
      
      {/* Top Content: Horizontal on Mobile (< sm), Vertical on Tablet/Desktop (sm+) */}
      <div className="p-4 sm:p-7 sm:pb-0 flex flex-row sm:flex-col gap-3.5 sm:gap-0 items-start sm:items-stretch">
        
        {/* LEFT (Mobile) / TOP BANNER (Desktop): Event Logo */}
        <div className="w-[28%] sm:w-full aspect-square sm:aspect-[3/1] rounded-xl sm:rounded-[12px] bg-white border border-[#DDAF32]/30 overflow-hidden sm:mb-4 shrink-0 flex items-center justify-center p-1.5 sm:p-0">
          {event.logo ? (
            <img
              src={event.logo}
              alt={`${event.name} logo`}
              className="block w-full h-full object-contain sm:object-cover object-center"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Terminal className="w-7 h-7 sm:w-8 sm:h-8 text-[#046B45]" />
            </div>
          )}
        </div>

        {/* RIGHT (Mobile) / BODY (Desktop): Event Information */}
        <div className="flex-1 min-w-0">
          {/* Event Tags & Category Information */}
          <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 mb-1.5 sm:mb-3">
            <span className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wider px-2 py-0.5 rounded bg-[#023D2B] text-[#FFD76A] border border-[#DDAF32]/25 uppercase">
              {event.type}
            </span>
            <span className="text-[11px] sm:text-xs font-semibold text-[#00A86B] bg-[#046B45]/20 px-2 py-0.5 rounded border border-[#00A86B]/30">
              {event.fee}
            </span>
          </div>

          {/* Event Title */}
          <h3 className="text-base sm:text-xl font-serif font-bold text-[#F5F1E7] mb-1 sm:mb-2 leading-snug group-hover:text-[#FFD76A] transition-colors line-clamp-2">
            {event.name}
          </h3>

          {/* Lead Society & Department Labels */}
          <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 mb-1.5 sm:mb-2.5">
            <span className="text-[10px] sm:text-[11px] font-medium text-[#F5F1E7]/75 bg-white/5 border border-white/10 px-1.5 sm:px-2 py-0.5 rounded truncate max-w-full">
              {event.leadSocietyName}
            </span>
            <span className="text-[10px] sm:text-[11px] font-medium text-[#DDAF32]/70">×</span>
            <span className="text-[10px] sm:text-[11px] font-medium text-[#F5F1E7]/75 bg-white/5 border border-white/10 px-1.5 sm:px-2 py-0.5 rounded truncate max-w-full">
              {event.departmentName}
            </span>
          </div>

          {/* Short Description */}
          <p className="text-xs sm:text-sm text-[#F5F1E7]/65 leading-relaxed line-clamp-2 sm:line-clamp-3 mb-2 sm:mb-6">
            {event.shortDescription}
          </p>

          {/* Mobile-only compact metadata */}
          <div className="sm:hidden space-y-1 text-[11px] text-[#F5F1E7]/65">
            <div className="flex items-center gap-1.5">
              <Users className="w-3 h-3 text-[#DDAF32] shrink-0" />
              <span className="font-medium text-[#F5F1E7]/85 truncate">{event.participationType}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3 h-3 text-[#DDAF32] shrink-0" />
              <span className="truncate">{event.date}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3 h-3 text-[#DDAF32] shrink-0" />
              <span className="truncate">{event.venue}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Meta Specs (Desktop) & Action Footer (All Screens) */}
      <div className="px-4 py-3 sm:p-7 sm:pt-4 bg-[#070B09] border-t border-[#DDAF32]/15 mt-auto">
        
        {/* Participation Type, Date & Venue (Desktop/Tablet) */}
        <div className="hidden sm:block space-y-1.5 text-xs text-[#F5F1E7]/65 mb-5">
          <div className="flex items-center gap-2">
            <Users className="w-3.5 h-3.5 text-[#DDAF32] shrink-0" />
            <span className="font-medium text-[#F5F1E7]/85">{event.participationType}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-[#DDAF32] shrink-0" />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-[#DDAF32] shrink-0" />
            <span className="truncate">{event.venue}</span>
          </div>
        </div>

        {/* Action Buttons: Quick Preview Modal & Full Details Route */}
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => onQuickView(event)}
            className="w-full py-2 sm:py-2.5 px-3 rounded-lg text-xs font-semibold text-[#F5F1E7] bg-white/5 hover:bg-white/10 border border-[#DDAF32]/30 shadow-sm transition-colors text-center"
          >
            Quick Preview
          </button>

          <Link
            to={`/events/${event.id}`}
            className="w-full py-2 sm:py-2.5 px-3 rounded-lg text-xs font-semibold text-[#050706] bg-gradient-to-r from-[#DDAF32] to-[#FFD76A] hover:from-[#046B45] hover:to-[#00A86B] hover:text-white transition-all text-center flex items-center justify-center gap-1 shadow-sm"
          >
            <span>Full Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>

    </div>
  );
}
