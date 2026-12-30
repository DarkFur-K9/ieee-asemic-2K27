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
  Sparkles,
  Building2,
  Clock,
  GraduationCap,
  School,
  UserCheck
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
import itophosLogo from '../assets/events/itophos.png';
import itLogo from '../assets/itophos/it_logo.png';
import saravananImg from '../assets/itophos/saravanan.jpg';
import asemicShortLogo from '../assets/asemic_short_logo.png';
import eventDateImg from '../assets/revanta/event_date_and_time.jpg';
import registrationFeeImg from '../assets/revanta/registration_fee.jpg';
import challengeOverviewImg from '../assets/revanta/challenge_overview.jpg';
import eventScheduleImg from '../assets/revanta/event_schedule_and_rounds.jpg';
import rulesRegImg from '../assets/revanta/rules_and_regulation.jpg';

const heroPartnerLogos = [
  { src: jecLogo, alt: 'Jeppiaar Engineering College' },
  { src: ieeeLogo, alt: 'IEEE' },
  { src: photonicLogo, alt: 'IEEE Photonics Society' },
  { src: itLogo, alt: 'Department of Information Technology' },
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
  { name: 'Home', href: '#ito-hero' },
  { name: 'Tracks', href: '#ito-tracks' },
  { name: 'Agenda', href: '#ito-agenda' },
  { name: 'Rules', href: '#ito-rules' },
  { name: 'Jury', href: '#ito-jury' },
  { name: 'Contact', href: '#ito-contact' }
];

const tracksData = {
  college: {
    id: 'college',
    badge: 'Track 01 • College (UG & PG)',
    title: 'LIGHT TO TECH',
    subtitle: 'Transforming Photonics into Technology',
    eligibility: 'UG & PG — ECE, CSE, IT, EEE, AI & DS, AIML, Physics & related',
    fee: '₹100 (IEEE) | ₹150 (Non-IEEE)',
    venue: 'Chamber 3 (Offline)',
    prize: 'Winner: Cash Prize, Medals & Certificate',
    runnerPrize: 'Runner-up: Medals & Certificate',
    description:
      'A team-based innovation challenge where participants build working IT/digital solutions (software, web apps, data visualization, or simulations) for real-world Photonics problems.',
    flow: [
      { step: '01', title: 'Problem Allocation', desc: 'Receive a Photonics-related problem statement.' },
      { step: '02', title: 'Solution Development', desc: 'Build an offline IT/digital prototype or simulation.' },
      { step: '03', title: 'PPT Presentation', desc: 'Max 7 min covering problem, solution & tech.' },
      { step: '04', title: 'Digital Demonstration', desc: '5 min live offline demo + 2 min Jury Q&A.' }
    ],
    rules: [
      'Solution must address the given Photonics problem primarily using IT/digital implementation; hardware is optional.',
      'A functional digital prototype, simulation, or software demonstration is mandatory.',
      'Prototype must work completely offline (no internet available; store all files locally).',
      'Presentation: max 7 min | Demo: 5 min | Q&A: 2 min. Backup demo video allowed.',
      'Disclose any permitted AI-tool usage and explain the implementation.',
      "Judges' decision will be final."
    ]
  },
  school: {
    id: 'school',
    badge: 'Track 02 • School (Classes 11 & 12)',
    title: 'LYTE BYTE',
    subtitle: 'Code. Decode. Illuminate.',
    eligibility: 'Open to School Students',
    fee: 'FREE Entry',
    venue: 'IT Lab (Offline)',
    prize: 'Winner & Runner-up: Medals & Certificates',
    runnerPrize: null,
    description:
      'An exciting three-round challenge combining programming, basic optical concepts, and Photonics case-study reasoning — with zero elimination.',
    flow: [
      { step: '01', title: 'Round 1 — Codecracker', desc: 'Complete missing lines in programs to get the right output.' },
      { step: '02', title: 'Round 2 — Photon Detective', desc: 'Match Photonics and basic optics question cards with correct answers.' },
      { step: '03', title: 'Round 3 — Photon Case Files', desc: 'Read a Photonics case passage and answer five analytical questions.' }
    ],
    rules: [
      'Participation in all three rounds is compulsory; there is no elimination.',
      'Combined scores from all three rounds determine the overall ranking.',
      'Each round must be completed within the allotted time.',
      'Internet access and external assistance are strictly prohibited.',
      "Organisers' decision is final."
    ]
  }
};

export default function ItophosLanding({ event }) {
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTrack, setActiveTrack] = useState('college');

  const lead = event?.customContacts?.studentLeads?.[0];
  const current = tracksData[activeTrack];

  useEffect(() => {
    document.title = 'ITOPHOS — The Convergence of Light and Technology';
    if (!document.getElementById('itophos-fonts')) {
      const link = document.createElement('link');
      link.id = 'itophos-fonts';
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap';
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
      className="min-h-screen bg-[#EAF4FF] text-[#0A2540] antialiased overflow-x-clip"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* 1. CLEAN SKY-BLUE / NAVY NAVIGATION BAR */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#99C8FF] py-2.5'
            : 'bg-white/90 backdrop-blur-sm border-b border-[#CBE2FF] py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link to="/" aria-label="Go to Home page" className="flex items-center gap-3 shrink-0">
            <img src={asemicShortLogo} alt="ASEMIC 2K27" className="h-9 sm:h-10 w-auto object-contain" />
            <div className="hidden sm:block leading-tight border-l border-[#CBE2FF] pl-3">
              <span
                className="block text-sm font-bold tracking-[0.14em] text-[#0A2540]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                ITOPHOS
              </span>
              <span className="block text-[10px] tracking-[0.14em] uppercase text-[#1D6FE0] font-semibold">
                Light &amp; Technology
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
                className="px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#0F2942] hover:text-[#1D6FE0] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {event.googleFormUrl ? (
              <a
                href={event.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0A2540] hover:bg-[#1D6FE0] text-white text-xs font-bold tracking-wide transition-colors"
              >
                Register Now
              </a>
            ) : (
              <span className="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-lg bg-[#EAF4FF] border border-[#99C8FF] text-[#0A2540] text-[11px] font-semibold">
                Form Link Soon
              </span>
            )}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg text-[#0A2540] hover:bg-[#EAF4FF]"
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
              className="lg:hidden bg-white border-t border-[#CBE2FF] px-4 py-3 space-y-1 overflow-hidden shadow-md"
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                  className="block px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wide text-[#0A2540] hover:bg-[#EAF4FF] hover:text-[#1D6FE0]"
                >
                  {link.name}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. HERO SECTION — SKY BLUE / OPTICAL PRISM THEME */}
      <section
        id="ito-hero"
        className="relative pt-24 pb-24 lg:pt-28 lg:pb-28 bg-gradient-to-b from-[#CBE2FF] via-[#E6F2FF] to-[#B6D7FF] overflow-hidden border-b border-[#88BEFF]"
      >
        {/* Subtle Optical Circuit Lines */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 420"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-35"
        >
          <path d="M0 110 H160 L210 160 H360" stroke="#0D5AC4" strokeWidth="1.5" />
          <circle cx="360" cy="160" r="4" fill="#0D5AC4" />
          <path d="M0 240 H120 L170 190 H290" stroke="#0D5AC4" strokeWidth="1.2" />
          <circle cx="290" cy="190" r="3.5" fill="#0D5AC4" />
          <path d="M1440 90 H1270 L1210 150 H1080" stroke="#0D5AC4" strokeWidth="1.5" />
          <circle cx="1080" cy="150" r="4" fill="#0D5AC4" />
          <path d="M1190 40 L1260 150 L1120 150 Z" stroke="#FFFFFF" strokeWidth="2" fill="rgba(255,255,255,0.22)" />
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Endless Scrolling Institutional Partner Strip */}
          <div className="mb-10 bg-white/95 rounded-2xl border border-[#99C8FF] shadow-sm px-2 sm:px-4 py-2.5 sm:py-3 overflow-hidden relative">
            <div className="absolute top-0 bottom-0 left-0 w-8 sm:w-14 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
            <div className="absolute top-0 bottom-0 right-0 w-8 sm:w-14 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
            <div className="flex w-max animate-marquee pause-marquee">
              {[0, 1].map((dupIdx) => (
                <div key={dupIdx} className="flex items-center gap-6 sm:gap-10 pr-6 sm:pr-10 shrink-0">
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
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center flex flex-col items-center space-y-5"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 border border-[#7AB5FF] text-[11px] font-bold tracking-[0.18em] uppercase text-[#0A2540] shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#1D6FE0]" />
              IEEE Photonics Society × Dept. of IT
            </span>

            <div className="flex items-center justify-center w-full py-2">
              <img
                src={itophosLogo}
                alt="ITOPHOS logo"
                className="h-28 sm:h-36 lg:h-44 w-auto max-w-full object-contain rounded-2xl shadow-lg border border-white/80"
              />
            </div>

            <p
              className="text-lg sm:text-2xl font-bold text-[#0A2540] tracking-wide"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              The Convergence of <span className="text-[#0D5AC4]">Light</span> and{' '}
              <span className="text-[#0A2540]">Technology</span>
            </p>

            <p className="text-sm sm:text-base text-[#0F2942]/85 leading-relaxed max-w-2xl">
              Two parallel offline challenges connecting Photonics and Information Technology —
              <strong> LIGHT TO TECH</strong> (UG &amp; PG) and <strong>LYTE BYTE</strong> (Classes 11 &amp; 12).
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 w-full sm:w-auto">
              {event.googleFormUrl && (
                <a
                  href={event.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#0A2540] hover:bg-[#1D6FE0] text-white font-semibold text-sm shadow-md transition-colors"
                >
                  <span>Register Now</span>
                </a>
              )}
              <button
                type="button"
                onClick={() => scrollTo('#ito-tracks')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/95 border border-[#7AB5FF] text-[#0A2540] hover:bg-[#EAF4FF] font-semibold text-sm shadow-sm transition-colors"
              >
                <span>Explore Both Tracks</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. FLOATING INFO STRIP */}
      <section className="relative z-20 -mt-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            { img: eventDateImg, value: '20 JANUARY', label: 'Event Date (Offline)' },
            { img: eventScheduleImg, value: '9:00 AM – 3:00 PM', label: 'Event Time (IST)' },
            { img: registrationFeeImg, value: '₹100 / ₹150 | FREE', label: 'College / School' },
            { img: challengeOverviewImg, value: '2–4 MEMBERS', label: 'Team Size' }
          ].map((item) => (
            <div
              key={item.label}
              className="relative overflow-hidden p-4 sm:p-5 rounded-xl bg-white border border-[#99C8FF] shadow-md flex items-center gap-3"
            >
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0A2540] via-[#1D6FE0] to-[#64A8FF]" />
              <div className="w-10 h-10 rounded-lg bg-[#EAF4FF] border border-[#CBE2FF] overflow-hidden flex items-center justify-center shrink-0 p-0.5">
                <img src={item.img} alt={item.label} className="w-full h-full object-contain mix-blend-multiply" />
              </div>
              <div className="min-w-0">
                <span className="block text-xs sm:text-sm font-extrabold text-[#0A2540] leading-tight">
                  {item.value}
                </span>
                <span className="block text-[11px] text-[#0D5AC4] font-medium mt-0.5 truncate">
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. TWO PARALLEL TRACKS — INTERACTIVE SWITCHER */}
      <section id="ito-tracks" className="py-16 bg-gradient-to-b from-[#EAF4FF] to-[#DCEBFF] border-b border-[#99C8FF]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#0D5AC4]">
              Two Parallel Events
            </span>
            <h2
              className="text-2xl sm:text-4xl font-bold text-[#0A2540] mt-1"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Choose Your Track
            </h2>
          </div>

          <div className="flex justify-center mb-8">
            <div className="inline-flex p-1 rounded-xl bg-white border border-[#99C8FF] shadow-sm gap-1">
              <button
                type="button"
                onClick={() => setActiveTrack('college')}
                className={`inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                  activeTrack === 'college'
                    ? 'bg-[#0A2540] text-white shadow-sm'
                    : 'text-[#0F2942] hover:text-[#1D6FE0]'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span>LIGHT TO TECH (College)</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTrack('school')}
                className={`inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                  activeTrack === 'school'
                    ? 'bg-[#1D6FE0] text-white shadow-sm'
                    : 'text-[#0F2942] hover:text-[#1D6FE0]'
                }`}
              >
                <School className="w-4 h-4" />
                <span>LYTE BYTE (School)</span>
              </button>
            </div>
          </div>

          {/* Active Track Panel — Poster Navy & Sky-Blue Styling */}
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl bg-[#0A2540] text-white border-2 border-[#64A8FF] overflow-hidden shadow-xl"
          >
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <span className="inline-block px-3 py-0.5 rounded-full bg-[#64A8FF]/20 border border-[#99C8FF]/50 text-[#CBE2FF] text-[10px] font-bold uppercase tracking-widest mb-2">
                    {current.badge}
                  </span>
                  <h3
                    className="text-2xl sm:text-3xl font-bold text-white"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {current.title}
                  </h3>
                  <p className="text-sm font-semibold text-[#99C8FF] mt-0.5">{current.subtitle}</p>
                </div>

                <div className="px-4 py-2.5 rounded-xl bg-white text-[#0A2540] border border-[#99C8FF] shrink-0 text-left md:text-right">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-[#1D6FE0]">
                    Prizes
                  </span>
                  <span className="block text-xs sm:text-sm font-bold text-[#0A2540] leading-snug">{current.prize}</span>
                  {current.runnerPrize && (
                    <span className="block text-xs font-semibold text-[#0D5AC4] leading-snug mt-0.5">{current.runnerPrize}</span>
                  )}
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#EAF4FF] leading-relaxed">
                {current.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-[#64A8FF]/15 border border-[#99C8FF]/30">
                  <span className="block text-[10px] font-bold uppercase text-[#99C8FF]">Fee</span>
                  <span className="font-bold text-white">{current.fee}</span>
                </div>
                <div className="p-3 rounded-lg bg-[#64A8FF]/15 border border-[#99C8FF]/30">
                  <span className="block text-[10px] font-bold uppercase text-[#99C8FF]">Venue</span>
                  <span className="font-bold text-white">{current.venue}</span>
                </div>
                <div className="p-3 rounded-lg bg-[#64A8FF]/15 border border-[#99C8FF]/30">
                  <span className="block text-[10px] font-bold uppercase text-[#99C8FF]">Eligibility</span>
                  <span className="font-bold text-white">{current.eligibility}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Standalone Redesigned Event Flow (Outside the Box) */}
          <div className="mt-14">
            <div className="text-center mb-10">
              <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#0D5AC4]">
                {current.title} • Process Flow
              </span>
              <h3
                className="text-2xl sm:text-3xl font-bold text-[#0A2540] mt-1"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {activeTrack === 'college' ? 'From Problem to Live Demo' : 'Three Rounds. Zero Elimination.'}
              </h3>
            </div>

            <div className="relative">
              <div
                aria-hidden="true"
                className="hidden lg:block absolute top-7 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-[#0A2540] via-[#1D6FE0] to-[#64A8FF] opacity-60"
              />
              <div
                aria-hidden="true"
                className="lg:hidden absolute left-7 top-7 bottom-7 w-[2px] bg-gradient-to-b from-[#0A2540] via-[#1D6FE0] to-[#64A8FF] opacity-50"
              />

              <motion.div
                key={`${current.id}-flow`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className={`grid grid-cols-1 ${
                  current.flow.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
                } gap-8 lg:gap-6 relative z-10`}
              >
                {current.flow.map((f, idx) => (
                  <div
                    key={f.step}
                    className="flex flex-row lg:flex-col items-start lg:items-center gap-4 lg:gap-4 lg:text-center"
                  >
                    <div
                      className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 font-bold text-sm tracking-wider border-2 shadow-md ${
                        idx % 2 === 1
                          ? 'bg-[#1D6FE0] border-white text-white'
                          : 'bg-[#0A2540] border-[#64A8FF] text-white'
                      }`}
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {f.step}
                    </div>

                    <div className="pt-1 lg:pt-0 space-y-1.5">
                      <h4
                        className="text-base sm:text-lg font-bold text-[#0A2540] leading-snug"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {f.title}
                      </h4>
                      <div className="hidden lg:block w-8 h-[2px] bg-[#1D6FE0] mx-auto rounded-full" />
                      <p className="text-xs sm:text-sm text-[#0F2942]/80 leading-relaxed max-w-[240px]">
                        {f.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. AGENDA */}
      <section id="ito-agenda" className="py-12 bg-white border-b border-[#CBE2FF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-7">
            <img src={eventScheduleImg} alt="Agenda" className="w-10 h-10 rounded-lg object-contain mx-auto mb-2 mix-blend-multiply" />
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#1D6FE0]">
              Proposed Schedule
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#0A2540] mt-1"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Event Agenda
            </h2>
          </div>

          <div className="rounded-xl overflow-hidden border border-[#99C8FF] shadow-sm bg-white">
            <div className="h-[3px] bg-gradient-to-r from-[#0A2540] via-[#1D6FE0] to-[#64A8FF]" />
            <div className="divide-y divide-[#DCEBFF]">
              {event.agenda.map((row, idx) => (
                <div
                  key={`${row.time}-${idx}`}
                  className={`flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6 px-5 py-3.5 ${
                    idx % 2 === 1 ? 'bg-[#EAF4FF]/60' : 'bg-white'
                  }`}
                >
                  <div className="sm:w-48 shrink-0 text-xs font-bold text-[#0D5AC4] flex items-center gap-2">
                    <span className="w-5 h-5 rounded bg-[#0A2540] text-[#99C8FF] text-[10px] font-bold flex items-center justify-center shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{row.time}</span>
                  </div>
                  <div className="text-sm font-medium text-[#0A2540] pl-7 sm:pl-0">
                    {row.session}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. RULES FOR ACTIVE TRACK */}
      <section id="ito-rules" className="py-12 bg-[#EAF4FF] border-b border-[#CBE2FF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-white border border-[#99C8FF] p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <img src={rulesRegImg} alt="Rules" className="w-10 h-10 rounded-lg object-contain mix-blend-multiply" />
              <div>
                <span className="block text-[10px] font-bold tracking-[0.2em] uppercase text-[#1D6FE0]">
                  Rules &amp; Regulations
                </span>
                <h3 className="text-lg font-bold text-[#0A2540]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {current.title} Guidelines
                </h3>
              </div>
            </div>
            <ul className="space-y-2">
              {current.rules.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0F2942] leading-snug">
                  <span className="w-5 h-5 rounded bg-[#0A2540] text-[#99C8FF] text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. JURY — INDUSTRY EXPERT (COLLEGE EVENT ONLY) */}
      <section id="ito-jury" className="py-12 bg-white border-b border-[#CBE2FF]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-7">
            <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#1D6FE0]">
              College Track Jury • LIGHT TO TECH
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#0A2540] mt-1"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Meet the Jury
            </h2>
            <p className="text-xs text-[#0F2942]/75 mt-1.5">
              Applicable to the college event (LIGHT TO TECH) only — no jury for the school event (LYTE BYTE).
            </p>
          </div>

          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0A2540] to-[#0D5AC4] border-2 border-[#64A8FF] p-6 sm:p-7 shadow-lg text-white flex flex-col sm:flex-row items-center gap-6">
            <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-2xl bg-white/10 border-2 border-[#99C8FF]/80 overflow-hidden shrink-0 shadow-md">
              <img
                src={saravananImg}
                alt="Mr. Saravanan Gajendran BE"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="flex-1 text-center sm:text-left space-y-2">
              <span className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-0.5 rounded-full bg-white/15 text-[#CBE2FF] border border-[#99C8FF]/50">
                Industry Jury
              </span>
              <h3
                className="text-xl sm:text-2xl font-bold text-white tracking-tight"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Mr. Saravanan Gajendran BE
              </h3>
              <p className="text-sm font-semibold text-[#CBE2FF]">
                Founder &amp; CEO – Kytechservices.com
              </p>
              <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
                Startup Member – CII Chennai, TiE Chennai Member, CIIC Member, Startup &amp; First Generation Entrepreneur.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. STUDENT EVENT COORDINATOR — WITH PHOTO */}
      {lead && (
        <section className="py-10 bg-[#EAF4FF] border-b border-[#CBE2FF]">
          <div className="max-w-md mx-auto px-4 sm:px-6">
            <div className="text-center mb-4">
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#1D6FE0]">
                Student Coordinator
              </span>
              <h2 className="text-xl font-bold text-[#0A2540] mt-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Event Chair
              </h2>
            </div>

            <div className="rounded-xl bg-white border border-[#99C8FF] p-4 sm:p-5 flex items-center gap-4 sm:gap-5 shadow-md">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-[#EAF4FF] border border-[#99C8FF] overflow-hidden shrink-0 flex items-center justify-center">
                {lead.photo ? (
                  <img
                    src={lead.photo}
                    alt={lead.name}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <span className="text-xl font-bold text-[#0A2540]">VT</span>
                )}
              </div>
              <div className="flex-1 min-w-0 space-y-1">
                <span className="inline-block text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-[#EAF4FF] text-[#0D5AC4] border border-[#CBE2FF]">
                  Student Event Lead
                </span>
                <h3 className="text-base sm:text-lg font-bold text-[#0A2540] leading-tight">
                  {lead.name}
                </h3>
                <div className="flex flex-col gap-0.5 text-xs text-[#0F2942]">
                  <a href={`tel:${lead.phone}`} className="inline-flex items-center gap-1.5 hover:text-[#1D6FE0] font-medium">
                    <Phone className="w-3.5 h-3.5 text-[#1D6FE0] shrink-0" />
                    <span>{lead.phone}</span>
                  </a>
                  <a href={`mailto:${lead.email}`} className="inline-flex items-center gap-1.5 hover:text-[#1D6FE0] font-medium truncate">
                    <Mail className="w-3.5 h-3.5 text-[#1D6FE0] shrink-0" />
                    <span className="truncate">{lead.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 9. IEEE SOCIETIES ENDLESS HORIZONTAL MARQUEE */}
      <section className="py-8 bg-gradient-to-r from-[#CBE2FF] via-[#EAF4FF] to-[#CBE2FF] border-b border-[#99C8FF] overflow-hidden">
        <div className="relative w-full py-2 overflow-hidden">
          <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[#CBE2FF] to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[#CBE2FF] to-transparent z-10 pointer-events-none" />

          <div className="flex w-max animate-marquee pause-marquee">
            {[0, 1].map((dupIdx) => (
              <div key={dupIdx} className="flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8 shrink-0">
                {societyLogos.map((soc, idx) => (
                  <div
                    key={`${dupIdx}-${soc.alt}-${idx}`}
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white border border-[#99C8FF] shadow-sm flex items-center justify-center p-3 shrink-0"
                  >
                    <img src={soc.src} alt={soc.alt} className="w-full h-full object-contain" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer id="ito-contact" className="bg-[#0A2540] text-[#CBE2FF] pt-14 pb-10 border-t-2 border-[#64A8FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <img src={itophosLogo} alt="ITOPHOS" className="h-10 w-auto object-contain rounded-lg bg-white p-0.5" />
              <div>
                <h3 className="text-lg font-bold text-white tracking-wider" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  ITOPHOS
                </h3>
                <p className="text-xs text-[#99C8FF]">The Convergence of Light and Technology</p>
              </div>
            </div>
            <p className="text-xs text-[#CBE2FF] flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#64A8FF]" /> 20 January • 9:00 AM – 3:00 PM (IST)
            </p>
            <p className="text-xs text-[#CBE2FF] flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#64A8FF]" /> Deadline: 18 January
            </p>
            <p className="text-xs text-[#CBE2FF] flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#64A8FF]" /> Chamber 3 (College) • IT Lab (School)
            </p>
            <p className="text-xs text-[#CBE2FF] flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#64A8FF]" /> IEEE Photonics Society &amp; Department of IT
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">Quick Links</h4>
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

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-white/15 text-center text-[11px] text-[#99C8FF]">
          © ITOPHOS • IEEE Photonics Society × Department of Information Technology
        </div>
      </footer>
    </div>
  );
}
