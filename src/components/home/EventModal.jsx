import React, { useEffect } from 'react';
import { X, Calendar, MapPin, Users, DollarSign, Award, ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function EventModal({ event, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!event) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-navy-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-surface-border overflow-hidden z-10 max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-6 sm:p-8 bg-navy-900 text-white relative flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-[10px] font-mono tracking-wider uppercase px-2 py-0.5 rounded bg-ieee-blue/40 text-ieee-light font-semibold">
                {event.leadSocietyName}
              </span>
              <span className="text-slate-400 text-xs">×</span>
              <span className="text-[10px] font-mono tracking-wider uppercase px-2 py-0.5 rounded bg-white/10 text-slate-300 font-semibold">
                {event.departmentName}
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-tight">
              {event.name}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 font-light">
              {event.tagline}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors shrink-0"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-slate-700 text-sm">
          
          {/* Key Event Metadata Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-surface-light border border-slate-200">
            <div>
              <span className="block text-[10px] font-mono uppercase text-slate-400 font-semibold">Registration Fee</span>
              <span className="block text-sm font-bold text-emerald-700">{event.fee}</span>
            </div>
            <div>
              <span className="block text-[10px] font-mono uppercase text-slate-400 font-semibold">Participation</span>
              <span className="block text-sm font-semibold text-slate-800">{event.participationType}</span>
            </div>
            <div>
              <span className="block text-[10px] font-mono uppercase text-slate-400 font-semibold">Schedule</span>
              <span className="block text-sm font-semibold text-slate-800">{event.date.split('—')[0]}</span>
            </div>
            <div>
              <span className="block text-[10px] font-mono uppercase text-slate-400 font-semibold">Venue</span>
              <span className="block text-sm font-semibold text-slate-800 truncate">{event.venue}</span>
            </div>
          </div>

          {/* Detailed Overview */}
          <div>
            <h4 className="text-xs font-mono font-bold tracking-wider uppercase text-slate-400 mb-2">
              Event Overview
            </h4>
            <p className="text-slate-600 leading-relaxed text-sm">
              {event.detailedDescription}
            </p>
          </div>

          {/* Objectives */}
          {event.objectives && (
            <div>
              <h4 className="text-xs font-mono font-bold tracking-wider uppercase text-slate-400 mb-2">
                Core Objectives
              </h4>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600">
                {event.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-ieee-blue mt-1.5 shrink-0"></span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Rounds Summary */}
          {event.rounds && (
            <div>
              <h4 className="text-xs font-mono font-bold tracking-wider uppercase text-slate-400 mb-2">
                Competition Rounds ({event.rounds.length} Rounds)
              </h4>
              <div className="space-y-2">
                {event.rounds.map((round) => (
                  <div key={round.roundNumber} className="p-3 rounded-lg bg-surface-light border border-slate-200/80">
                    <div className="flex items-center justify-between text-xs font-semibold text-navy-900 mb-1">
                      <span>Round {round.roundNumber}: {round.title}</span>
                      <span className="text-slate-500 font-mono text-[11px]">{round.duration}</span>
                    </div>
                    <p className="text-xs text-slate-600">{round.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Modal Actions Footer */}
        <div className="p-4 sm:p-6 bg-surface-light border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <Link
            to={`/events/${event.id}`}
            onClick={onClose}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-navy-900 bg-white hover:bg-slate-100 border border-slate-300 shadow-sm transition-colors"
          >
            <span>View Full Details & Guidelines</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          {event.googleFormUrl ? (
            <a
              href={event.googleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-xs font-semibold text-white bg-ieee-blue hover:bg-ieee-light shadow-md transition-colors"
            >
              <span>Register via Google Form</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ) : (
            <button
              disabled
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 bg-slate-200 cursor-not-allowed"
            >
              Registration Form Pending
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
