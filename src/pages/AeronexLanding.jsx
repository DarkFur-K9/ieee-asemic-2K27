import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  MapPin,
  Phone,
  Mail,
  ChevronDown,
  Menu,
  X,
  Plane,
  Rocket,
  Radar,
  ShieldAlert,
  Cpu,
  Target,
  Building2,
  UserCheck,
  Clock,
  Linkedin
} from 'lucide-react';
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
import aeronexLogo from '../assets/events/aeronex.png';
import asemicShortLogo from '../assets/asemic_short_logo.png';
import aerospaceLogo from '../assets/aeronex/aerospace_logo.png';
import eventDateImg from '../assets/revanta/event_date_and_time.jpg';
import registrationFeeImg from '../assets/revanta/registration_fee.jpg';
import prizeImg from '../assets/revanta/prize.jpg';
import challengeOverviewImg from '../assets/revanta/challenge_overview.jpg';
import eventScheduleImg from '../assets/revanta/event_schedule_and_rounds.jpg';
import rulesRegImg from '../assets/revanta/rules_and_regulation.jpg';
import judgingCriteriaImg from '../assets/revanta/judging_criteria.jpg';

const heroPartnerLogos = [
  { src: jecLogo, alt: 'Jeppiaar Engineering College' },
  { src: ieeeLogo, alt: 'IEEE' },
  { src: comsocLogo, alt: 'IEEE ComSoc' },
  { src: aerospaceLogo, alt: 'Department of Aerospace Engineering' },
  { src: sacLogo, alt: 'IEEE SAC' },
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
  { name: 'Home', href: '#aero-hero' },
  { name: 'About', href: '#aero-about' },
  { name: 'Rounds', href: '#aero-rounds' },
  { name: 'Jury', href: '#aero-jury' },
  { name: 'Awards', href: '#aero-awards' },
  { name: 'Contact', href: '#aero-contact' }
];

const featureBlocks = [
  { code: 'SYS-01', icon: ShieldAlert, title: 'Crisis Analysis', sub: 'Rapid risk & failure mapping' },
  { code: 'SYS-02', icon: Cpu, title: 'Root-Cause Diagnostics', sub: 'Decode black box telemetry' },
  { code: 'SYS-03', icon: Rocket, title: 'Engineering Solutions', sub: 'Feasible design countermeasures' },
  { code: 'SYS-04', icon: Target, title: 'Mission Justification', sub: 'Structured technical defense' }
];

const rounds = [
  {
    num: '01',
    code: 'MOD-01',
    sub: 'Crisis Identification & Risk Mapping',
    title: 'Mission Alert',
    icon: ShieldAlert,
    highlight: false,
    description:
      'Identify the main problem, possible causes, and critical risks from a given aerospace crisis scenario.',
    tags: ['Scenario Analysis', 'Risk Mapping', 'Rapid Assessment']
  },
  {
    num: '02',
    code: 'MOD-02',
    sub: 'Technical Diagnostics & Solution Design',
    title: 'Black Box',
    icon: Radar,
    highlight: true,
    description:
      'Analyse technical clues and flight data to pinpoint the root cause and propose a feasible engineering solution.',
    tags: ['Data Diagnostics', 'Root-Cause Fix', 'Feasibility']
  },
  {
    num: '03',
    code: 'MOD-03',
    sub: 'Final Pitch & Technical Defense',
    title: 'Mission Control',
    icon: Rocket,
    highlight: false,
    description:
      'Present your proposed engineering solution to the panel with clear technical explanations and justifications.',
    tags: ['Technical Pitch', 'Justifications', 'Jury Defense']
  }
];

export default function AeronexLanding({ event }) {
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const jury = event?.juryMembers?.[0];
  const lead = event?.customContacts?.studentLeads?.[0];

  useEffect(() => {
    document.title = 'AERONEX — Beyond Limit, Beyond Atmosphere';
    if (!document.getElementById('aeronex-pro-fonts')) {
      const link = document.createElement('link');
      link.id = 'aeronex-pro-fonts';
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Rajdhani:wght@500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap';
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
      className="relative min-h-screen bg-[#FAF9FD] text-[#101027] antialiased overflow-x-clip"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* 1. MINIMALIST AEROSPACE NAVIGATION BAR */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
            ? 'bg-white/92 backdrop-blur-md shadow-sm border-b border-[#DDAF32]/50 py-2.5'
            : 'bg-white/80 backdrop-blur-sm border-b border-[#DDAF32]/35 py-3.5'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link to="/" aria-label="Go to Home page" className="flex items-center gap-3 shrink-0 group">
            <img
              src={asemicShortLogo}
              alt="ASEMIC 2K27"
              className="h-9 sm:h-10 w-auto object-contain"
            />
            <div className="hidden sm:block leading-tight border-l border-[#C6C8D1] pl-3">
              <span
                className="block text-sm font-bold tracking-[0.16em] text-[#101027]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                AERONEX
              </span>
              <span
                className="block text-[10px] tracking-[0.2em] uppercase text-[#6425D9] font-semibold"
                style={{ fontFamily: "'Rajdhani', sans-serif" }}
              >
                Aerospace Challenge
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                className="relative px-3.5 py-1.5 text-xs font-semibold tracking-[0.06em] uppercase text-[#626273] hover:text-[#30105F] transition-colors group"
              >
                {link.name}
                <span className="absolute left-3.5 right-3.5 bottom-0.5 h-[1.5px] bg-[#6425D9] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {event.googleFormUrl ? (
              <a
                href={event.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#30105F] hover:bg-[#6425D9] text-white text-xs font-semibold tracking-[0.08em] uppercase border border-[#C6C8D1]/40 transition-colors"
              >
                <span>Register</span>
              </a>
            ) : (
              <span
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#F1F1F5] border border-[#C6C8D1] text-[#30105F] text-[11px] font-semibold tracking-[0.14em] uppercase"
                style={{ fontFamily: "'Rajdhani', sans-serif" }}
              >
                REG • SOON
              </span>
            )}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 rounded-md text-[#101027] hover:bg-[#F1F1F5]"
              aria-label="Toggle navigation"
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
              className="lg:hidden bg-white border-t border-[#C6C8D1]/70 px-4 py-3 space-y-1 overflow-hidden shadow-md"
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                  className="block px-3 py-2 rounded-md text-xs font-semibold uppercase tracking-[0.08em] text-[#101027] hover:bg-[#F1F1F5] hover:text-[#6425D9]"
                >
                  {link.name}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. HERO SECTION — PRECISION AEROSPACE EXPERIENCE */}
      <section
        id="aero-hero"
        className="relative pt-24 pb-24 lg:pt-28 lg:pb-28 bg-gradient-to-b from-white via-[#FAF9FD] to-[#F1F1F5] overflow-hidden border-b border-[#DDAF32]/50"
      >
        {/* Subtle Engineering Grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(48,16,95,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(48,16,95,0.045) 1px, transparent 1px)',
            backgroundSize: '48px 48px'
          }}
        />

        {/* Soft Purple Atmospheric Glow */}
        <div
          aria-hidden="true"
          className="absolute -top-20 right-[-8%] w-[520px] h-[520px] rounded-full bg-[#6425D9]/[0.07] blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-[-6%] w-[420px] h-[420px] rounded-full bg-[#941EFF]/[0.05] blur-3xl pointer-events-none"
        />

        {/* Precision 3-View Aircraft CAD Blueprint Background (Top, Front, Side + Scale Bar) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 520"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.14]"
        >
          {/* Left: Top Planform View */}
          <g transform="translate(105, 50) scale(0.92)" stroke="#30105F" strokeWidth="1.2" strokeLinejoin="round">
            {/* Fuselage */}
            <path d="M40 215 C90 198, 430 198, 520 215 C430 232, 90 232, 40 215 Z" fill="rgba(100,37,217,0.04)" />
            {/* Main swept wings */}
            <path d="M295 200 L185 35 L215 35 L350 200" />
            <path d="M295 230 L185 395 L215 395 L350 230" />
            {/* Wing flaps / spars */}
            <line x1="205" y1="65" x2="315" y2="200" strokeWidth="0.7" strokeDasharray="4 4" stroke="#6425D9" />
            <line x1="205" y1="365" x2="315" y2="230" strokeWidth="0.7" strokeDasharray="4 4" stroke="#6425D9" />
            {/* Engines */}
            <rect x="305" y="135" width="42" height="18" rx="4" />
            <rect x="305" y="277" width="42" height="18" rx="4" />
            {/* Horizontal stabilizer */}
            <path d="M98 205 L45 142 L68 142 L132 203" />
            <path d="M98 225 L45 288 L68 288 L132 227" />
            {/* Center axis */}
            <line x1="20" y1="215" x2="545" y2="215" stroke="#DDAF32" strokeWidth="0.8" strokeDasharray="8 5" />
          </g>

          {/* Top-Right: Front Head-On View */}
          <g transform="translate(880, 42) scale(0.9)" stroke="#30105F" strokeWidth="1.2" strokeLinejoin="round">
            {/* Vertical tail */}
            <path d="M210 15 L214 95 L206 95 Z" />
            {/* Wings */}
            <path d="M188 106 L25 94 L188 114 M232 106 L395 94 L232 114" />
            {/* Horizontal stabilizers */}
            <path d="M192 94 L132 90 M228 94 L288 90" />
            {/* Fuselage cross-section */}
            <circle cx="210" cy="110" r="22" fill="rgba(100,37,217,0.04)" />
            <circle cx="210" cy="114" r="10" stroke="#6425D9" strokeWidth="0.9" />
            {/* Engines */}
            <circle cx="148" cy="126" r="11" />
            <circle cx="148" cy="126" r="6" stroke="#6425D9" strokeWidth="0.8" />
            <circle cx="272" cy="126" r="11" />
            <circle cx="272" cy="126" r="6" stroke="#6425D9" strokeWidth="0.8" />
            {/* Landing gear */}
            <line x1="210" y1="132" x2="210" y2="146" />
            <circle cx="210" cy="148" r="3" />
            <line x1="178" y1="126" x2="178" y2="146" />
            <circle cx="175" cy="148" r="3" />
            <circle cx="181" cy="148" r="3" />
            <line x1="242" y1="126" x2="242" y2="146" />
            <circle cx="239" cy="148" r="3" />
            <circle cx="245" cy="148" r="3" />
          </g>

          {/* Scale Bar (Middle-Right) */}
          <g transform="translate(940, 248)">
            <rect x="0" y="0" width="260" height="8" stroke="#30105F" strokeWidth="0.9" fill="none" />
            <rect x="0" y="0" width="20" height="8" fill="#6425D9" />
            <rect x="40" y="0" width="20" height="8" fill="#6425D9" />
            <rect x="80" y="0" width="20" height="8" fill="#DDAF32" />
            <rect x="120" y="0" width="60" height="8" fill="#6425D9" opacity="0.5" />
          </g>

          {/* Bottom-Right: Side Profile View */}
          <g transform="translate(800, 315) scale(0.92)" stroke="#30105F" strokeWidth="1.2" strokeLinejoin="round">
            {/* Fuselage */}
            <path d="M25 110 C45 88, 120 82, 415 82 L505 88 C520 96, 515 118, 465 124 L65 124 C35 124, 22 118, 25 110 Z" fill="rgba(100,37,217,0.04)" />
            {/* Vertical tail fin */}
            <path d="M435 83 L500 18 L528 18 L485 88" />
            {/* Wing profile */}
            <path d="M180 112 L345 104 L285 118 Z" />
            {/* Engine nacelle */}
            <rect x="168" y="118" width="54" height="22" rx="4" />
            {/* Landing gear */}
            <line x1="65" y1="124" x2="65" y2="144" />
            <circle cx="65" cy="146" r="5" />
            <line x1="265" y1="124" x2="265" y2="144" />
            <circle cx="258" cy="146" r="6" />
            <circle cx="272" cy="146" r="6" />
            {/* Windows dashed line */}
            <line x1="95" y1="98" x2="385" y2="98" stroke="#6425D9" strokeWidth="2.5" strokeDasharray="3 7" />
          </g>
        </svg>

        {/* Flight Trajectory Arc */}
        <svg
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 w-full h-36 pointer-events-none opacity-45"
          viewBox="0 0 1440 160"
          fill="none"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M0 148 Q 480 120, 880 56 T 1440 10"
            stroke="#DDAF32"
            strokeWidth="1.6"
            strokeDasharray="6 6"
            initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
          <path
            d="M0 155 Q 520 138, 960 92 T 1440 48"
            stroke="#6425D9"
            strokeWidth="1.2"
          />
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Endless Scrolling Institutional Partner Strip */}
          <div className="mb-10 bg-white/95 rounded-xl border border-[#C6C8D1] shadow-sm px-2 sm:px-4 py-2.5 sm:py-3 overflow-hidden relative">
            <div className="absolute top-0 bottom-0 left-0 w-8 sm:w-14 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
            <div className="absolute top-0 bottom-0 right-0 w-8 sm:w-14 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
            <div className="flex w-max animate-marquee pause-marquee">
              {[0, 1].map((dupIdx) => (
                <div
                  key={dupIdx}
                  className="flex items-center gap-6 sm:gap-10 pr-6 sm:pr-10 shrink-0"
                >
                  {heroPartnerLogos.map((logo, idx) => (
                    <img
                      key={`${dupIdx}-${logo.alt}-${idx}`}
                      src={logo.src}
                      alt={logo.alt}
                      className="h-8 sm:h-10 lg:h-11 w-auto object-contain shrink-0"
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="max-w-3xl mx-auto text-center flex flex-col items-center space-y-5"
          >
            {/* Technical Coordinate Eyebrow */}
            <div
              className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded bg-white border border-[#DDAF32]/70 text-[11px] font-bold tracking-[0.22em] uppercase text-[#30105F] shadow-sm"
              style={{ fontFamily: "'Rajdhani', sans-serif" }}
            >
              <Plane className="w-3.5 h-3.5 text-[#C5A66A]" />
              <span>IEEE ComSoc × Aerospace Engineering</span>
              <span className="hidden sm:inline text-[#DDAF32]">|</span>
              <span className="hidden sm:inline text-[#626273]">SB-64691</span>
            </div>

            {/* Original Prominent AERONEX Logo */}
            <div className="flex items-center justify-center w-full py-2">
              <img
                src={aeronexLogo}
                alt="AERONEX logo"
                className="h-28 sm:h-36 lg:h-48 w-auto max-w-full object-contain drop-shadow-[0_10px_24px_rgba(48,16,95,0.2)]"
              />
            </div>

            <p
              className="text-lg sm:text-2xl font-bold tracking-[0.06em] text-[#101027]"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Beyond <span className="text-[#6425D9]">Limit</span>, Beyond{' '}
              <span className="text-[#941EFF]">Atmosphere</span>.
            </p>

            <p className="text-sm sm:text-base text-[#626273] leading-relaxed max-w-2xl">
              An aerospace challenge testing analytical thinking, problem-solving, and technical
              knowledge across three mission rounds — Mission Alert, Black Box, and Mission Control.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => scrollTo('#aero-rounds')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md bg-[#30105F] hover:bg-[#6425D9] text-white font-semibold text-xs sm:text-sm tracking-[0.06em] uppercase border border-[#C6C8D1]/40 shadow-md transition-colors"
              >
                <span>Explore Mission Rounds</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {event.googleFormUrl ? (
                <a
                  href={event.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md bg-white hover:bg-[#F1F1F5] border border-[#C6C8D1] text-[#101027] font-semibold text-xs sm:text-sm tracking-[0.06em] uppercase transition-colors"
                >
                  <span>Register Your Team</span>
                </a>
              ) : (
                <span className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md bg-white border border-[#C6C8D1] text-[#30105F] font-semibold text-xs sm:text-sm tracking-[0.06em] uppercase">
                  Registration Opens Soon
                </span>
              )}
            </div>

            {/* Subtle Telemetry Metadata Strip */}
            <div
              className="hidden sm:flex items-center gap-6 pt-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#626273]"
              style={{ fontFamily: "'Rajdhani', sans-serif" }}
            >
              <span>12.8698° N</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#DDAF32]" />
              <span>80.2184° E</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#DDAF32]" />
              <span>OFFLINE • JEC</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. FLOATING PRECISION EVENT INFO STRIP */}
      <section className="relative z-20 -mt-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            { code: 'FLT-DATE', img: eventDateImg, value: '20 JANUARY 2026', label: 'Year TBC' },
            { code: 'UTC+05:30', img: eventScheduleImg, value: '8:30 AM – 2:00 PM', label: 'Event Window' },
            { code: 'ENTRY FEE', img: registrationFeeImg, value: '₹100 / ₹150', label: 'IEEE / Non-IEEE' },
            { code: 'SQUAD', img: challengeOverviewImg, value: '2–3 MEMBERS', label: 'Max 15 Teams' }
          ].map((item) => (
            <div
              key={item.code}
              className="relative overflow-hidden p-4 sm:p-5 rounded-lg bg-white border border-[#C5A66A]/60 shadow-sm hover:border-[#DDAF32] transition-colors flex items-start gap-3"
            >
              <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#30105F] via-[#DDAF32] to-[#6425D9]" />
              <div className="w-10 h-10 rounded-md bg-[#F1F1F5] border border-[#C6C8D1]/60 overflow-hidden flex items-center justify-center shrink-0 p-0.5">
                <img src={item.img} alt={item.label} className="w-full h-full object-contain mix-blend-multiply" />
              </div>
              <div className="min-w-0">
                <span
                  className="block text-[10px] font-bold tracking-[0.2em] uppercase text-[#6425D9]"
                  style={{ fontFamily: "'Rajdhani', sans-serif" }}
                >
                  {item.code}
                </span>
                <span
                  className="block text-sm sm:text-[15px] font-bold text-[#101027] leading-tight mt-0.5"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {item.value}
                </span>
                <span className="block text-[11px] text-[#626273] mt-0.5 truncate">
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. ABOUT AERONEX — ENGINEERING BRIEFING PANEL */}
      <section id="aero-about" className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-[#FAF9FD] border border-[#C5A66A]/60 overflow-hidden shadow-sm">
            <div className="h-[3px] bg-gradient-to-r from-[#30105F] via-[#DDAF32] to-[#941EFF]" />

            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center space-y-4 lg:border-r border-[#C6C8D1]">
                <div className="flex items-center gap-2.5">
                  <span className="h-[1.5px] w-7 bg-[#6425D9]" />
                  <span
                    className="text-xs font-bold tracking-[0.22em] uppercase text-[#6425D9]"
                    style={{ fontFamily: "'Rajdhani', sans-serif" }}
                  >
                    Mission Briefing • About AERONEX
                  </span>
                </div>

                <h2
                  className="text-2xl sm:text-3xl font-bold text-[#101027] leading-tight tracking-tight"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Analyse the Crisis.{' '}
                  <span className="text-[#6425D9]">Engineer the Solution.</span>
                </h2>

                <p className="text-sm sm:text-[15px] text-[#626273] leading-relaxed pl-4 border-l-2 border-[#DDAF32]">
                  {event.shortDescription}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {['UG • All Departments', '3 Mission Rounds', 'Aerospace Focus'].map((chip) => (
                    <span
                      key={chip}
                      className="px-3 py-1 rounded bg-white border border-[#C6C8D1] text-[11px] font-semibold tracking-[0.06em] uppercase text-[#30105F]"
                      style={{ fontFamily: "'Rajdhani', sans-serif" }}
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-2 gap-px bg-[#C6C8D1] border-t lg:border-t-0 border-[#C6C8D1]">
                {featureBlocks.map((fb) => {
                  const Icon = fb.icon;
                  return (
                    <div
                      key={fb.code}
                      className="group bg-white hover:bg-[#FAF9FD] transition-colors p-5 sm:p-7 flex flex-col justify-between gap-4"
                    >
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded-md bg-[#F1F1F5] border border-[#C6C8D1]/80 text-[#30105F] group-hover:bg-[#30105F] group-hover:text-white transition-colors flex items-center justify-center">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span
                          className="text-[11px] font-bold tracking-[0.18em] text-[#6425D9]"
                          style={{ fontFamily: "'Rajdhani', sans-serif" }}
                        >
                          {fb.code}
                        </span>
                      </div>
                      <div>
                        <h3
                          className="text-sm sm:text-base font-bold text-[#101027] leading-snug"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {fb.title}
                        </h3>
                        <p className="text-xs text-[#626273] mt-1">{fb.sub}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. THE THREE ROUNDS — AEROSPACE MISSION MODULES */}
      <section id="aero-rounds" className="py-16 bg-[#F1F1F5] border-y border-[#C6C8D1]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="w-11 h-11 rounded-md bg-white p-1 mx-auto mb-2.5 flex items-center justify-center border border-[#C6C8D1]">
              <img
                src={challengeOverviewImg}
                alt="The Three Rounds"
                className="w-full h-full object-contain mix-blend-multiply"
              />
            </div>
            <span
              className="inline-block px-3 py-0.5 rounded bg-white border border-[#C6C8D1] text-[11px] font-bold tracking-[0.22em] uppercase text-[#6425D9]"
              style={{ fontFamily: "'Rajdhani', sans-serif" }}
            >
              Mission Modules • 03 Stages
            </span>
            <h2
              className="text-2xl sm:text-4xl font-bold text-[#101027] mt-2 tracking-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Alert. Decode. Command.
            </h2>
          </div>

          <div className="relative">
            {/* Horizontal dashed flight-path track (desktop) */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-7 left-[16%] right-[16%] border-t-[1.5px] border-dashed border-[#DDAF32]/80 z-0"
            />
            {/* Vertical dashed flight-path track (mobile) */}
            <div
              aria-hidden="true"
              className="lg:hidden absolute left-7 top-7 bottom-7 border-l-[1.5px] border-dashed border-[#DDAF32]/80 z-0"
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8 relative z-10">
              {rounds.map((r, idx) => {
                const Icon = r.icon;
                return (
                  <motion.div
                    key={r.num}
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : idx * 0.08 }}
                    className="group flex flex-row lg:flex-col items-start lg:items-center gap-4 lg:gap-5"
                  >
                    {/* Precision Mission Node */}
                    <div
                      className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 border-2 transition-transform group-hover:scale-105 ${r.highlight
                          ? 'bg-[#30105F] border-[#FFD76A] text-[#FFD76A] shadow-lg'
                          : 'bg-white border-[#DDAF32] text-[#101027] shadow-sm'
                        }`}
                    >
                      <span
                        className="text-sm font-bold tracking-[0.12em]"
                        style={{ fontFamily: "'Rajdhani', sans-serif" }}
                      >
                        {r.num}
                      </span>
                    </div>

                    {/* Mission Module Card */}
                    <div
                      className={`flex-1 w-full rounded-xl p-6 border text-left lg:text-center transition-all ${r.highlight
                          ? 'bg-[#101027] text-white border-[#DDAF32]/80 shadow-xl'
                          : 'bg-white text-[#101027] border-[#C5A66A]/50 hover:border-[#DDAF32] shadow-sm'
                        }`}
                    >
                      <div
                        className={`inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.2em] uppercase mb-2 ${r.highlight ? 'text-[#C4B5FD]' : 'text-[#6425D9]'
                          }`}
                        style={{ fontFamily: "'Rajdhani', sans-serif" }}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{r.code} • {r.sub}</span>
                      </div>

                      <h3
                        className={`text-xl font-bold tracking-tight mb-2 ${r.highlight ? 'text-white' : 'text-[#101027]'
                          }`}
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {r.title}
                      </h3>

                      <p
                        className={`text-xs sm:text-sm leading-relaxed mb-4 ${r.highlight ? 'text-slate-300' : 'text-[#626273]'
                          }`}
                      >
                        {r.description}
                      </p>

                      <div
                        className={`flex flex-wrap lg:justify-center gap-1.5 pt-3 border-t ${r.highlight ? 'border-white/15' : 'border-[#F1F1F5]'
                          }`}
                      >
                        {r.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`px-2.5 py-0.5 rounded text-[10px] font-semibold tracking-[0.06em] uppercase ${r.highlight
                                ? 'bg-white/10 border border-white/15 text-slate-100'
                                : 'bg-[#F1F1F5] border border-[#C6C8D1]/70 text-[#30105F]'
                              }`}
                            style={{ fontFamily: "'Rajdhani', sans-serif" }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5.5 EVENT AGENDA — FLIGHT SCHEDULE */}
      {event?.agenda?.length > 0 && (
        <section id="aero-agenda" className="py-12 bg-white border-b border-[#C6C8D1]/80">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-7">
              <div className="w-10 h-10 rounded-md bg-[#F1F1F5] p-1 mx-auto mb-2 flex items-center justify-center border border-[#C6C8D1]/70">
                <img
                  src={eventScheduleImg}
                  alt="Event Agenda"
                  className="w-full h-full object-contain mix-blend-multiply"
                />
              </div>
              <span
                className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#6425D9]"
                style={{ fontFamily: "'Rajdhani', sans-serif" }}
              >
                Flight Schedule • Timeline
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold text-[#101027] mt-1 tracking-tight"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Event Agenda
              </h2>
            </div>

            <div className="rounded-xl overflow-hidden border border-[#C5A66A]/65 shadow-sm bg-white">
              <div className="h-[3px] bg-gradient-to-r from-[#30105F] via-[#DDAF32] to-[#941EFF]" />
              <div className="divide-y divide-[#E5E7EB]">
                {event.agenda.map((row, idx) => (
                  <div
                    key={`${row.time}-${idx}`}
                    className={`flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6 px-5 py-3.5 transition-colors hover:bg-[#FAF9FD] ${idx % 2 === 1 ? 'bg-[#FAF9FD]/70' : 'bg-white'
                      }`}
                  >
                    <div
                      className="sm:w-48 shrink-0 text-xs sm:text-sm font-bold tracking-[0.06em] text-[#6425D9] flex items-center gap-2"
                      style={{ fontFamily: "'Rajdhani', sans-serif" }}
                    >
                      <span className="w-5 h-5 rounded bg-[#30105F] text-[#FFD76A] text-[10px] font-bold flex items-center justify-center shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{row.time}</span>
                    </div>
                    <div className="text-sm font-medium text-[#101027] pl-7 sm:pl-0">
                      {row.session}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 6. RULES & EVALUATION CRITERIA */}
      <section className="py-12 bg-[#FAF9FD] border-b border-[#C6C8D1]/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Rules & Requirements */}
          <div className="lg:col-span-7 rounded-xl bg-white border border-[#C5A66A]/65 shadow-sm overflow-hidden">
            <div className="h-[3px] bg-gradient-to-r from-[#30105F] via-[#DDAF32] to-[#941EFF]" />
            <div className="p-5 sm:p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-md bg-[#F1F1F5] p-0.5 shrink-0 flex items-center justify-center border border-[#C6C8D1]/70">
                  <img src={rulesRegImg} alt="Rules & Requirements" className="w-full h-full object-contain mix-blend-multiply" />
                </div>
                <div>
                  <span
                    className="block text-[10px] font-bold tracking-[0.2em] uppercase text-[#6425D9]"
                    style={{ fontFamily: "'Rajdhani', sans-serif" }}
                  >
                    DOC-01 • Official Guidelines
                  </span>
                  <h3 className="text-lg font-bold text-[#101027]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Rules &amp; Requirements
                  </h3>
                </div>
              </div>

              <ul className="space-y-2">
                {event.rules.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#353545] leading-snug">
                    <span
                      className="w-5 h-5 rounded bg-[#30105F] text-[#FFD76A] text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5"
                      style={{ fontFamily: "'Rajdhani', sans-serif" }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Evaluation Criteria */}
          <div className="lg:col-span-5 rounded-xl bg-white border border-[#C5A66A]/65 shadow-sm overflow-hidden flex flex-col">
            <div className="h-[3px] bg-gradient-to-r from-[#941EFF] via-[#DDAF32] to-[#30105F]" />
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-md bg-[#F1F1F5] p-0.5 shrink-0 flex items-center justify-center border border-[#C6C8D1]/70">
                    <img src={judgingCriteriaImg} alt="Evaluation Criteria" className="w-full h-full object-contain mix-blend-multiply" />
                  </div>
                  <div>
                    <span
                      className="block text-[10px] font-bold tracking-[0.2em] uppercase text-[#6425D9]"
                      style={{ fontFamily: "'Rajdhani', sans-serif" }}
                    >
                      DOC-02 • Judging
                    </span>
                    <h3 className="text-lg font-bold text-[#101027]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      Evaluation Criteria
                    </h3>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { label: 'Problem identification', marks: 15 },
                    { label: 'Technical analysis', marks: 25 },
                    { label: 'Root cause identification', marks: 15 },
                    { label: 'Innovation and feasibility', marks: 20 },
                    { label: 'Presentation skills', marks: 15 },
                    { label: 'Jury interaction', marks: 10 }
                  ].map((c) => (
                    <div key={c.label} className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-semibold text-[#101027]">
                        <span>{c.label}</span>
                        <span
                          className="text-[#6425D9] font-bold tracking-wide"
                          style={{ fontFamily: "'Rajdhani', sans-serif" }}
                        >
                          {c.marks}
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-[#F1F1F5] overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#30105F] via-[#6425D9] to-[#DDAF32] rounded-full"
                          style={{ width: `${c.marks * 3.5}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-[#E5E7EB] flex items-center justify-between">
                <span
                  className="text-xs font-bold tracking-[0.18em] uppercase text-[#30105F]"
                  style={{ fontFamily: "'Rajdhani', sans-serif" }}
                >
                  Total Marks
                </span>
                <span
                  className="px-3 py-1 rounded bg-[#30105F] text-[#FFD76A] text-sm font-bold tracking-wider"
                  style={{ fontFamily: "'Rajdhani', sans-serif" }}
                >
                  100
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. INDUSTRY JURY — PRECISION PROFILE PANEL */}
      <section id="aero-jury" className="py-14 bg-[#FAF9FD] border-b border-[#C6C8D1]/80">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span
              className="text-xs font-bold tracking-[0.22em] uppercase text-[#6425D9]"
              style={{ fontFamily: "'Rajdhani', sans-serif" }}
            >
              Evaluation Panel
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#101027] mt-1 tracking-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Meet the Industry Expert
            </h2>
          </div>

          {jury && (
            <div className="relative overflow-hidden rounded-xl bg-white border border-[#C5A66A]/65 shadow-sm flex flex-col sm:flex-row items-center">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#30105F] via-[#DDAF32] to-[#941EFF]" />
              <div className="w-full sm:w-52 bg-[#F1F1F5] shrink-0 overflow-hidden sm:self-stretch flex items-center justify-center">
                {jury.photo ? (
                  <img
                    src={jury.photo}
                    alt={jury.name}
                    className="w-full h-auto sm:h-full object-contain sm:object-cover object-top block"
                  />
                ) : (
                  <UserCheck className="w-12 h-12 text-[#6425D9]" />
                )}
              </div>
              <div className="p-6 sm:p-7 flex-1 text-center sm:text-left space-y-2">
                <span
                  className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] px-2.5 py-0.5 rounded bg-[#F1F1F5] text-[#30105F] border border-[#C6C8D1]"
                  style={{ fontFamily: "'Rajdhani', sans-serif" }}
                >
                  Industry Expert
                </span>
                <h3
                  className="text-xl sm:text-2xl font-bold text-[#101027] tracking-tight"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {jury.name}
                </h3>
                <p className="text-sm font-semibold text-[#6425D9]">
                  {jury.designation} • {jury.organization}
                </p>
                {jury.linkedin && (
                  <div className="pt-2">
                    <a
                      href={jury.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0A66C2] hover:bg-[#004182] text-white text-xs font-semibold transition-colors"
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                      <span>LinkedIn Profile</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 8. WINNER PRIZE — AEROSPACE AWARD BANNER */}
      <section id="aero-awards" className="py-10 bg-white border-b border-[#C6C8D1]/80">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#101027] via-[#2A1058] to-[#30105F] border border-[#DDAF32]/75 shadow-[0_12px_36px_rgba(48,16,95,0.22)]">
            <div className="h-[3px] bg-gradient-to-r from-[#DDAF32] via-[#FFD76A] to-[#DDAF32]" />
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-white p-1.5 border border-[#DDAF32]/80 shadow-md shrink-0 flex items-center justify-center">
                  <img src={prizeImg} alt="Winner Prize" className="w-full h-full object-contain" />
                </div>
                <div className="text-left">
                  <span
                    className="inline-block text-[10px] font-bold tracking-[0.24em] uppercase text-[#FFD76A]"
                    style={{ fontFamily: "'Rajdhani', sans-serif" }}
                  >
                    Grand Winner • Cash Prize
                  </span>
                  <h2
                    className="text-lg sm:text-xl font-bold text-white leading-tight mt-0.5"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Winner Award
                  </h2>
                  <p className="text-[11px] text-slate-300 mt-0.5">
                    Runner-up prize details to be confirmed.
                  </p>
                </div>
              </div>

              <div className="px-5 py-2.5 rounded-xl bg-[#FFD76A]/15 border border-[#FFD76A]/60 text-center shrink-0">
                <span
                  className="block text-[9px] font-bold tracking-[0.22em] uppercase text-[#FFD76A]"
                  style={{ fontFamily: "'Rajdhani', sans-serif" }}
                >
                  Prize Amount
                </span>
                <span
                  className="block text-2xl sm:text-3xl font-bold text-[#FFD76A] leading-tight"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  ₹1,000
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. STUDENT EVENT COORDINATOR — COMPACT */}
      {lead && (
        <section className="py-9 bg-[#FAF9FD] border-b border-[#C6C8D1]/80">
          <div className="max-w-md mx-auto px-4 sm:px-6">
            <div className="text-center mb-4">
              <span
                className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#6425D9]"
                style={{ fontFamily: "'Rajdhani', sans-serif" }}
              >
                Flight Control • Point of Contact
              </span>
              <h2
                className="text-xl font-bold text-[#101027] mt-0.5"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Event Coordinator
              </h2>
            </div>

            <div className="rounded-xl bg-white border border-[#C5A66A]/60 p-4 sm:p-5 flex items-center gap-4 sm:gap-5 shadow-sm">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-[#F1F1F5] border border-[#C5A66A]/40 text-[#30105F] font-bold text-lg flex items-center justify-center shrink-0 overflow-hidden">
                {lead.photo ? (
                  <img
                    src={lead.photo}
                    alt={lead.name}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <span style={{ fontFamily: "'Space Grotesk', sans-serif" }}>DS</span>
                )}
              </div>
              <div className="flex-1 min-w-0 space-y-1">
                <span
                  className="inline-block text-[9px] font-bold uppercase tracking-[0.18em] px-2 py-0.5 rounded bg-[#F1F1F5] text-[#30105F] border border-[#C6C8D1]/70"
                  style={{ fontFamily: "'Rajdhani', sans-serif" }}
                >
                  Student Event Lead • AIML
                </span>
                <h3
                  className="text-base font-bold text-[#101027] leading-tight"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {lead.name}
                </h3>
                <div className="flex flex-col gap-0.5 pt-0.5 text-xs text-[#626273]">
                  <a
                    href={`tel:${lead.phone}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#6425D9] transition-colors font-medium"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#6425D9] shrink-0" />
                    <span>{lead.phone}</span>
                  </a>
                  <a
                    href={`mailto:${lead.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#6425D9] transition-colors font-medium truncate"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#6425D9] shrink-0" />
                    <span className="truncate">{lead.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 10. IEEE SOCIETIES ENDLESS HORIZONTAL MARQUEE */}
      <section className="py-8 bg-white border-b border-[#C6C8D1]/80 overflow-hidden">
        <div className="relative w-full py-2 overflow-hidden">
          <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <div className="flex w-max animate-marquee pause-marquee">
            {[0, 1].map((dupIdx) => (
              <div key={dupIdx} className="flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8 shrink-0">
                {societyLogos.map((soc, idx) => (
                  <div
                    key={`${dupIdx}-${soc.alt}-${idx}`}
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white border border-[#DDAF32]/55 shadow-sm flex items-center justify-center p-3 shrink-0"
                  >
                    <img src={soc.src} alt={soc.alt} className="w-full h-full object-contain" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. DEEP NAVY / AEROSPACE PURPLE FOOTER */}
      <footer id="aero-contact" className="bg-gradient-to-r from-[#101027] via-[#1C1440] to-[#30105F] text-slate-300 pt-14 pb-10 border-t-2 border-[#DDAF32]/65">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={aeronexLogo}
                alt="AERONEX"
                className="h-10 w-auto object-contain"
              />
              <div>
                <h3
                  className="text-lg font-bold text-white tracking-[0.14em]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  AERONEX
                </h3>
                <p
                  className="text-[11px] uppercase tracking-[0.18em] text-[#C4B5FD]"
                  style={{ fontFamily: "'Rajdhani', sans-serif" }}
                >
                  Beyond limit, Beyond atmosphere
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-300 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#C4B5FD]" /> 20 January 2026 • 8:30 AM – 2:00 PM (IST)
            </p>
            <p className="text-xs text-slate-300 flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#C4B5FD]" /> Deadline: 19 January 2026
            </p>
            <p className="text-xs text-slate-300 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#C4B5FD]" /> IEEE Classroom, Bank Building (Offline)
            </p>
            <p className="text-xs text-slate-300 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#C4B5FD]" /> IEEE ComSoc &amp; Department of Aerospace Engineering
            </p>
          </div>

          <div>
            <h4
              className="text-xs font-bold uppercase tracking-[0.22em] text-white mb-4"
              style={{ fontFamily: "'Rajdhani', sans-serif" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-white/15 text-center text-[11px] text-slate-400">
          © AERONEX • IEEE ComSoc Student Chapter, Jeppiaar Engineering College (SB Code: 64691)
        </div>
      </footer>
    </div>
  );
}
