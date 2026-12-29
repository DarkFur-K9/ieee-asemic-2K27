import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Clock,
  MapPin,
  ChevronDown,
  Menu,
  X,
  Presentation,
  MessageSquare,
  Award,
  Building2,
  UserCheck,
  CheckCircle2,
  Cog,
  Users
} from 'lucide-react';
import asemicShortLogo from '../assets/asemic_short_logo.png';
import pitchOnLogo from '../assets/events/pitch_on.jpg';
import kavinImg from '../assets/pitch_on/kavin_kumar.png';
import jecLogo from '../assets/revanta/01_jec_logo.png';
import ieeeLogo from '../assets/revanta/02_ieee_logo.png';
import sacLogo from '../assets/revanta/05_sac_logo.png';
import ieeeSbJecLogo from '../assets/revanta/06_ieee_sb_jec_logo.png';
import educityLogo from '../assets/revanta/07_educity_logo.png';
import comsocLogo from '../assets/revanta/societies/comsoc_logo.png';
import csLogo from '../assets/revanta/societies/cs_logo.png';
import embsSocietyLogo from '../assets/revanta/societies/embs_logo.png';
import pesLogo from '../assets/revanta/societies/pes_logo.png';
import photonicLogo from '../assets/revanta/societies/photonic_logo.png';
import sightLogo from '../assets/revanta/societies/sight_logo.png';
import spsLogo from '../assets/revanta/societies/sps_logo.png';
import wieLogo from '../assets/revanta/societies/wie_logo.png';

const heroPartnerLogos = [
  { src: jecLogo, alt: 'Jeppiaar Engineering College' },
  { src: ieeeLogo, alt: 'IEEE' },
  { src: sacLogo, alt: 'IEEE SAC' },
  { src: spsLogo, alt: 'IEEE Signal Processing Society' },
  { src: pesLogo, alt: 'IEEE Power & Energy Society' },
  { src: ieeeSbJecLogo, alt: 'IEEE SB JEC' },
  { src: educityLogo, alt: 'Jeppiaar Educity' }
];

const societyLogos = [
  { src: csLogo, alt: 'IEEE Computer Society' },
  { src: wieLogo, alt: 'IEEE Women in Engineering' },
  { src: pesLogo, alt: 'IEEE Power & Energy Society' },
  { src: sightLogo, alt: 'IEEE SIGHT' },
  { src: comsocLogo, alt: 'IEEE Communications Society' },
  { src: spsLogo, alt: 'IEEE Signal Processing Society' },
  { src: photonicLogo, alt: 'IEEE Photonics Society' },
  { src: embsSocietyLogo, alt: 'IEEE EMBS' }
];

const navLinks = [
  { name: 'Home', href: '#po-hero' },
  { name: 'Rounds', href: '#po-rounds' },
  { name: 'Agenda', href: '#po-agenda' },
  { name: 'Rules', href: '#po-rules' },
  { name: 'Jury', href: '#po-jury' },
  { name: 'Contact', href: '#po-contact' }
];

const agendaItems = [
  { time: '09:30 AM – 09:45 AM', title: 'Inauguration and Welcome Address', highlight: false },
  { time: '09:45 AM – 10:15 AM', title: 'Event Progress — Pitch & Q&A', highlight: true },
  { time: '10:15 AM – 10:30 AM', title: 'Break', highlight: false },
  { time: '10:30 AM – 11:45 AM', title: 'Event Progress — Pitch & Q&A', highlight: true },
  { time: '11:45 AM – 12:25 PM', title: 'Lunch Break', highlight: false },
  { time: '12:25 PM – 01:45 PM', title: 'Event Progress — Pitch & Q&A', highlight: true },
  { time: '01:45 PM – 02:00 PM', title: 'Results & Valedictory', highlight: true }
];

const benefits = [
  'Competitive environment offering early professional insights under real time constraints.',
  'Valuable networking experience with peers, researchers, and industry judges.',
  'Actionable jury feedback to sharpen and validate your engineering concept.',
  'Dedicated platform to build stage confidence and presentation clarity.'
];

export default function PitchOnLanding({ event }) {
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.title = "PITCH-On'27 — THE HACKATHON";
    if (!document.getElementById('pitchon-fonts')) {
      const link = document.createElement('link');
      link.id = 'pitchon-fonts';
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@600;700;800&display=swap';
      document.head.appendChild(link);
    }
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="min-h-screen bg-[#FFFFFF] text-[#0D2447] antialiased overflow-x-clip"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* 1. FIXED NAVIGATION BAR */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b-2 border-[#EA6A1A]/60 py-2.5'
            : 'bg-white/90 backdrop-blur-sm border-b border-slate-200 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link to="/" aria-label="Go to Home page" className="flex items-center gap-3 shrink-0">
            <img src={asemicShortLogo} alt="ASEMIC 2K27" className="h-9 sm:h-10 w-auto object-contain" />
            <div className="hidden sm:block leading-tight border-l border-slate-300 pl-3">
              <span
                className="block text-sm font-extrabold tracking-[0.12em] text-[#0D2447]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                PITCH-On&apos;27
              </span>
              <span className="block text-[10px] tracking-[0.12em] uppercase text-[#EA6A1A] font-bold">
                MECH × IEEE SPS &amp; PES
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.name}
                type="button"
                onClick={() => scrollTo(link.href)}
                className="px-3.5 py-2 rounded-lg text-sm font-medium text-[#0D2447]/80 hover:text-[#EA6A1A] hover:bg-orange-50 transition-colors cursor-pointer"
              >
                {link.name}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0D2447] text-white text-xs sm:text-sm font-semibold border border-[#EA6A1A]/70">
              <Users className="w-3.5 h-3.5 text-[#EA6A1A]" />
              <span>Solo or 2–4</span>
            </span>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2 rounded-lg border border-slate-300 text-[#0D2447] hover:bg-slate-100"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-slate-200 px-4 py-3 space-y-1"
            >
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  type="button"
                  onClick={() => scrollTo(link.href)}
                  className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-[#0D2447] hover:bg-orange-50"
                >
                  {link.name}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. HERO SECTION — WHITE + INDUSTRIAL NAVY + SAFETY ORANGE POSTER THEME */}
      <section
        id="po-hero"
        className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 overflow-hidden border-b-2 border-[#0D2447]/15"
        style={{
          background:
            'radial-gradient(circle at 8% 32%, rgba(13,36,71,0.06) 0%, transparent 40%), radial-gradient(circle at 92% 68%, rgba(234,106,26,0.09) 0%, transparent 42%), #FFFFFF'
        }}
      >
        {/* Subtle Mechanical Gear Silhouettes (Poster Style) */}
        <Cog
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute -left-16 top-32 w-56 h-56 text-[#0D2447]/[0.05]"
          strokeWidth={1.2}
        />
        <Cog
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute -right-14 bottom-12 w-52 h-52 text-[#EA6A1A]/[0.08]"
          strokeWidth={1.2}
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Top Partner Logos Bar — Endless Left-to-Right Scroll */}
          <style>{`
            @keyframes poMarqueeLTR {
              0% { transform: translateX(-50%); }
              100% { transform: translateX(0); }
            }
          `}</style>
          <div className="mb-7 rounded-2xl bg-[#F8FAFC] border border-slate-200 shadow-xs py-2.5 overflow-hidden relative">
            <div className="absolute top-0 bottom-0 left-0 w-10 sm:w-16 bg-gradient-to-r from-[#F8FAFC] to-transparent z-10 pointer-events-none" />
            <div className="absolute top-0 bottom-0 right-0 w-10 sm:w-16 bg-gradient-to-l from-[#F8FAFC] to-transparent z-10 pointer-events-none" />
            <div
              className="flex w-max items-center"
              style={{ animation: 'poMarqueeLTR 24s linear infinite' }}
            >
              {[0, 1].map((dupIdx) => (
                <div key={dupIdx} className="flex items-center gap-6 sm:gap-10 pr-6 sm:pr-10 shrink-0">
                  {heroPartnerLogos.map((logo) => (
                    <img
                      key={`${dupIdx}-${logo.alt}`}
                      src={logo.src}
                      alt={logo.alt}
                      className="h-8 sm:h-10 md:h-11 w-auto object-contain shrink-0"
                    />
                  ))}
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0D2447] text-white border border-[#EA6A1A] text-[11px] font-bold tracking-wider uppercase shrink-0">
                    <Cog className="w-3.5 h-3.5 text-[#EA6A1A]" />
                    <span>Dept. of MECH</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#0D2447] border border-[#DDAF32]/75">
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#FFD76A]">
                ASEMIC 2K27 Proudly Presents
              </span>
            </div>

            {/* Event Logo */}
            <div className="mt-5 flex justify-center">
              <img
                src={pitchOnLogo}
                alt="PITCH-On'27"
                className="h-28 sm:h-36 md:h-44 w-auto max-w-[90vw] object-contain rounded-2xl border-2 border-[#0D2447]/15 shadow-md"
              />
            </div>

            {/* Orange Pill Subtitle (Poster Style) */}
            <div className="mt-4 inline-block px-8 py-1.5 rounded-full bg-[#EA6A1A] text-white text-xs sm:text-sm font-extrabold tracking-[0.2em] uppercase shadow-sm">
              THE HACKATHON
            </div>

            <p
              className="mt-3 text-sm sm:text-lg font-bold text-[#0D2447]"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Innovate <span className="text-[#EA6A1A]">•</span> Pitch <span className="text-[#EA6A1A]">•</span> Defend
              <span className="mx-2 text-slate-300">|</span>
              <span className="text-slate-600 font-semibold text-xs sm:text-base">Open to all engineering disciplines</span>
            </p>

            {/* Date / Time / Venue Dark Navy Pills (Poster Style) */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto">
              <div className="rounded-xl bg-[#0D2447] text-white px-4 py-3 flex items-center justify-center gap-3 shadow-sm">
                <Calendar className="w-5 h-5 text-[#EA6A1A] shrink-0" />
                <div className="text-left">
                  <span className="block text-[9px] font-bold uppercase tracking-widest text-orange-300">Date</span>
                  <span className="text-sm font-bold">20th January 2027</span>
                </div>
              </div>

              <div className="rounded-xl bg-[#0D2447] text-white px-4 py-3 flex items-center justify-center gap-3 shadow-sm">
                <Clock className="w-5 h-5 text-[#EA6A1A] shrink-0" />
                <div className="text-left">
                  <span className="block text-[9px] font-bold uppercase tracking-widest text-orange-300">Time</span>
                  <span className="text-sm font-bold">9:00 AM – 2:00 PM</span>
                </div>
              </div>

              <div className="rounded-xl bg-[#0D2447] text-white px-4 py-3 flex items-center justify-center gap-3 shadow-sm">
                <MapPin className="w-5 h-5 text-[#EA6A1A] shrink-0" />
                <div className="text-left">
                  <span className="block text-[9px] font-bold uppercase tracking-widest text-orange-300">Venue</span>
                  <span className="text-sm font-bold">Jeppiaar EduCity</span>
                </div>
              </div>
            </div>

            {/* Fee & Prize Banner (Poster Style) */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
              <div className="rounded-xl bg-[#F8FAFC] border-2 border-[#0D2447] px-5 py-3 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0D2447]">IEEE Members</span>
                <span className="text-base font-extrabold text-[#EA6A1A]">₹100 / head</span>
              </div>
              <div className="rounded-xl bg-[#F8FAFC] border-2 border-[#0D2447] px-5 py-3 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0D2447]">Non-IEEE Members</span>
                <span className="text-base font-extrabold text-[#EA6A1A]">₹150 / head</span>
              </div>
            </div>

            <div className="mt-4 max-w-xl mx-auto rounded-full bg-[#EA6A1A] text-white px-6 py-2.5 text-sm sm:text-base font-extrabold tracking-wide shadow-sm flex items-center justify-center gap-2">
              <Award className="w-5 h-5 text-white shrink-0" />
              <span>CASH PRIZE ₹1,000 • Solo or teams up to 4</span>
            </div>

            {/* CTAs */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <span className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0D2447] text-white font-semibold text-sm border-2 border-[#EA6A1A] shadow-md">
                <span>Registration Opens Soon</span>
              </span>

              <button
                type="button"
                onClick={() => scrollTo('#po-rounds')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-orange-50 text-[#0D2447] font-semibold text-sm border-2 border-[#0D2447] transition-colors cursor-pointer"
              >
                <span>Explore 2 Rounds</span>
                <ChevronDown className="w-4 h-4 text-[#EA6A1A]" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. TWO ROUNDS — PITCH (7 MIN) & JURY Q&A (3 MIN) */}
      <section id="po-rounds" className="py-12 sm:py-16 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#EA6A1A]">
              10 Minutes Total Per Team
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#0D2447] mt-1"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Competition Format
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Round 1 */}
            <div className="relative rounded-2xl bg-white border-2 border-[#0D2447] p-7 pt-9 shadow-sm text-center">
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-1.5 rounded-full bg-[#0D2447] text-white text-xs font-extrabold tracking-widest uppercase whitespace-nowrap">
                ROUND 1: PITCH
              </span>
              <Presentation className="w-8 h-8 text-[#0D2447] mx-auto mb-2" />
              <p className="text-3xl font-extrabold text-[#EA6A1A]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                7 minutes
              </p>
              <p className="text-sm text-[#0D2447]/85 mt-3 leading-relaxed">
                Present your idea with a PPT. Optional <strong>PoC / Prototypes</strong> are welcome and carry a{' '}
                <strong className="text-[#EA6A1A]">30% weightage advantage</strong> for this round.
              </p>
              <p className="text-xs text-slate-600 mt-3 pt-3 border-t border-slate-200">
                Judged on technical &amp; economic feasibility, novelty, reliability, fitness of purpose, stage confidence, clarity &amp; coordination.
              </p>
            </div>

            {/* Round 2 */}
            <div className="relative rounded-2xl bg-white border-2 border-[#0D2447] p-7 pt-9 shadow-sm text-center">
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-1.5 rounded-full bg-[#0D2447] text-white text-xs font-extrabold tracking-widest uppercase whitespace-nowrap">
                ROUND 2: JURY Q&amp;A
              </span>
              <MessageSquare className="w-8 h-8 text-[#0D2447] mx-auto mb-2" />
              <p className="text-3xl font-extrabold text-[#EA6A1A]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                3 minutes
              </p>
              <p className="text-sm text-[#0D2447]/85 mt-3 leading-relaxed">
                Defend your idea before an expert panel of judges and demonstrate the depth of your knowledge and research.
              </p>
              <p className="text-xs text-slate-600 mt-3 pt-3 border-t border-slate-200">
                Strict formal dress code • Files submitted in institute&apos;s standard template 2 days prior.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. EVENT AGENDA */}
      <section id="po-agenda" className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#EA6A1A]">
              20 January 2027
            </span>
            <h2 className="text-2xl font-bold text-[#0D2447] mt-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Event Schedule
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {agendaItems.map((item) => (
              <div
                key={item.time}
                className={`rounded-xl p-4 border-2 flex items-center gap-3 ${
                  item.highlight ? 'bg-[#F8FAFC] border-[#EA6A1A]/60' : 'bg-white border-slate-200'
                }`}
              >
                <span className="px-2.5 py-1 rounded-md bg-[#0D2447] text-white text-[11px] font-mono font-semibold shrink-0">
                  {item.time}
                </span>
                <h3 className="text-sm font-bold text-[#0D2447]">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. RULES & PARTICIPANT BENEFITS */}
      <section id="po-rules" className="py-12 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl bg-white border-2 border-[#0D2447] p-6 shadow-xs">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#EA6A1A]">Guidelines</span>
            <h2 className="text-xl font-bold text-[#0D2447] mt-0.5 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Rules &amp; Regulations
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#0D2447]/90">
              {event?.rules?.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#EA6A1A] text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#0D2447] text-white border-2 border-[#EA6A1A] p-6 shadow-md flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-orange-300">Why Participate</span>
              <h2 className="text-xl font-bold text-white mt-0.5 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Participant Benefits
              </h2>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-200">
                {benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#EA6A1A] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-6 pt-3 border-t border-white/15 text-[11px] font-mono text-orange-300 text-center">
              PoC / Prototype Advantage: 30% Weightage
            </p>
          </div>
        </div>
      </section>

      {/* 6. JURY — TO BE CONFIRMED */}
      <section id="po-jury" className="py-10 bg-white border-b border-slate-200">
        <div className="max-w-lg mx-auto px-4 sm:px-6 text-center">
          <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#EA6A1A]">
            Evaluation Panel
          </span>
          <h2 className="text-2xl font-bold text-[#0D2447] mt-0.5 mb-5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Meet the Jury
          </h2>
          <div className="rounded-xl bg-[#0D2447] border-2 border-[#EA6A1A] p-6 text-white flex flex-col items-center gap-2 shadow-md">
            <UserCheck className="w-8 h-8 text-[#EA6A1A]" />
            <span className="text-lg font-bold tracking-wider uppercase text-white">
              To Be Confirmed
            </span>
            <p className="text-xs text-slate-300">Jury member details will be announced shortly.</p>
          </div>
        </div>
      </section>

      {/* 7. EVENT COORDINATOR */}
      <section className="py-10 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-md mx-auto px-4 sm:px-6 text-center">
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#EA6A1A]">
            Event Leadership
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-[#0D2447] mt-0.5 mb-5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Event Coordinator
          </h2>

          <div className="rounded-2xl bg-white border-2 border-[#0D2447] p-6 shadow-sm flex flex-col items-center">
            <div className="w-24 h-24 rounded-full bg-[#0D2447] border-2 border-[#EA6A1A] overflow-hidden mb-3 shadow-sm">
              <img
                src={kavinImg}
                alt="Kavin Kumar L"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#0D2447]">
              Event Coordinator
            </span>
            <h3 className="text-xl font-extrabold text-[#EA6A1A] tracking-wide mt-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              KAVIN KUMAR L
            </h3>
          </div>
        </div>
      </section>

      {/* 8. IEEE SOCIETIES ENDLESS HORIZONTAL MARQUEE (CIRCULAR LOGOS) */}
      <section className="py-8 bg-white border-b border-slate-200 overflow-hidden">
        <div className="relative w-full py-2 overflow-hidden">
          <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <div className="flex w-max animate-marquee pause-marquee">
            {[0, 1].map((dupIdx) => (
              <div key={dupIdx} className="flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8 shrink-0">
                {societyLogos.map((soc, idx) => (
                  <div
                    key={`${dupIdx}-${soc.alt}-${idx}`}
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white border-2 border-[#0D2447]/20 shadow-sm flex items-center justify-center p-3 shrink-0"
                  >
                    <img src={soc.src} alt={soc.alt} className="w-full h-full object-contain" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer id="po-contact" className="bg-[#0D2447] text-white py-9 border-t-4 border-[#EA6A1A]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <img src={asemicShortLogo} alt="ASEMIC 2K27" className="h-9 w-auto object-contain" />
            <div>
              <p className="text-sm font-bold tracking-wide">PITCH-On&apos;27 • ASEMIC 2K27</p>
              <p className="text-xs text-slate-300 flex items-center justify-center sm:justify-start gap-1 mt-0.5">
                <Building2 className="w-3.5 h-3.5 text-[#EA6A1A]" />
                <span>Dept. of Mechanical Engineering × IEEE SPS &amp; PES, JEC</span>
              </p>
            </div>
          </div>

          <Link
            to="/"
            className="px-4 py-2 rounded-lg bg-[#EA6A1A] hover:bg-[#D95F14] text-xs font-bold text-white transition-colors"
          >
            Back to ASEMIC 2K27
          </Link>
        </div>
      </footer>
    </div>
  );
}
