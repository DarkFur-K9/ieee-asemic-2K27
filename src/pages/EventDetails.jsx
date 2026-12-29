import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, Calendar, MapPin, Users, ExternalLink, 
  CheckCircle2, AlertCircle, FileText, Award, User, HelpCircle, 
  ShieldCheck, Clock, Tag, Sparkles, Linkedin
} from 'lucide-react';
import { eventsData } from '../data/events';
import { coordinatorsData } from '../data/coordinators';
import RevantaLanding from './RevantaLanding';
import BusinessLanding from './BusinessLanding';
import AeronexLanding from './AeronexLanding';
import ItophosLanding from './ItophosLanding';
import TechSparkLanding from './TechSparkLanding';
import BidsAndBitsLanding from './BidsAndBitsLanding';
import NovatrixLanding from './NovatrixLanding';
import VoltixLanding from './VoltixLanding';
import SlytherinLanding from './SlytherinLanding';
import SdgAiLanding from './SdgAiLanding';
import StratnovaLanding from './StratnovaLanding';
import PitchOnLanding from './PitchOnLanding';
import eventDateImg from '../assets/revanta/event_date_and_time.jpg';
import registrationFeeImg from '../assets/revanta/registration_fee.jpg';
import prizeImg from '../assets/revanta/prize.jpg';
import challengeOverviewImg from '../assets/revanta/challenge_overview.jpg';
import eventScheduleImg from '../assets/revanta/event_schedule_and_rounds.jpg';
import rulesRegImg from '../assets/revanta/rules_and_regulation.jpg';
import judgingCriteriaImg from '../assets/revanta/judging_criteria.jpg';

export default function EventDetails() {
  const { eventId } = useParams();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [eventId]);

  const event = eventsData.find((e) => e.id === eventId);

  if (event?.id === 'revanta') {
    return <RevantaLanding event={event} />;
  }

  if (event?.id === 'business') {
    return <BusinessLanding event={event} />;
  }

  if (event?.id === 'aeronex') {
    return <AeronexLanding event={event} />;
  }

  if (event?.id === 'itophos') {
    return <ItophosLanding event={event} />;
  }

  if (event?.id === 'techspark') {
    return <TechSparkLanding event={event} />;
  }

  if (event?.id === 'bids-and-bits') {
    return <BidsAndBitsLanding event={event} />;
  }

  if (event?.id === 'novatrix') {
    return <NovatrixLanding event={event} />;
  }

  if (event?.id === 'voltix') {
    return <VoltixLanding event={event} />;
  }

  if (event?.id === 'slytherin') {
    return <SlytherinLanding event={event} />;
  }

  if (event?.id === 'sdg-ai-innovate') {
    return <SdgAiLanding event={event} />;
  }

  if (event?.id === 'stratnova') {
    return <StratnovaLanding event={event} />;
  }

  if (event?.id === 'pitch-on') {
    return <PitchOnLanding event={event} />;
  }

  if (!event) {
    return (
      <div className="min-h-screen pt-40 pb-20 flex flex-col items-center justify-center text-center px-4 bg-surface-light">
        <div className="w-16 h-16 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center mb-6 text-rose-600 shadow-md">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 mb-3">
          Event Not Found
        </h1>
        <p className="text-slate-600 mb-8 max-w-md text-sm leading-relaxed">
          The requested technical event dossier could not be located or may have been updated in the symposium registry.
        </p>
        <Link
          to="/#events"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-ieee-blue hover:bg-ieee-light text-white font-semibold text-sm shadow-lg shadow-ieee-blue/20 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to All Technical Events</span>
        </Link>
      </div>
    );
  }

  // Lookup Faculty and Student Coordinators
  const facultyCoordinator = coordinatorsData.faculty.find((f) => f.id === event.facultyCoordinatorId);
  const studentCoordinator = coordinatorsData.student.find((s) => s.id === event.studentCoordinatorId);

  const t = event.theme || {};

  return (
    <div className="min-h-screen pt-24 pb-28 bg-surface-light text-slate-800">
      
      {/* Cinematic Conference Hero Banner for Event */}
      <section className={`${t.heroBg ? `bg-gradient-to-br ${t.heroBg}` : 'bg-navy-950'} text-white pt-14 pb-16 relative overflow-hidden border-b border-white/10`}>
        
        {/* Ambient Lighting Gradients (Identical to Homepage Hero) */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 ambient-light-1 pointer-events-none rounded-full blur-3xl opacity-60"></div>
        <div className="absolute bottom-0 right-10 w-96 h-96 ambient-light-2 pointer-events-none rounded-full blur-3xl opacity-50"></div>
        
        {/* Subtle Geometric Background Matrix */}
        <div className="absolute inset-0 opacity-[0.06] pointer-events-none" style={{
          backgroundImage: `radial-gradient(#0085D0 1px, transparent 1px), radial-gradient(#00629B 1px, #0A1128 1px)`,
          backgroundSize: '36px 36px',
          backgroundPosition: '0 0, 18px 18px'
        }}></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          
          {/* Breadcrumb Navigation */}
          <Link
            to="/#events"
            className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-wider text-slate-400 hover:text-white transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform text-ieee-light" />
            <span>BACK TO ALL TECHNICAL EVENTS</span>
          </Link>

          {/* Badges Row */}
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <span className={`text-xs font-mono font-bold tracking-wider px-3 py-1 rounded-md uppercase shadow-sm ${t.badgeClass || 'bg-ieee-blue text-white'}`}>
              {event.leadSocietyName}
            </span>
            <span className="text-slate-400 text-sm">×</span>
            <span className="text-xs font-mono font-medium tracking-wide px-3 py-1 rounded-md bg-white/10 text-slate-200 border border-white/10">
              {event.departmentName}
            </span>
            <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              {event.fee}
            </span>
            <span className="text-xs font-mono font-medium px-2.5 py-1 rounded bg-white/5 text-slate-300 border border-white/5">
              {event.type}
            </span>
          </div>

          {/* Event Title */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-4">
            {event.logo && (
              <div className="h-20 sm:h-24 w-fit rounded-2xl overflow-hidden border border-white/20 shadow-xl shrink-0">
                <img src={event.logo} alt={`${event.name} logo`} className="block h-full w-auto object-contain" />
              </div>
            )}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight tracking-tight">
              {event.name}
            </h1>
            {event.departmentLogo && (
              <div className="h-14 sm:h-16 w-fit rounded-xl overflow-hidden border border-white/20 bg-white p-1.5 shadow-lg shrink-0">
                <img src={event.departmentLogo} alt={`${event.departmentName} logo`} className="block h-full w-auto object-contain" />
              </div>
            )}
          </div>

          {/* Event Tagline */}
          <p className="text-base sm:text-xl text-slate-300 font-light max-w-3xl leading-relaxed">
            {event.tagline}
          </p>

        </div>
      </section>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Main Left Dockets (2 Cols) */}
          <div className="lg:col-span-2 space-y-10">
            
            {/* Executive Summary & Technical Scope */}
            <div className="p-8 sm:p-10 rounded-2xl bg-white border border-surface-border shadow-sm">
              <div className="flex items-center gap-3 mb-5 border-b border-slate-100 pb-4">
                <div className="w-10 h-10 rounded-xl bg-ieee-pale p-1 flex items-center justify-center overflow-hidden shrink-0">
                  <img src={challengeOverviewImg} alt="Executive Summary" className="w-full h-full object-contain mix-blend-multiply" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-semibold block">
                    Section 01
                  </span>
                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-navy-900 leading-tight">
                    Executive Summary & Technical Scope
                  </h2>
                </div>
              </div>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-light">
                {event.detailedDescription}
              </p>
            </div>

            {/* Event Objectives */}
            <div className="p-8 sm:p-10 rounded-2xl bg-white border border-surface-border shadow-sm">
              <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
                <div className="w-10 h-10 rounded-xl bg-ieee-pale text-ieee-blue flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-semibold block">
                    Section 02
                  </span>
                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-navy-900 leading-tight">
                    Core Technical Objectives
                  </h2>
                </div>
              </div>
              <ul className="space-y-4 text-sm sm:text-base text-slate-700">
                {event.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-3.5">
                    <span className="w-2 h-2 rounded-full bg-ieee-blue mt-2.5 shrink-0"></span>
                    <span className="leading-relaxed font-normal">{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Competition Structure & Rounds Breakdown */}
            <div className="p-8 sm:p-10 rounded-2xl bg-white border border-surface-border shadow-sm">
              <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
                <div className="w-10 h-10 rounded-xl bg-slate-100 p-1 flex items-center justify-center overflow-hidden shrink-0">
                  <img src={eventScheduleImg} alt="Competition Structure" className="w-full h-full object-contain mix-blend-multiply" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-semibold block">
                    Section 03
                  </span>
                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-navy-900 leading-tight">
                    Competition Structure ({event.rounds.length} Stage Architecture)
                  </h2>
                </div>
              </div>
              <div className="space-y-6">
                {event.rounds.map((round) => (
                  <div key={round.roundNumber} className="p-6 rounded-xl bg-surface-light border border-slate-200/80 hover:border-ieee-blue/30 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                      <span className="text-base font-bold text-navy-900 font-serif">
                        Round 0{round.roundNumber}: {round.title}
                      </span>
                      <span className="text-xs font-mono font-semibold px-3 py-1 rounded-md bg-white text-navy-900 border border-slate-200 self-start sm:self-auto shadow-sm">
                        Duration: {round.duration}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed font-light">
                      {round.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Rules, Regulations & Code of Conduct */}
            <div className="p-8 sm:p-10 rounded-2xl bg-white border border-surface-border shadow-sm">
              <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
                <div className="w-10 h-10 rounded-xl bg-ieee-pale p-1 flex items-center justify-center overflow-hidden shrink-0">
                  <img src={rulesRegImg} alt="Rules & Regulations" className="w-full h-full object-contain mix-blend-multiply" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-semibold block">
                    Section 04
                  </span>
                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-navy-900 leading-tight">
                    Rules & Competition Protocol
                  </h2>
                </div>
              </div>
              <ul className="space-y-3.5 text-sm sm:text-base text-slate-700">
                {event.rules.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-3.5">
                    <span className="text-xs font-mono font-bold text-ieee-blue mt-1 shrink-0 bg-ieee-pale px-2 py-0.5 rounded">
                      0{idx + 1}
                    </span>
                    <span className="leading-relaxed font-normal">{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Evaluation & Scoring Rubric */}
            <div className="p-8 sm:p-10 rounded-2xl bg-white border border-surface-border shadow-sm">
              <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
                <div className="w-10 h-10 rounded-xl bg-ieee-pale p-1 flex items-center justify-center overflow-hidden shrink-0">
                  <img src={judgingCriteriaImg} alt="Judging Criteria" className="w-full h-full object-contain mix-blend-multiply" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-semibold block">
                    Section 05
                  </span>
                  <h2 className="text-xl sm:text-2xl font-serif font-bold text-navy-900 leading-tight">
                    Jury Scrutiny & Evaluation Rubric
                  </h2>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {event.evaluationCriteria.map((crit, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-surface-light border border-slate-200 text-xs sm:text-sm text-slate-700 font-medium flex items-center gap-3 shadow-inner">
                    <span className="w-2 h-2 rounded-full bg-ieee-blue shrink-0"></span>
                    <span className="leading-snug">{crit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Confirmed Jury Members (if present) */}
            {event.juryMembers?.length > 0 && (
              <div className="p-8 sm:p-10 rounded-2xl bg-white border border-surface-border shadow-sm">
                <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
                  <div className="w-10 h-10 rounded-xl bg-ieee-pale text-ieee-blue flex items-center justify-center">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-semibold block">
                      Evaluation Panel
                    </span>
                    <h2 className="text-xl sm:text-2xl font-serif font-bold text-navy-900 leading-tight">
                      Jury Members
                    </h2>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {event.juryMembers.map((jury, idx) => (
                    <div key={idx} className="p-5 rounded-xl bg-surface-light border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center gap-5">
                      {jury.photo && (
                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border border-slate-200 shadow-sm shrink-0 bg-white">
                          <img src={jury.photo} alt={jury.name} className="w-full h-full object-cover object-top" />
                        </div>
                      )}
                      <div className="space-y-1.5 flex-1 min-w-0">
                        <h3 className="text-lg sm:text-xl font-serif font-bold text-navy-900">{jury.name}</h3>
                        <p className="text-xs sm:text-sm font-semibold text-ieee-blue">{jury.designation} • {jury.organization}</p>
                        <p className="text-xs text-slate-600"><span className="font-semibold">Expertise:</span> {jury.expertise}</p>
                        {jury.since && <p className="text-[11px] font-mono text-slate-500">{jury.since}</p>}
                        {jury.linkedin && (
                          <a
                            href={jury.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 mt-1 px-3 py-1.5 rounded-lg bg-[#0A66C2] hover:bg-[#004182] text-white text-xs font-semibold transition-colors shadow-sm"
                          >
                            <Linkedin className="w-3.5 h-3.5" />
                            <span>View LinkedIn Profile</span>
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Right Rail Column: Sticky Registration, Schedule, Coordinators */}
          <div className="space-y-8">
            
            {/* Primary Action Card (Sticky) */}
            <div className="p-6 sm:p-8 rounded-2xl bg-navy-900 text-white shadow-2xl border border-white/10 sticky top-28">
              
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center overflow-hidden shrink-0">
                    <img src={registrationFeeImg} alt="Registration Fee" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono tracking-widest uppercase text-slate-400 font-semibold">
                      Registration Fee
                    </span>
                    <span className="text-2xl sm:text-3xl font-bold text-white font-serif">
                      {event.fee}
                    </span>
                  </div>
                </div>
                <span className="text-xs px-3 py-1 rounded-md bg-white/10 text-slate-300 font-mono border border-white/5">
                  {event.participationType}
                </span>
              </div>

              {/* Event Logistics List */}
              <div className="space-y-4 text-xs sm:text-sm text-slate-300 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white p-0.5 flex items-center justify-center overflow-hidden shrink-0 mt-0.5">
                    <img src={eventDateImg} alt="Event Schedule" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <span className="block font-semibold text-white">Event Schedule</span>
                    <span className="text-xs text-slate-300">{event.date}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-ieee-light mt-0.5 shrink-0" />
                  <div>
                    <span className="block font-semibold text-white">Competition Venue</span>
                    <span className="text-xs text-slate-300">{event.venue}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Users className="w-4 h-4 text-ieee-light mt-0.5 shrink-0" />
                  <div>
                    <span className="block font-semibold text-white">Eligibility</span>
                    <span className="text-xs text-slate-300">{event.eligibility || `${event.participationType} (Undergraduate / Postgraduate)`}</span>
                  </div>
                </div>

                {event.prizes && (
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white p-0.5 flex items-center justify-center overflow-hidden shrink-0 mt-0.5">
                      <img src={prizeImg} alt="Prizes" className="w-full h-full object-contain" />
                    </div>
                    <div>
                      <span className="block font-semibold text-white">Prizes</span>
                      <span className="text-xs text-emerald-300 font-medium">{event.prizes}</span>
                    </div>
                  </div>
                )}

                {event.deadline && (
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-ieee-light mt-0.5 shrink-0" />
                    <div>
                      <span className="block font-semibold text-white">Registration Deadline</span>
                      <span className="text-xs text-slate-300">{event.deadline}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Official Event Google Forms Registration Button */}
              {event.googleFormUrl ? (
                <a
                  href={event.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-4 px-4 rounded-xl text-white font-semibold text-sm shadow-xl transition-all duration-200 flex items-center justify-center gap-2 group text-center transform hover:-translate-y-0.5 ${t.buttonClass || 'bg-ieee-blue hover:bg-ieee-light shadow-ieee-blue/30'}`}
                >
                  <span>Register via Official Google Form</span>
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>
              ) : (
                <div className="text-center p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-400 font-mono">
                  Registration form link pending schedule confirmation.
                </div>
              )}

              <p className="text-[11px] text-slate-400 text-center mt-3.5 font-light">
                Opens in a new browser tab. Every event maintains an independent registration docket.
              </p>

            </div>

            {/* Coordinator Directory Card */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-surface-border shadow-sm space-y-6">
              <h3 className="text-base font-serif font-bold text-navy-900 border-b border-slate-100 pb-3 flex items-center justify-between">
                <span>Event Convenors</span>
                <span className="text-[10px] font-mono text-slate-400 uppercase">DIRECT DESK</span>
              </h3>

              {/* Faculty Advisor */}
              {facultyCoordinator && (
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 mb-1">
                    <User className="w-3.5 h-3.5 text-ieee-blue" />
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                      Faculty Convenor
                    </span>
                  </div>
                  <span className="text-sm font-bold text-navy-900 block font-serif">{facultyCoordinator.name}</span>
                  <span className="text-xs text-slate-600 block">{facultyCoordinator.role}</span>
                  <span className="text-xs text-slate-500 block">{facultyCoordinator.department}</span>
                  <span className="text-xs text-ieee-blue block font-mono mt-1">{facultyCoordinator.email}</span>
                </div>
              )}

              {/* Student Lead */}
              {studentCoordinator && (
                <div className="space-y-1 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-1.5 mb-1">
                    <HelpCircle className="w-3.5 h-3.5 text-ieee-blue" />
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                      Student Coordinator
                    </span>
                  </div>
                  <span className="text-sm font-bold text-navy-900 block font-serif">{studentCoordinator.name}</span>
                  <span className="text-xs text-slate-600 block">{studentCoordinator.role}</span>
                  <span className="text-xs text-slate-700 block font-mono mt-1">{studentCoordinator.phone}</span>
                </div>
              )}

              {/* Custom Student Contacts (e.g. from event docket) */}
              {event.customContacts?.studentLeads?.map((lead, i) => (
                <div key={i} className={`flex items-center gap-3.5 ${i > 0 || facultyCoordinator || studentCoordinator ? 'pt-4 border-t border-slate-100' : ''}`}>
                  {lead.photo && (
                    <div className="w-16 h-16 rounded-xl overflow-hidden border border-slate-200 shadow-sm shrink-0 bg-slate-50">
                      <img src={lead.photo} alt={lead.name} className="w-full h-full object-cover object-top" />
                    </div>
                  )}
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <HelpCircle className="w-3.5 h-3.5 text-ieee-blue shrink-0" />
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                        {lead.role || 'Registration Contact'}
                      </span>
                    </div>
                    <span className="text-sm font-bold text-navy-900 block font-serif">{lead.name}</span>
                    <a href={`tel:${lead.phone}`} className="text-xs text-slate-700 hover:text-ieee-blue block font-mono">{lead.phone}</a>
                    <a href={`mailto:${lead.email}`} className="text-xs text-ieee-blue hover:underline block font-mono truncate">{lead.email}</a>
                  </div>
                </div>
              ))}
            </div>

            {/* Certificate & IEEE Recognition Notice */}
            <div className="p-6 rounded-2xl bg-surface-light border border-slate-200/80 space-y-2 text-xs">
              <div className="flex items-center gap-2 font-bold text-navy-900">
                <Sparkles className="w-4 h-4 text-ieee-blue" />
                <span>IEEE Merit & Participation</span>
              </div>
              <p className="text-slate-600 leading-relaxed font-light">
                All confirmed participants receive verifiable IEEE Student Branch certificates of participation. Winners are awarded cash prizes and certificates of excellence.
              </p>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
