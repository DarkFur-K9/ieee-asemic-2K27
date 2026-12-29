import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Clock,
  MapPin,
  Phone,
  Mail,
  ChevronDown,
  Menu,
  X,
  ShieldCheck,
  Terminal,
  ExternalLink,
  Building2,
  UserCheck,
  Award,
  Layers,
  Linkedin
} from 'lucide-react';
import asemicShortLogo from '../assets/asemic_short_logo.png';
import novatrixLogo from '../assets/events/novatrix.png';
import deepaImg from '../assets/novatrix/deepa.png';
import anandhaImg from '../assets/novatrix/anandha.png';
import mcaLogo from '../assets/novatrix/mca_logo.png';
import nixonImg from '../assets/novatrix/nixon.jpg';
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
import eventScheduleImg from '../assets/revanta/event_schedule_and_rounds.jpg';
import rulesRegImg from '../assets/revanta/rules_and_regulation.jpg';
import judgingCriteriaImg from '../assets/revanta/judging_criteria.jpg';
import prizeImg from '../assets/revanta/prize.jpg';

const heroPartnerLogos = [
  { src: jecLogo, alt: 'Jeppiaar Engineering College' },
  { src: ieeeLogo, alt: 'IEEE' },
  { src: sacLogo, alt: 'IEEE SAC' },
  { src: csLogo, alt: 'IEEE Computer Society' },
  { src: comsocLogo, alt: 'IEEE Communications Society' },
  { src: mcaLogo, alt: 'Department of MCA' },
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
  { name: 'Home', href: '#nv-hero' },
  { name: 'Sessions', href: '#nv-sessions' },
  { name: 'Agenda', href: '#nv-agenda' },
  { name: 'Rules', href: '#nv-rules' },
  { name: 'Jury', href: '#nv-jury' },
  { name: 'Contact', href: '#nv-contact' }
];

const agendaItems = [
  { time: '09:30 – 10:15 AM', duration: '45 min', title: 'Session 1 – The Digital Detectives', highlight: true },
  { time: '10:15 – 10:30 AM', duration: '15 min', title: 'Break', highlight: false },
  { time: '10:30 – 12:00 PM', duration: '90 min', title: 'Session 2 – The Application Arena', highlight: true },
  { time: '12:00 – 12:45 PM', duration: '45 min', title: 'Submission & Preliminary Judging', highlight: false },
  { time: '12:45 – 01:30 PM', duration: '45 min', title: 'Lunch', highlight: false },
  { time: '01:30 – 02:00 PM', duration: '30 min', title: 'Final Evaluation & Result Preparation', highlight: true }
];

const session1Scoring = [
  { label: 'Encryption / Decoding', pts: 25 },
  { label: 'Security Identification', pts: 25 },
  { label: 'Debugging / Logical Ordering', pts: 25 },
  { label: 'Final Investigation', pts: 25 }
];

const session2Scoring = [
  { label: 'Innovation', pts: 25 },
  { label: 'Technical Implementation / Logical Design', pts: 25 },
  { label: 'Practical Usefulness', pts: 20 },
  { label: 'Presentation', pts: 15 },
  { label: 'Teamwork', pts: 15 }
];

const coordinators = [
  {
    name: 'R. Deepadharshini',
    role: 'Event Lead',
    phone: '7812805502',
    email: 'ddradhakrishnan298@gmail.com',
    photo: deepaImg
  },
  {
    name: 'Anandha Kumar K',
    role: 'Event Co-Lead',
    phone: '9360051219',
    email: 'anand9360051219@gmail.com',
    photo: anandhaImg
  }
];

const REG_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSe1X_8TRS-PPSnZn6tVrrIjElwgF7F0YeXdtNdNVdDn2kObzQ/viewform?usp=header';

export default function NovatrixLanding({ event }) {
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.title = 'NOVATRIX — The Offline Technology Challenge';
    if (!document.getElementById('novatrix-fonts')) {
      const link = document.createElement('link');
      link.id = 'novatrix-fonts';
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
      className="min-h-screen bg-[#FBF7EC] text-[#0E4B49] antialiased overflow-x-clip"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* 1. FIXED NAVIGATION BAR */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FBF7EC]/95 backdrop-blur-md shadow-sm border-b border-[#C69335]/50 py-2.5'
            : 'bg-[#FBF7EC]/90 backdrop-blur-sm border-b border-[#C69335]/30 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link to="/" aria-label="Go to Home page" className="flex items-center gap-3 shrink-0">
            <img src={asemicShortLogo} alt="ASEMIC 2K27" className="h-9 sm:h-10 w-auto object-contain" />
            <div className="hidden sm:block leading-tight border-l border-[#C69335]/45 pl-3">
              <span
                className="block text-sm font-extrabold tracking-[0.14em] text-[#0E4B49]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                NOVATRIX
              </span>
              <span className="block text-[10px] tracking-[0.12em] uppercase text-[#B48228] font-semibold">
                IEEE CS &amp; ComSoc × MCA
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.name}
                type="button"
                onClick={() => scrollTo(link.href)}
                className="px-3.5 py-2 rounded-lg text-sm font-medium text-[#0E4B49]/85 hover:text-[#B48228] hover:bg-[#F3EBD6] transition-colors cursor-pointer"
              >
                {link.name}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={REG_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0E4B49] hover:bg-[#135E5B] text-white text-xs sm:text-sm font-semibold border border-[#C69335]/80 shadow-sm transition-all"
            >
              <span>Register</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#FFD76A]" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2 rounded-lg border border-[#C69335]/50 text-[#0E4B49] hover:bg-[#F3EBD6]"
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
              className="lg:hidden bg-[#FBF7EC] border-t border-[#C69335]/40 px-4 py-3 space-y-1"
            >
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  type="button"
                  onClick={() => scrollTo(link.href)}
                  className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-[#0E4B49] hover:bg-[#F3EBD6]"
                >
                  {link.name}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. HERO SECTION — WARM CREAM, FOREST TEAL & METALLIC GOLD POSTER THEME */}
      <section
        id="nv-hero"
        className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 overflow-hidden border-b border-[#C69335]/45"
        style={{
          background:
            'radial-gradient(circle at 12% 18%, rgba(198,147,53,0.12) 0%, transparent 44%), radial-gradient(circle at 88% 85%, rgba(14,75,73,0.12) 0%, transparent 46%), linear-gradient(180deg, #FFFDF7 0%, #F7EFE0 100%)'
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Top Partner Logos Bar — Endless Left-to-Right Scroll */}
          <style>{`
            @keyframes nvMarqueeLTR {
              0% { transform: translateX(-50%); }
              100% { transform: translateX(0); }
            }
          `}</style>
          <div className="mb-7 rounded-2xl bg-white/95 border border-[#C69335]/55 shadow-sm py-2.5 overflow-hidden relative">
            <div className="absolute top-0 bottom-0 left-0 w-10 sm:w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
            <div className="absolute top-0 bottom-0 right-0 w-10 sm:w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
            <div
              className="flex w-max items-center"
              style={{ animation: 'nvMarqueeLTR 24s linear infinite' }}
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
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#083331] border border-[#DDAF32] shadow-xs">
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#FFD76A]">
                ASEMIC 2K27 Proudly Presents
              </span>
            </div>

            {/* Event Logo */}
            <div className="mt-5 flex justify-center">
              <img
                src={novatrixLogo}
                alt="NOVATRIX"
                className="h-24 sm:h-32 md:h-36 w-auto max-w-[88vw] object-contain drop-shadow-sm"
              />
            </div>

            <p
              className="mt-3 text-sm sm:text-lg font-extrabold tracking-[0.18em] uppercase text-[#9A6512]"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              THINK &nbsp;|&nbsp; DECODE &nbsp;|&nbsp; DEBUG &nbsp;|&nbsp; INNOVATE
            </p>

            <p className="mt-3 text-sm sm:text-base text-[#163634] max-w-2xl mx-auto leading-relaxed">
              A two-session offline technology competition for <strong className="text-[#083331]">MCA (College)</strong> and{' '}
              <strong className="text-[#083331]">School</strong> teams — testing analytical investigation in Session 1 and practical
              application building in Session 2.
            </p>

            {/* Date / Time / Venue Gold-Bordered Pills (Poster Style) */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto">
              <div className="rounded-full bg-white border-2 border-[#083331]/85 px-4 py-2.5 flex items-center justify-center gap-2.5 shadow-xs">
                <Calendar className="w-4 h-4 text-[#9A6512] shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-[#083331]">20 Jan 2027 (Thu)</span>
              </div>

              <div className="rounded-full bg-white border-2 border-[#083331]/85 px-4 py-2.5 flex items-center justify-center gap-2.5 shadow-xs">
                <Clock className="w-4 h-4 text-[#9A6512] shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-[#083331]">9:00 AM – 3:00 PM</span>
              </div>

              <div className="rounded-full bg-white border-2 border-[#083331]/85 px-4 py-2.5 flex items-center justify-center gap-2.5 shadow-xs">
                <MapPin className="w-4 h-4 text-[#9A6512] shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-[#083331]">Jeppiaar EduCity (Offline)</span>
              </div>
            </div>

            {/* Category Cards (Poster Style Dark Teal) */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-2xl mx-auto">
              <div className="rounded-2xl bg-[#083331] text-white px-5 py-3.5 border-2 border-[#DDAF32]/85 shadow-md">
                <span className="block text-sm sm:text-base font-extrabold tracking-wide uppercase text-[#FFD76A]">
                  College Category (MCA)
                </span>
                <span className="text-xs text-white/90">2–3 members per team • Separate Evaluation</span>
              </div>
              <div className="rounded-2xl bg-[#083331] text-white px-5 py-3.5 border-2 border-[#DDAF32]/85 shadow-md">
                <span className="block text-sm sm:text-base font-extrabold tracking-wide uppercase text-[#FFD76A]">
                  School Category
                </span>
                <span className="text-xs text-white/90">2–3 members per team • Separate Evaluation</span>
              </div>
            </div>

            {/* Registration Fee Table (Poster Style) */}
            <div className="mt-6 max-w-2xl mx-auto">
              <div className="inline-block px-5 py-1 rounded-t-xl bg-[#083331] text-[#FFD76A] border-t-2 border-x-2 border-[#DDAF32] text-[11px] font-bold tracking-[0.18em] uppercase">
                Registration Fee Per Team
              </div>
              <div className="grid grid-cols-3 rounded-xl border-2 border-[#083331] bg-white divide-x-2 divide-[#DDAF32]/60 overflow-hidden shadow-sm">
                <div className="p-3 bg-[#FFFDF8]">
                  <span className="block text-[10px] sm:text-xs font-bold uppercase text-[#083331]">School Students</span>
                  <span className="text-base sm:text-lg font-extrabold text-[#9A6512]">FREE</span>
                </div>
                <div className="p-3 bg-white">
                  <span className="block text-[10px] sm:text-xs font-bold uppercase text-[#083331]">IEEE Members</span>
                  <span className="text-base sm:text-lg font-extrabold text-[#083331]">₹100</span>
                </div>
                <div className="p-3 bg-[#FFFDF8]">
                  <span className="block text-[10px] sm:text-xs font-bold uppercase text-[#083331]">Non-IEEE Member</span>
                  <span className="text-base sm:text-lg font-extrabold text-[#083331]">₹200</span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={REG_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#083331] to-[#0E4B49] hover:opacity-95 text-white font-semibold text-sm border-2 border-[#DDAF32] shadow-md transition-all"
              >
                <span>Register Your Team</span>
                <ExternalLink className="w-4 h-4 text-[#FFD76A]" />
              </a>

              <button
                type="button"
                onClick={() => scrollTo('#nv-sessions')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-[#F3EBD6] text-[#083331] font-semibold text-sm border-2 border-[#083331]/75 shadow-xs transition-colors cursor-pointer"
              >
                <span>Explore 2 Sessions</span>
                <ChevronDown className="w-4 h-4 text-[#9A6512]" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. TWO COMPETITIVE SESSIONS — HIGH-CONTRAST DEEP TEAL SECTION */}
      <section id="nv-sessions" className="py-12 sm:py-16 bg-[#083331] border-b-2 border-[#DDAF32]/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-block px-5 py-1 rounded-full bg-[#DDAF32] text-[#083331] text-[11px] font-extrabold tracking-[0.22em] uppercase shadow-sm">
              Competition Structure
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold text-white mt-3"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Two Progressive Offline Sessions
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Session 1 */}
            <div className="relative overflow-hidden rounded-2xl bg-[#FFFDF8] border-2 border-[#DDAF32] p-6 shadow-xl flex flex-col justify-between">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#083331] via-[#DDAF32] to-[#083331]" />
              <div>
                <div className="flex items-center justify-between gap-3 mb-3 pt-1">
                  <span className="px-3.5 py-1 rounded-full bg-[#083331] text-[#FFD76A] text-xs font-bold uppercase tracking-wider">
                    Session 1 • 40% Weight
                  </span>
                  <ShieldCheck className="w-6 h-6 text-[#9A6512]" />
                </div>
                <h3 className="text-xl font-bold text-[#083331]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  The Digital Detectives
                </h3>
                <p className="text-xs font-bold text-[#9A6512] mt-0.5 mb-3 uppercase tracking-wide">
                  Cybersecurity + Programming Logic + Digital Investigation
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-[#163634]">
                  <li><strong className="text-[#083331]">1. Secret Message Decoding:</strong> Decode hidden messages using encryption puzzles.</li>
                  <li><strong className="text-[#083331]">2. Cybersecurity Quiz:</strong> Spot weak passwords, suspicious emails &amp; security flaws.</li>
                  <li><strong className="text-[#083331]">3. Logical Puzzles:</strong> Number patterns, reasoning &amp; technical puzzles.</li>
                  <li><strong className="text-[#083331]">4. Find the Error:</strong> Identify and fix mistakes in programming code.</li>
                </ul>
              </div>

              <div className="mt-5 pt-4 border-t border-[#DDAF32]/40 grid grid-cols-2 gap-2">
                {session1Scoring.map((s) => (
                  <div key={s.label} className="rounded-lg bg-[#083331] text-white px-3 py-2 flex justify-between items-center text-xs">
                    <span className="font-medium truncate pr-2">{s.label}</span>
                    <span className="font-bold text-[#FFD76A] shrink-0">{s.pts} pts</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Session 2 */}
            <div className="relative overflow-hidden rounded-2xl bg-[#FFFDF8] border-2 border-[#DDAF32] p-6 shadow-xl flex flex-col justify-between">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#DDAF32] via-[#083331] to-[#DDAF32]" />
              <div>
                <div className="flex items-center justify-between gap-3 mb-3 pt-1">
                  <span className="px-3.5 py-1 rounded-full bg-[#9A6512] text-white text-xs font-bold uppercase tracking-wider">
                    Session 2 • 60% Weight
                  </span>
                  <Terminal className="w-6 h-6 text-[#083331]" />
                </div>
                <h3 className="text-xl font-bold text-[#083331]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  The Application Arena
                </h3>
                <p className="text-xs font-bold text-[#9A6512] mt-0.5 mb-3 uppercase tracking-wide">
                  Software Development + System Design + Innovation
                </p>
                <div className="space-y-2.5 text-xs sm:text-sm text-[#163634]">
                  <p>
                    <strong className="text-[#083331]">MCA Category:</strong> Problem analysis, algorithm &amp; flowchart, offline working
                    prototype (VS Code, Python, SQLite, LibreOffice), database design &amp; technical pitch.
                  </p>
                  <p>
                    <strong className="text-[#083331]">School Category:</strong> Understand an everyday problem, design an app interface on
                    paper, create a working flowchart &amp; present the idea.
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#DDAF32]/40 grid grid-cols-2 gap-2">
                {session2Scoring.map((s) => (
                  <div key={s.label} className="rounded-lg bg-[#083331] text-white px-3 py-2 flex justify-between items-center text-xs">
                    <span className="font-medium truncate pr-2">{s.label}</span>
                    <span className="font-bold text-[#FFD76A] shrink-0">{s.pts} pts</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. EVENT AGENDA */}
      <section id="nv-agenda" className="py-12 bg-[#FBF7EC] border-b border-[#C69335]/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-3 mb-8">
            <img src={eventScheduleImg} alt="Schedule" className="w-10 h-10 rounded-lg object-cover border border-[#C69335]/70" />
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#B48228] block">
                20 January 2027
              </span>
              <h2 className="text-2xl font-bold text-[#0E4B49]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Event Flow &amp; Schedule
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {agendaItems.map((item) => (
              <div
                key={item.time}
                className={`rounded-xl p-4 border flex items-start gap-3 ${
                  item.highlight ? 'bg-white border-[#C69335]/70 shadow-xs' : 'bg-white/75 border-[#C69335]/35'
                }`}
              >
                <span className="px-2.5 py-1 rounded-md bg-[#0E4B49] text-[#FFD76A] text-[11px] font-mono font-semibold shrink-0">
                  {item.time}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#0E4B49]">{item.title}</h3>
                  <p className="text-xs text-[#B48228] font-semibold mt-0.5">{item.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. RULES & OVERALL EVALUATION */}
      <section id="nv-rules" className="py-12 bg-white border-b border-[#C69335]/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl bg-[#FBF7EC] border-2 border-[#C69335]/60 p-6 shadow-xs">
            <div className="flex items-center gap-3 mb-4">
              <img src={rulesRegImg} alt="Rules" className="w-10 h-10 rounded-lg object-cover border border-[#C69335]/70" />
              <div>
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#B48228]">Guidelines</span>
                <h2 className="text-xl font-bold text-[#0E4B49]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Rules &amp; Regulations
                </h2>
              </div>
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#274B49]">
              {event?.rules?.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#0E4B49] text-[#FFD76A] text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#083331] text-white border-2 border-[#DDAF32] p-6 shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <img src={judgingCriteriaImg} alt="Judging" className="w-10 h-10 rounded-lg object-cover border-2 border-[#FFD76A]" />
                <div>
                  <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#FFD76A]">Overall Weightage</span>
                  <h2 className="text-xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Evaluation Split
                  </h2>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs sm:text-sm font-semibold text-white mb-1">
                    <span>Session 1 – Digital Detectives</span>
                    <span className="text-[#FFD76A] font-bold">40%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white/15 overflow-hidden">
                    <div className="h-full rounded-full bg-[#FFD76A]" style={{ width: '40%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs sm:text-sm font-semibold text-white mb-1">
                    <span>Session 2 – Application Arena</span>
                    <span className="text-[#FFD76A] font-bold">60%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white/15 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-[#DDAF32] to-[#FFD76A]" style={{ width: '60%' }} />
                  </div>
                </div>
              </div>

              <div className="mt-5 p-3.5 rounded-xl bg-white/10 border border-[#DDAF32]/65 text-xs text-white/95 space-y-2">
                <div className="flex items-start gap-2.5">
                  <Layers className="w-4 h-4 text-[#FFD76A] shrink-0 mt-0.5" />
                  <span>Offline Tools (MCA): Visual Studio Code, Python, SQLite, LibreOffice (preconfigured).</span>
                </div>
                <p className="pt-2 border-t border-white/20 text-[11px] font-semibold text-[#F3E2B3]">
                  <span className="text-[#FFD76A] uppercase tracking-wider">Important:</span> Install and test all software before the event. Do not depend on downloading packages, extensions or libraries during the competition.
                </p>
              </div>
            </div>

            <p className="mt-5 pt-3 border-t border-white/20 text-[11px] font-mono text-[#FFD76A] font-semibold text-center">
              Separate Evaluation for MCA &amp; School Tracks
            </p>
          </div>
        </div>
      </section>

      {/* 6. PRIZES & RECOGNITION */}
      <section className="py-10 bg-[#FBF7EC] border-b border-[#C69335]/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl bg-gradient-to-r from-[#0E4B49] via-[#135552] to-[#0E4B49] border-2 border-[#C69335] p-6 shadow-lg text-white">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-12 rounded-xl bg-white p-1 border border-[#C69335] shrink-0">
                <img src={prizeImg} alt="Prizes" className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#FFD76A] block">
                  Awards &amp; Recognition
                </span>
                <h2 className="text-xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Winner Prize Distribution
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl bg-white/10 border border-[#FFD76A]/65 px-4 py-3 flex items-center gap-3">
                <Award className="w-5 h-5 text-[#FFD76A] shrink-0" />
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#FFD76A]">College Winner</span>
                  <span className="text-sm font-semibold text-white">Cash Prize + Trophy + Certificate</span>
                </div>
              </div>
              <div className="rounded-xl bg-white/10 border border-[#C69335]/50 px-4 py-3 flex items-center gap-3">
                <Award className="w-5 h-5 text-[#F3E2B3] shrink-0" />
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#F3E2B3]">College Runner-up</span>
                  <span className="text-sm font-semibold text-white">Trophy + Certificate</span>
                </div>
              </div>
              <div className="rounded-xl bg-white/10 border border-[#FFD76A]/65 px-4 py-3 flex items-center gap-3">
                <Award className="w-5 h-5 text-[#FFD76A] shrink-0" />
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#FFD76A]">School Winner</span>
                  <span className="text-sm font-semibold text-white">Cash Prize + Trophy + Certificate</span>
                </div>
              </div>
              <div className="rounded-xl bg-white/10 border border-[#C69335]/50 px-4 py-3 flex items-center gap-3">
                <Award className="w-5 h-5 text-[#F3E2B3] shrink-0" />
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#F3E2B3]">School Runner-up</span>
                  <span className="text-sm font-semibold text-white">Trophy + Certificate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. JURY — REDESIGNED SYMMETRIC TWO-COLUMN PANEL */}
      <section id="nv-jury" className="py-14 bg-white border-b border-[#C69335]/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-9">
            <span className="inline-block px-4 py-1 rounded-full bg-[#083331] text-[#FFD76A] border border-[#DDAF32]/75 text-[10px] font-bold tracking-[0.22em] uppercase">
              Evaluation Panel
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#083331] mt-2.5"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Meet the Jury
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
            {/* Jury 1: Casbro V */}
            <div className="group relative overflow-hidden rounded-2xl bg-[#083331] text-white border-2 border-[#DDAF32]/85 p-7 shadow-lg flex flex-col items-center text-center justify-between">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#DDAF32] via-[#FFD76A] to-[#DDAF32]" />
              <div className="flex flex-col items-center">
                <div className="w-28 h-28 rounded-full bg-white/10 border-[3px] border-[#FFD76A] text-[#FFD76A] font-extrabold text-3xl flex items-center justify-center shadow-md mb-4">
                  CV
                </div>
                <span className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-0.5 rounded-full bg-[#DDAF32] text-[#083331] mb-2">
                  Industry Jury
                </span>
                <h3
                  className="text-xl sm:text-2xl font-bold text-white tracking-tight"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Casbro V
                </h3>
                <p className="text-sm font-semibold text-[#FFD76A] mt-1">
                  System Engineer
                </p>
                <p className="text-xs sm:text-sm text-white/85 mt-1">
                  Generative AI / Agentic AI Engineer
                </p>
                <p className="text-xs text-[#F3E2B3]/90 mt-2 pt-2 border-t border-white/15 w-full">
                  Tata Consultancy Services (TCS)
                </p>
              </div>
            </div>

            {/* Jury 2: Nixon Ebenezar */}
            <div className="group relative overflow-hidden rounded-2xl bg-[#083331] text-white border-2 border-[#DDAF32]/85 p-7 shadow-lg flex flex-col items-center text-center justify-between">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#DDAF32] via-[#FFD76A] to-[#DDAF32]" />
              <div className="flex flex-col items-center">
                <div className="w-28 h-28 rounded-full bg-white/10 border-[3px] border-[#FFD76A] overflow-hidden shadow-md mb-4">
                  <img
                    src={nixonImg}
                    alt="Nixon Ebenezar"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <span className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-0.5 rounded-full bg-[#DDAF32] text-[#083331] mb-2">
                  Industry Jury
                </span>
                <h3
                  className="text-xl sm:text-2xl font-bold text-white tracking-tight"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Nixon Ebenezar
                </h3>
                <p className="text-sm font-semibold text-[#FFD76A] mt-1">
                  Founder &amp; Director – TechKnots LLP
                </p>
                <p className="text-xs sm:text-sm text-white/85 mt-1">
                  Entrepreneur | Research &amp; Innovation Mentor
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-white/15 w-full flex justify-center">
                <a
                  href="https://www.linkedin.com/in/nixon-ebenezar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0A66C2] hover:bg-[#004182] text-white text-xs font-semibold transition-colors shadow-sm"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn Profile</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. EVENT LEADERSHIP */}
      <section className="py-10 bg-[#FBF7EC] border-b border-[#C69335]/40">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-6">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#B48228]">
              Event Leadership
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0E4B49] mt-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Coordinators
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {coordinators.map((c) => (
              <div
                key={c.name}
                className="rounded-2xl bg-[#0E4B49] text-white border-2 border-[#C69335]/75 p-4 flex items-center gap-3.5 shadow-sm"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-white/10 border border-[#FFD76A]/70 overflow-hidden shrink-0">
                  <img
                    src={c.photo}
                    alt={c.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-[#FFD76A]">{c.role}</span>
                  <h3 className="text-base font-bold text-white mt-0.5 truncate">{c.name}</h3>
                  <a href={`tel:${c.phone}`} className="inline-flex items-center gap-1.5 text-xs text-[#F3E2B3] hover:text-white mt-1">
                    <Phone className="w-3.5 h-3.5 text-[#FFD76A] shrink-0" />
                    <span>{c.phone}</span>
                  </a>
                  <a href={`mailto:${c.email}`} className="flex items-center gap-1.5 text-xs text-[#F3E2B3] hover:text-white truncate mt-0.5">
                    <Mail className="w-3.5 h-3.5 text-[#FFD76A] shrink-0" />
                    <span className="truncate">{c.email}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. IEEE SOCIETIES ENDLESS HORIZONTAL MARQUEE (CIRCULAR LOGOS) */}
      <section className="py-8 bg-gradient-to-r from-[#F7EFE0] via-white to-[#F7EFE0] border-b border-[#C69335]/40 overflow-hidden">
        <div className="relative w-full py-2 overflow-hidden">
          <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[#F7EFE0] to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[#F7EFE0] to-transparent z-10 pointer-events-none" />

          <div className="flex w-max animate-marquee pause-marquee">
            {[0, 1].map((dupIdx) => (
              <div key={dupIdx} className="flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8 shrink-0">
                {societyLogos.map((soc, idx) => (
                  <div
                    key={`${dupIdx}-${soc.alt}-${idx}`}
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white border border-[#C69335]/60 shadow-sm flex items-center justify-center p-3 shrink-0"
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
      <footer id="nv-contact" className="bg-[#0E4B49] text-white py-9 border-t-2 border-[#C69335]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <img src={asemicShortLogo} alt="ASEMIC 2K27" className="h-9 w-auto object-contain" />
            <div>
              <p className="text-sm font-bold tracking-wide">NOVATRIX • ASEMIC 2K27</p>
              <p className="text-xs text-[#F3E2B3] flex items-center justify-center sm:justify-start gap-1 mt-0.5">
                <Building2 className="w-3.5 h-3.5 text-[#FFD76A]" />
                <span>IEEE CS &amp; ComSoc × Dept. of MCA, Jeppiaar Engineering College</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors"
            >
              Back to ASEMIC 2K27
            </Link>
            <a
              href={REG_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-[#C69335] hover:bg-[#B48228] text-white text-xs font-semibold transition-colors"
            >
              Register Now
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
