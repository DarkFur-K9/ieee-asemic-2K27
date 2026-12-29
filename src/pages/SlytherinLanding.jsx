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
  EyeOff,
  Repeat,
  GitBranch,
  Terminal,
  Building2,
  UserCheck,
  Award,
  CheckCircle2
} from 'lucide-react';
import asemicShortLogo from '../assets/asemic_short_logo.png';
import slytherinLogo from '../assets/events/slytherin.png';
import priyaImg from '../assets/slytherin/priya.png';
import shaliniImg from '../assets/slytherin/shalini.png';
import cseLogo from '../assets/slytherin/cse_logo.png';
import wieWhiteLogo from '../assets/slytherin/wie_white.png';
import jecLogoWhite from '../assets/home/jec_logo_white.png';
import ieeeLogo from '../assets/revanta/02_ieee_logo.png';
import sacLogoWhite from '../assets/home/sac_logo_white.png';
import ieeeSbJecWhite from '../assets/home/ieee_sb_jec_white.png';
import educityLogo from '../assets/revanta/07_educity_logo.png';
import comsocLogo from '../assets/revanta/societies/comsoc_logo.png';
import csLogo from '../assets/revanta/societies/cs_logo.png';
import embsSocietyLogo from '../assets/revanta/societies/embs_logo.png';
import pesLogo from '../assets/revanta/societies/pes_logo.png';
import photonicLogo from '../assets/revanta/societies/photonic_logo.png';
import sightLogo from '../assets/revanta/societies/sight_logo.png';
import spsLogo from '../assets/revanta/societies/sps_logo.png';
import wieLogo from '../assets/revanta/societies/wie_logo.png';
import prizeImg from '../assets/revanta/prize.jpg';

const heroPartnerLogos = [
  { src: jecLogoWhite, alt: 'Jeppiaar Engineering College' },
  { src: ieeeLogo, alt: 'IEEE' },
  { src: wieWhiteLogo, alt: 'IEEE Women in Engineering' },
  { src: cseLogo, alt: 'Department of CSE' },
  { src: sacLogoWhite, alt: 'IEEE SAC' },
  { src: ieeeSbJecWhite, alt: 'IEEE SB JEC' },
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
  { name: 'Home', href: '#sl-hero' },
  { name: 'Rounds', href: '#sl-rounds' },
  { name: 'Agenda', href: '#sl-agenda' },
  { name: 'Rules', href: '#sl-rules' },
  { name: 'Jury', href: '#sl-jury' },
  { name: 'Contact', href: '#sl-contact' }
];

const roundModules = [
  {
    num: 'ROUND 1',
    time: '10:00 AM – 10:40 AM',
    title: 'BLIND CODE',
    badge: '10 Min / Participant • 10 Qualifiers',
    icon: EyeOff,
    desc: 'One representative per team draws a numbered chit (1–10) and competes head-to-head on the same question with screens hidden. Fewest errors wins; earliest submission breaks ties.'
  },
  {
    num: 'ROUND 2',
    time: '10:40 AM – 11:30 AM',
    title: 'CODE SWAP',
    badge: '10 Min / Team • 6 Teams Qualify',
    icon: Repeat,
    desc: 'Both members participate. The first codes, and the second must understand, debug, and complete the existing code without starting from scratch. Shortest time breaks ties.'
  },
  {
    num: 'ROUND 3',
    time: '11:30 AM – 1:00 PM',
    title: 'MAZE CHALLENGE',
    badge: '3 Progressive Levels • Fastest Wins',
    icon: GitBranch,
    desc: 'Complete three progressive coding levels in sequence without skipping. Switching tabs, minimizing, or leaving the game page is strictly prohibited.'
  }
];

const agendaItems = [
  { time: '9:30 – 9:45 AM', title: 'Registration', highlight: false },
  { time: '9:45 – 10:00 AM', title: 'Welcome & Introduction', highlight: false },
  { time: '10:00 – 10:40 AM', title: 'Round 1 – Blind Code', highlight: true },
  { time: '10:40 – 11:30 AM', title: 'Round 2 – Code Swap', highlight: true },
  { time: '11:30 AM – 1:00 PM', title: 'Round 3 – Maze Challenge', highlight: true },
  { time: '1:00 – 1:30 PM', title: 'Evaluation & Results', highlight: false },
  { time: '1:30 – 2:00 PM', title: 'Valedictory & Prize Distribution', highlight: true }
];

export default function SlytherinLanding({ event }) {
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.title = 'SLYTHERIN 27';
    if (!document.getElementById('slytherin-fonts')) {
      const link = document.createElement('link');
      link.id = 'slytherin-fonts';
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
      className="min-h-screen bg-[#030504] text-[#E2E8F0] antialiased overflow-x-clip"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* 1. FIXED NAVIGATION BAR */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#030504]/95 backdrop-blur-md shadow-lg border-b border-[#15803D]/60 py-2.5'
            : 'bg-[#030504]/85 backdrop-blur-sm border-b border-[#CBD5E1]/20 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link to="/" aria-label="Go to Home page" className="flex items-center gap-3 shrink-0">
            <img src={asemicShortLogo} alt="ASEMIC 2K27" className="h-9 sm:h-10 w-auto object-contain" />
            <div className="hidden sm:block leading-tight border-l border-[#CBD5E1]/30 pl-3">
              <span
                className="block text-sm font-extrabold tracking-[0.14em] text-white"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                SLYTHERIN 27
              </span>
              <span className="block text-[10px] tracking-[0.14em] uppercase text-[#4ADE80] font-semibold">
                IEEE WIE × CSE
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.name}
                type="button"
                onClick={() => scrollTo(link.href)}
                className="px-3.5 py-2 rounded-lg text-sm font-medium text-[#CBD5E1] hover:text-[#4ADE80] hover:bg-[#0A4F2A]/30 transition-colors cursor-pointer"
              >
                {link.name}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0A4F2A]/60 text-[#E2E8F0] text-xs sm:text-sm font-semibold border border-[#16A34A]/70">
              <Terminal className="w-3.5 h-3.5 text-[#4ADE80]" />
              <span>Team of 2</span>
            </span>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2 rounded-lg border border-[#15803D]/60 text-white hover:bg-white/10"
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
              className="lg:hidden bg-[#060A07] border-t border-[#15803D]/50 px-4 py-3 space-y-1"
            >
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  type="button"
                  onClick={() => scrollTo(link.href)}
                  className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-[#E2E8F0] hover:bg-[#0A4F2A]/40"
                >
                  {link.name}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. HERO SECTION — BLACK + DARK VENOMOUS GREEN + METALLIC SILVER */}
      <section
        id="sl-hero"
        className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 overflow-hidden border-b border-[#15803D]/45"
        style={{
          background:
            'radial-gradient(circle at 86% 24%, rgba(14,107,56,0.28) 0%, transparent 45%), radial-gradient(circle at 14% 78%, rgba(21,128,61,0.22) 0%, transparent 46%), #030504'
        }}
      >
        {/* Subtle Wireframe Globe Accent in Dark Venomous Green */}
        <svg
          aria-hidden="true"
          viewBox="0 0 200 200"
          className="pointer-events-none hidden md:block absolute -right-12 top-36 w-64 h-64 text-[#16A34A]/20"
          fill="none"
        >
          <circle cx="100" cy="100" r="85" stroke="currentColor" strokeWidth="1.2" />
          <ellipse cx="100" cy="100" rx="45" ry="85" stroke="currentColor" strokeWidth="1" />
          <ellipse cx="100" cy="100" rx="85" ry="38" stroke="currentColor" strokeWidth="1" />
          <line x1="15" y1="100" x2="185" y2="100" stroke="currentColor" strokeWidth="1" />
        </svg>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Top Partner Logos Bar — Transparent Dark Marquee (Left-to-Right) */}
          <style>{`
            @keyframes slMarqueeLTR {
              0% { transform: translateX(-50%); }
              100% { transform: translateX(0); }
            }
          `}</style>
          <div className="mb-8 py-2.5 overflow-hidden relative border-y border-[#15803D]/45">
            <div className="absolute top-0 bottom-0 left-0 w-10 sm:w-16 bg-gradient-to-r from-[#030504] to-transparent z-10 pointer-events-none" />
            <div className="absolute top-0 bottom-0 right-0 w-10 sm:w-16 bg-gradient-to-l from-[#030504] to-transparent z-10 pointer-events-none" />
            <div
              className="flex w-max items-center"
              style={{ animation: 'slMarqueeLTR 24s linear infinite' }}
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
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#071F11] border border-[#16A34A]/70">
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#CBD5E1]">
                ASEMIC 2K27 Proudly Presents
              </span>
            </div>

            {/* Event Logo */}
            <div className="mt-2 flex justify-center">
              <img
                src={slytherinLogo}
                alt="SLYTHERIN 27"
                className="h-56 sm:h-72 md:h-80 w-auto max-w-[95vw] object-contain drop-shadow-[0_0_28px_rgba(14,107,56,0.55)]"
              />
            </div>

            <p className="mt-4 text-sm sm:text-base text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed">
              A three-round technical coding battle by <strong className="text-white">IEEE Women in Engineering (WIE)</strong> and the{' '}
              <strong className="text-white">Department of CSE</strong> — testing blind coding accuracy, collaborative code swapping, and
              progressive maze problem-solving.
            </p>

            {/* Date / Time / Venue Strip */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto">
              <div className="rounded-xl bg-[#070E0A] border border-[#15803D]/60 px-4 py-3 flex items-center justify-center gap-3">
                <Calendar className="w-5 h-5 text-[#4ADE80] shrink-0" />
                <div className="text-left">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#4ADE80]">Date</span>
                  <span className="text-sm font-bold text-white">20 January 2027</span>
                </div>
              </div>

              <div className="rounded-xl bg-[#070E0A] border border-[#15803D]/60 px-4 py-3 flex items-center justify-center gap-3">
                <Clock className="w-5 h-5 text-[#4ADE80] shrink-0" />
                <div className="text-left">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#4ADE80]">Time</span>
                  <span className="text-sm font-bold text-white">9:30 AM – 2:00 PM</span>
                </div>
              </div>

              <div className="rounded-xl bg-[#070E0A] border border-[#15803D]/60 px-4 py-3 flex items-center justify-center gap-3">
                <MapPin className="w-5 h-5 text-[#4ADE80] shrink-0" />
                <div className="text-left">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#4ADE80]">Venue</span>
                  <span className="text-sm font-bold text-white">CSE Laboratory</span>
                </div>
              </div>
            </div>

            {/* Fee & Team Limits */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto">
              <div className="rounded-xl bg-[#070E0A] border border-[#CBD5E1]/30 px-4 py-2.5">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#4ADE80]">IEEE Members</span>
                <span className="text-sm font-bold text-white">₹300 / Team</span>
              </div>
              <div className="rounded-xl bg-[#070E0A] border border-[#16A34A]/65 px-4 py-2.5">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#4ADE80]">Non-IEEE Members</span>
                <span className="text-sm font-bold text-white">₹400 / Team</span>
              </div>
              <div className="rounded-xl bg-[#070E0A] border border-[#CBD5E1]/30 px-4 py-2.5">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#CBD5E1]">Deadline • Limit</span>
                <span className="text-sm font-bold text-white">18 Jan • Max 20 Teams</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <span className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#0A4F2A] to-[#15803D] text-white font-bold text-sm border border-[#4ADE80]/60 shadow-[0_0_24px_rgba(14,107,56,0.45)]">
                <Terminal className="w-4 h-4 text-[#4ADE80]" />
                <span>Registration Opens Soon</span>
              </span>

              <button
                type="button"
                onClick={() => scrollTo('#sl-rounds')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#070E0A] hover:bg-[#0D1A12] text-[#E2E8F0] font-semibold text-sm border border-[#CBD5E1]/40 transition-colors cursor-pointer"
              >
                <span>Explore 3 Rounds</span>
                <ChevronDown className="w-4 h-4 text-[#4ADE80]" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. THREE ROUNDS — DARK VENOMOUS GREEN & SILVER */}
      <section id="sl-rounds" className="py-12 sm:py-16 bg-[#060A07] border-b border-[#15803D]/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-[10px] font-bold tracking-[0.24em] uppercase text-[#4ADE80]">
              Open to All Students • 2 Members / Team
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold text-white mt-1"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Three Progressive Coding Rounds
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {roundModules.map((round) => {
              const IconComp = round.icon;
              return (
                <div
                  key={round.num}
                  className="relative overflow-hidden rounded-2xl bg-[#030504] border border-[#15803D]/70 p-6 flex flex-col justify-between shadow-[0_0_24px_rgba(14,107,56,0.16)]"
                >
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0A4F2A] via-[#22C55E] to-[#CBD5E1]" />
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="px-4 py-1 rounded-full bg-[#0E6B38] text-white text-xs font-extrabold tracking-widest uppercase border border-[#4ADE80]/60">
                        {round.num}
                      </span>
                      <div className="w-9 h-9 rounded-lg bg-[#071F11] border border-[#16A34A]/65 flex items-center justify-center text-[#4ADE80]">
                        <IconComp className="w-4 h-4" />
                      </div>
                    </div>

                    <h3
                      className="text-xl font-extrabold tracking-wide text-white"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {round.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#4ADE80] mt-0.5">{round.time}</p>
                    <p className="text-[11px] font-semibold text-[#CBD5E1] mt-1 mb-3">{round.badge}</p>
                    <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">{round.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. EVENT AGENDA */}
      <section id="sl-agenda" className="py-12 bg-[#030504] border-b border-[#15803D]/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#4ADE80]">
              20 January 2027
            </span>
            <h2 className="text-2xl font-bold text-white mt-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Event Agenda
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {agendaItems.map((item) => (
              <div
                key={item.time}
                className={`rounded-xl p-4 border flex items-center gap-3 ${
                  item.highlight ? 'bg-[#07150C] border-[#16A34A]/65' : 'bg-[#060A07] border-[#CBD5E1]/20'
                }`}
              >
                <span className="px-2.5 py-1 rounded-md bg-[#0E6B38] text-white border border-[#4ADE80]/50 text-[11px] font-mono font-bold shrink-0">
                  {item.time}
                </span>
                <h3 className="text-sm font-bold text-white">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. RULES & JUDGING CRITERIA */}
      <section id="sl-rules" className="py-12 bg-[#060A07] border-b border-[#15803D]/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl bg-[#030504] border border-[#CBD5E1]/35 p-6">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#4ADE80]">Guidelines</span>
            <h2 className="text-xl font-bold text-white mt-0.5 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Rules &amp; Regulations
            </h2>
            <ul className="space-y-3 text-xs sm:text-sm text-[#CBD5E1]">
              {event?.rules?.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#0E6B38] border border-[#4ADE80]/60 text-white text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#030504] border border-[#16A34A]/65 p-6 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#4ADE80]">Evaluation</span>
              <h2 className="text-xl font-bold text-white mt-0.5 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Judging Criteria
              </h2>
              <ul className="space-y-3 text-xs sm:text-sm text-[#E2E8F0]">
                {event?.evaluationCriteria?.map((crit) => (
                  <li key={crit} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0" />
                    <span>{crit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-6 pt-3 border-t border-[#15803D]/35 text-[11px] font-mono text-[#CBD5E1] text-center">
              Judges&apos; Decisions Are Final &amp; Binding
            </p>
          </div>
        </div>
      </section>

      {/* 5.5 WINNER & RUNNER-UP PRIZES — SEPARATE SECTION */}
      <section className="py-10 bg-[#030504] border-b border-[#15803D]/40">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-4">
          <div className="rounded-2xl bg-gradient-to-r from-[#071D10] via-[#050C08] to-[#071D10] border-2 border-[#16A34A]/75 p-6 shadow-[0_0_28px_rgba(14,107,56,0.2)] flex flex-col sm:flex-row items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white p-1 border border-[#CBD5E1] shrink-0">
                <img src={prizeImg} alt="Winner Prize" className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#4ADE80] block">
                  Awards &amp; Recognition
                </span>
                <h2 className="text-xl font-bold text-white flex items-center gap-1.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  <Award className="w-5 h-5 text-[#4ADE80]" />
                  <span>Winner Cash Prize &amp; Internship</span>
                </h2>
                <p className="text-xs text-[#CBD5E1] mt-0.5">Awarded to the top-performing team of SLYTHERIN 27</p>
              </div>
            </div>

            <div className="px-5 py-2.5 rounded-xl bg-[#030504] border border-[#16A34A]/75 text-center shrink-0">
              <span className="block text-[9px] font-bold uppercase tracking-widest text-[#4ADE80]">Winner</span>
              <span className="text-2xl font-extrabold text-white">₹1,000</span>
              <span className="block text-xs font-bold text-[#4ADE80] mt-0.5">+ Internship</span>
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-[#071D10] via-[#050C08] to-[#071D10] border border-[#CBD5E1]/40 p-5 shadow-[0_0_20px_rgba(14,107,56,0.14)] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 text-center sm:text-left">
              <div className="w-10 h-10 rounded-xl bg-[#030504] border border-[#CBD5E1]/50 flex items-center justify-center shrink-0">
                <Award className="w-5 h-5 text-[#CBD5E1]" />
              </div>
              <div>
                <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#CBD5E1] block">
                  Runner-up Prize
                </span>
                <p className="text-sm sm:text-base font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Exclusive Access to a Custom-Built Web Application
                </p>
              </div>
            </div>

            <div className="px-4 py-1.5 rounded-xl bg-[#030504] border border-[#CBD5E1]/45 text-center shrink-0">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#CBD5E1]">Runner-up</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. JURY — CONFIRMED INDUSTRY EXPERT */}
      <section id="sl-jury" className="py-12 bg-[#060A07] border-b border-[#15803D]/40">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-7">
            <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#4ADE80]">
              Evaluation Panel
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Meet the Jury
            </h2>
          </div>

          <div className="relative overflow-hidden rounded-2xl bg-[#030504] border-2 border-[#16A34A]/75 p-6 sm:p-7 shadow-[0_0_28px_rgba(14,107,56,0.2)] flex flex-col sm:flex-row items-center gap-6">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0A4F2A] via-[#22C55E] to-[#CBD5E1]" />
            <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-2xl bg-[#07150C] border-2 border-[#CBD5E1]/60 overflow-hidden shrink-0 shadow-md">
              <img
                src={shaliniImg}
                alt="Shalini B"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="flex-1 text-center sm:text-left space-y-2">
              <span className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-0.5 rounded-full bg-[#0E6B38] text-white border border-[#4ADE80]/60">
                Industry Jury
              </span>
              <h3
                className="text-xl sm:text-2xl font-bold text-white tracking-tight"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Shalini B
              </h3>
              <p className="text-sm font-semibold text-[#4ADE80] leading-relaxed">
                Founder &amp; CEO @ Tech Spark Academy | Co-Founder &amp; COO @ Zentavix Private Limited
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. EVENT COORDINATOR */}
      <section className="py-10 bg-[#030504] border-b border-[#15803D]/40">
        <div className="max-w-md mx-auto px-4 sm:px-6">
          <div className="text-center mb-6">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#4ADE80]">
              Event Leadership
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Event Coordinator
            </h2>
          </div>

          <div className="rounded-2xl bg-[#070E0A] border-2 border-[#16A34A]/70 p-4 flex items-center gap-4 shadow-lg">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-[#030504] border border-[#CBD5E1]/60 overflow-hidden shrink-0">
              <img
                src={priyaImg}
                alt="Kavipriya J"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-widest text-[#4ADE80]">
                Student Event Lead • Secretary, IEEE WIE
              </span>
              <h3 className="text-base font-bold text-white truncate mt-0.5">Kavipriya J</h3>
              <a href="tel:8608604410" className="inline-flex items-center gap-1.5 text-xs text-[#CBD5E1] hover:text-[#4ADE80] mt-1.5">
                <Phone className="w-3.5 h-3.5 text-[#4ADE80] shrink-0" />
                <span>8608604410</span>
              </a>
              <a href="mailto:rpriya.7503@gmail.com" className="flex items-center gap-1.5 text-xs text-[#CBD5E1] hover:text-[#4ADE80] truncate mt-0.5">
                <Mail className="w-3.5 h-3.5 text-[#4ADE80] shrink-0" />
                <span className="truncate">rpriya.7503@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 8. IEEE SOCIETIES ENDLESS HORIZONTAL MARQUEE (CIRCULAR LOGOS) */}
      <section className="py-8 bg-[#060A07] border-b border-[#15803D]/40 overflow-hidden">
        <div className="relative w-full py-2 overflow-hidden">
          <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[#060A07] to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[#060A07] to-transparent z-10 pointer-events-none" />

          <div className="flex w-max animate-marquee pause-marquee">
            {[0, 1].map((dupIdx) => (
              <div key={dupIdx} className="flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8 shrink-0">
                {societyLogos.map((soc, idx) => (
                  <div
                    key={`${dupIdx}-${soc.alt}-${idx}`}
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white border-2 border-[#16A34A]/75 shadow-[0_0_14px_rgba(14,107,56,0.28)] flex items-center justify-center p-3 shrink-0"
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
      <footer id="sl-contact" className="bg-[#030504] text-white py-9 border-t border-[#15803D]/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <img src={asemicShortLogo} alt="ASEMIC 2K27" className="h-9 w-auto object-contain" />
            <div>
              <p className="text-sm font-bold tracking-wide">SLYTHERIN 27 • ASEMIC 2K27</p>
              <p className="text-xs text-[#CBD5E1] flex items-center justify-center sm:justify-start gap-1 mt-0.5">
                <Building2 className="w-3.5 h-3.5 text-[#4ADE80]" />
                <span>IEEE WIE × Dept. of CSE, Jeppiaar Engineering College</span>
              </p>
            </div>
          </div>

          <Link
            to="/"
            className="px-4 py-2 rounded-lg bg-[#071F11] hover:bg-[#0A2E19] border border-[#16A34A]/70 text-xs font-semibold text-[#4ADE80] transition-colors"
          >
            Back to ASEMIC 2K27
          </Link>
        </div>
      </footer>
    </div>
  );
}
