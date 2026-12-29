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
  Code2,
  Wrench,
  Presentation,
  Zap,
  ExternalLink,
  Building2,
  UserCheck,
  Award
} from 'lucide-react';
import asemicShortLogo from '../assets/asemic_short_logo.png';
import voltixLogo from '../assets/events/voltix.png';
import laksImg from '../assets/voltix/laks.png';
import jaiImg from '../assets/voltix/jai.png';
import eeeLogo from '../assets/voltix/eee_logo.png';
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
import prizeImg from '../assets/revanta/prize.jpg';

const heroPartnerLogos = [
  { src: jecLogo, alt: 'Jeppiaar Engineering College' },
  { src: ieeeLogo, alt: 'IEEE' },
  { src: sacLogo, alt: 'IEEE SAC' },
  { src: pesLogo, alt: 'IEEE Power & Energy Society' },
  { src: eeeLogo, alt: 'Department of EEE' },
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
  { name: 'Home', href: '#vx-hero' },
  { name: 'Rounds', href: '#vx-rounds' },
  { name: 'Agenda', href: '#vx-agenda' },
  { name: 'Rules', href: '#vx-rules' },
  { name: 'Jury', href: '#vx-jury' },
  { name: 'Contact', href: '#vx-contact' }
];

const roundModules = [
  {
    num: '01',
    time: '9:45 – 10:15 AM (30 min)',
    title: 'Circuit Decode',
    subtitle: 'Decode Missing Components',
    icon: Code2,
    desc: 'Analyze incomplete circuits and identify the missing components within 30 minutes. Faster correct answers earn higher points (−3 pts per wrong answer).'
  },
  {
    num: '02',
    time: '11:00 AM – 12:00 PM (1 hr)',
    title: 'Build Prototype',
    subtitle: 'Power Play',
    icon: Wrench,
    desc: 'Select a theme, choose a problem statement, and build a working prototype on the organizers’ website using only the provided components.'
  },
  {
    num: '03',
    time: '12:00 – 2:00 PM (1 hr 15 min)',
    title: 'Present Prototype',
    subtitle: 'Prototype Presentation',
    icon: Presentation,
    desc: 'Pitch your completed prototype to the judges — explaining the problem statement, proposed solution, working principle, and practical applications.'
  }
];

const round1Slabs = [
  { time: 'Within 10 minutes', pts: '25 pts' },
  { time: 'Within 15 minutes', pts: '20 pts' },
  { time: 'Within 20 minutes', pts: '15 pts' },
  { time: '20 to 30 minutes', pts: '10 pts' },
  { time: 'Each wrong answer', pts: '−3 pts', penalty: true }
];

const agendaItems = [
  { time: '09:30 – 09:45 AM', title: 'Rule Announcement', highlight: false },
  { time: '09:45 – 10:15 AM', title: 'Round 1 – Circuit Decode', highlight: true },
  { time: '10:15 – 10:30 AM', title: 'Break', highlight: false },
  { time: '10:30 – 10:45 AM', title: 'Round 1 Score Verification', highlight: false },
  { time: '10:45 – 11:00 AM', title: 'Theme Selection', highlight: false },
  { time: '11:00 AM – 12:00 PM', title: 'Round 2 – Power Play (Build Prototype)', highlight: true },
  { time: '12:00 – 12:45 PM', title: 'Round 3 – Prototype Presentation', highlight: true },
  { time: '12:45 – 01:30 PM', title: 'Lunch Break', highlight: false },
  { time: '01:30 – 02:00 PM', title: 'Round 3 – Prototype Presentation (Continued)', highlight: true }
];

const coordinators = [
  {
    name: 'Lakshmi Gandan S',
    role: 'Event Coordinator',
    phone: '9003156197',
    email: 'lakshmigandan53@gmail.com',
    photo: laksImg
  },
  {
    name: 'K R Jai Saradhi',
    role: 'Event Co-Coordinator',
    phone: '9884217183',
    email: 'jaisaradhi042@gmail.com',
    photo: jaiImg
  }
];

export default function VoltixLanding({ event }) {
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.title = 'VOLTIX — Solve it. Build it. Present it.';
    if (!document.getElementById('voltix-fonts')) {
      const link = document.createElement('link');
      link.id = 'voltix-fonts';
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
      className="min-h-screen bg-[#E8EEF7] text-[#0B1638] antialiased overflow-x-clip"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* 1. FIXED NAVIGATION BAR */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B1638]/95 backdrop-blur-md shadow-md border-b border-[#38BDF8]/40 py-2.5'
            : 'bg-[#0B1638]/90 backdrop-blur-sm border-b border-[#38BDF8]/25 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link to="/" aria-label="Go to Home page" className="flex items-center gap-3 shrink-0">
            <img src={asemicShortLogo} alt="ASEMIC 2K27" className="h-9 sm:h-10 w-auto object-contain" />
            <div className="hidden sm:block leading-tight border-l border-white/20 pl-3">
              <span
                className="block text-sm font-extrabold tracking-[0.14em] text-white"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                VOLTIX
              </span>
              <span className="block text-[10px] tracking-[0.12em] uppercase text-[#38BDF8] font-semibold">
                IEEE PES × EEE
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.name}
                type="button"
                onClick={() => scrollTo(link.href)}
                className="px-3.5 py-2 rounded-lg text-sm font-medium text-slate-200 hover:text-[#38BDF8] hover:bg-white/10 transition-colors cursor-pointer"
              >
                {link.name}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="https://forms.gle/uLyZEJQ9SX93SgBb8"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1E3A8A] hover:bg-[#1D4ED8] text-[#FFD76A] text-xs sm:text-sm font-semibold border border-[#38BDF8]/60 transition-colors"
            >
              <span>Register</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#38BDF8]" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2 rounded-lg border border-white/25 text-white hover:bg-white/10"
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
              className="lg:hidden bg-[#0B1638] border-t border-[#38BDF8]/30 px-4 py-3 space-y-1"
            >
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  type="button"
                  onClick={() => scrollTo(link.href)}
                  className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:bg-white/10"
                >
                  {link.name}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. HERO SECTION — METALLIC SILVER + TECH NAVY + ELECTRIC CYAN POSTER THEME */}
      <section
        id="vx-hero"
        className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 overflow-hidden border-b-2 border-[#38BDF8]/40"
        style={{
          background:
            'radial-gradient(circle at 14% 22%, rgba(56,189,248,0.18) 0%, transparent 42%), radial-gradient(circle at 86% 80%, rgba(29,78,216,0.16) 0%, transparent 46%), linear-gradient(180deg, #F1F5FA 0%, #DCE4F0 100%)'
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Top Partner Logos Bar — Endless Left-to-Right Scroll */}
          <style>{`
            @keyframes vxMarqueeLTR {
              0% { transform: translateX(-50%); }
              100% { transform: translateX(0); }
            }
          `}</style>
          <div className="mb-7 rounded-2xl bg-white/95 border border-[#38BDF8]/50 shadow-sm py-2.5 overflow-hidden relative">
            <div className="absolute top-0 bottom-0 left-0 w-10 sm:w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
            <div className="absolute top-0 bottom-0 right-0 w-10 sm:w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
            <div
              className="flex w-max items-center"
              style={{ animation: 'vxMarqueeLTR 24s linear infinite' }}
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
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#0B1638] border border-[#DDAF32]/80 shadow-xs">
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#FFD76A]">
                ASEMIC 2K27 Proudly Presents
              </span>
            </div>

            {/* Event Logo */}
            <div className="mt-5 flex justify-center">
              <img
                src={voltixLogo}
                alt="VOLTIX"
                className="h-24 sm:h-32 md:h-40 w-auto max-w-[88vw] object-contain drop-shadow-md"
              />
            </div>

            <p
              className="mt-3 text-base sm:text-xl font-extrabold tracking-wide text-[#0B1638]"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Solve it. <span className="text-[#1D4ED8]">Build it.</span> Present it.
            </p>

            <p className="mt-3 text-sm sm:text-base text-[#1E293B] max-w-2xl mx-auto leading-relaxed">
              A three-round technical challenge by <strong>IEEE Power &amp; Energy Society</strong> and the{' '}
              <strong>Department of EEE</strong> — test your circuit decoding speed, build working prototypes on
              the event platform, and pitch power &amp; energy solutions.
            </p>

            {/* Dark Tech Bar: Date / Time / Venue (Poster Style) */}
            <div className="mt-6 rounded-2xl bg-gradient-to-r from-[#0B1638] via-[#13224D] to-[#0B1638] border-2 border-[#38BDF8]/65 p-4 shadow-lg grid grid-cols-1 sm:grid-cols-3 gap-4 text-white">
              <div className="flex items-center justify-center sm:justify-start gap-3 sm:border-r sm:border-white/15 sm:pr-4">
                <div className="w-10 h-10 rounded-xl bg-[#1E3A8A] border border-[#38BDF8]/60 flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5 text-[#38BDF8]" />
                </div>
                <div className="text-left">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#38BDF8]">Date</span>
                  <span className="text-sm font-bold">20th Jan 2027</span>
                </div>
              </div>

              <div className="flex items-center justify-center sm:justify-start gap-3 sm:border-r sm:border-white/15 sm:pr-4">
                <div className="w-10 h-10 rounded-xl bg-[#1E3A8A] border border-[#38BDF8]/60 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-[#38BDF8]" />
                </div>
                <div className="text-left">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#38BDF8]">Time</span>
                  <span className="text-sm font-bold">9:00 AM – 2:30 PM</span>
                </div>
              </div>

              <div className="flex items-center justify-center sm:justify-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#1E3A8A] border border-[#38BDF8]/60 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#38BDF8]" />
                </div>
                <div className="text-left">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#38BDF8]">Venue</span>
                  <span className="text-sm font-bold">DSD Lab • Jeppiaar EduCity</span>
                </div>
              </div>
            </div>

            {/* Registration Fee Pills (Poster Style) */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
              <div className="rounded-xl bg-[#0B1638] text-white border border-[#38BDF8]/60 px-5 py-3 flex items-center justify-between shadow-sm">
                <span className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">IEEE Members</span>
                <span className="text-base font-extrabold text-white">₹100 / Team</span>
              </div>
              <div className="rounded-xl bg-[#0B1638] text-white border border-[#DDAF32]/70 px-5 py-3 flex items-center justify-between shadow-sm">
                <span className="text-xs font-bold uppercase tracking-wider text-[#FFD76A]">Non-IEEE Members</span>
                <span className="text-base font-extrabold text-white">₹150 / Team</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="https://forms.gle/uLyZEJQ9SX93SgBb8"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#050C24] via-[#13224D] to-[#1D4ED8] hover:opacity-95 text-[#FFD76A] font-semibold text-sm border-2 border-[#00D4FF]/80 shadow-lg transition-all"
              >
                <Zap className="w-4 h-4 text-[#00D4FF]" />
                <span>Register Your Team</span>
                <ExternalLink className="w-4 h-4 text-[#FFD76A]" />
              </a>

              <button
                type="button"
                onClick={() => scrollTo('#vx-rounds')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-100 text-[#050C24] font-semibold text-sm border-2 border-[#050C24]/80 shadow-sm transition-colors cursor-pointer"
              >
                <span>Explore 3 Rounds</span>
                <ChevronDown className="w-4 h-4 text-[#1D4ED8]" />
              </button>
            </div>

            {/* Event Core Focus & Competition Details Strip */}
            <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-w-3xl mx-auto">
              {[
                { label: 'Team Size', value: '2–3 Members' },
                { label: 'Mode & Venue', value: 'Offline • DSD Lab' },
                { label: 'Total Score', value: '90 Points' },
                { label: 'Winner Prize', value: '₹1,000 Cash' }
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl bg-[#050C24] text-white border border-[#00D4FF]/55 px-3 py-2.5 shadow-sm"
                >
                  <span className="block text-[9px] font-bold uppercase tracking-widest text-[#00D4FF]">{stat.label}</span>
                  <span className="text-xs sm:text-sm font-bold text-[#FFD76A]">{stat.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. THREE ROUNDS — HIGH-VOLTAGE MIDNIGHT NAVY & ELECTRIC CYAN */}
      <section id="vx-rounds" className="py-12 sm:py-16 bg-[#050C24] text-white border-b-2 border-[#00D4FF]/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-block px-5 py-1 rounded-full bg-[#00D4FF] text-[#050C24] text-[11px] font-extrabold tracking-[0.22em] uppercase shadow-md">
              Total 90 Points • 3 Rounds
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold text-white mt-3"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              The Three Rounds
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1.5 max-w-2xl mx-auto">
              Testing technical knowledge, logical thinking, speed, accuracy, engineering creativity, and presentation skills.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {roundModules.map((round) => {
              const IconComp = round.icon;
              return (
                <div
                  key={round.num}
                  className="relative rounded-2xl bg-gradient-to-b from-[#0E1B44] to-[#081230] border-2 border-[#00D4FF]/70 p-6 pt-8 shadow-[0_0_24px_rgba(0,212,255,0.12)] flex flex-col justify-between"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00D4FF] via-[#2563EB] to-[#DDAF32] rounded-t-2xl" />
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#050C24] text-[#00D4FF] text-[11px] font-bold tracking-widest uppercase border-2 border-[#00D4FF] whitespace-nowrap">
                    Round {round.num}
                  </span>

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-semibold text-[#FFD76A]">{round.time}</span>
                      <div className="w-9 h-9 rounded-lg bg-[#1D4ED8] border border-[#00D4FF]/70 flex items-center justify-center text-white">
                        <IconComp className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      {round.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#00D4FF] mt-0.5 mb-2.5">{round.subtitle}</p>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{round.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Round 1 Speed Scoring Table */}
          <div className="mt-8 max-w-3xl mx-auto rounded-2xl bg-[#13224D] border border-[#38BDF8]/50 p-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#38BDF8] text-center mb-3">
              Round 1 — Circuit Decode Speed Scoring
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {round1Slabs.map((slab) => (
                <div
                  key={slab.time}
                  className={`rounded-xl px-3 py-2.5 text-center border ${
                    slab.penalty
                      ? 'bg-rose-950/50 border-rose-400/50 text-rose-200'
                      : 'bg-[#0B1638] border-[#38BDF8]/40 text-white'
                  }`}
                >
                  <span className="block text-[10px] font-medium opacity-85">{slab.time}</span>
                  <span className={`text-sm font-extrabold ${slab.penalty ? 'text-rose-300' : 'text-[#FFD76A]'}`}>
                    {slab.pts}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. EVENT AGENDA */}
      <section id="vx-agenda" className="py-12 bg-[#F1F5FA] border-b border-slate-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-3 mb-8">
            <img src={eventScheduleImg} alt="Schedule" className="w-10 h-10 rounded-lg object-cover border border-[#38BDF8]/70" />
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#1D4ED8] block">
                20 January 2027
              </span>
              <h2 className="text-2xl font-bold text-[#0B1638]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Event Agenda
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {agendaItems.map((item) => (
              <div
                key={item.time}
                className={`rounded-xl p-4 border flex items-center gap-3 ${
                  item.highlight ? 'bg-white border-[#38BDF8]/65 shadow-xs' : 'bg-white/75 border-slate-300'
                }`}
              >
                <span className="px-2.5 py-1 rounded-md bg-[#0B1638] text-[#38BDF8] text-[11px] font-mono font-semibold shrink-0">
                  {item.time}
                </span>
                <h3 className="text-sm font-bold text-[#0B1638]">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. RULES & PRIZE */}
      <section id="vx-rules" className="py-12 bg-white border-b border-slate-300">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 rounded-2xl bg-[#F1F5FA] border-2 border-[#38BDF8]/55 p-6 shadow-xs">
            <div className="flex items-center gap-3 mb-4">
              <img src={rulesRegImg} alt="Rules" className="w-10 h-10 rounded-lg object-cover border border-[#38BDF8]/70" />
              <div>
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#1D4ED8]">Guidelines</span>
                <h2 className="text-xl font-bold text-[#0B1638]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Rules &amp; Regulations
                </h2>
              </div>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[#1E293B]">
              {event?.rules?.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#0B1638] text-[#38BDF8] text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#0B1638] to-[#1E3A8A] border-2 border-[#DDAF32]/85 p-6 text-white flex flex-col justify-between shadow-lg">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl bg-white p-1 border border-[#DDAF32] shrink-0">
                  <img src={prizeImg} alt="Winner Prize" className="w-full h-full object-contain" />
                </div>
                <div>
                  <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#FFD76A]">Cash Prize</span>
                  <h2 className="text-xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Winning Team
                  </h2>
                </div>
              </div>
              <div className="rounded-xl bg-white/10 border border-[#FFD76A]/60 p-5 text-center my-4">
                <span className="block text-xs font-bold uppercase tracking-widest text-[#38BDF8]">Winner Cash Prize</span>
                <span className="block text-3xl font-extrabold text-[#FFD76A] mt-1">₹1,000</span>
              </div>
            </div>

            <p className="text-xs text-slate-200 flex items-center justify-center gap-1.5 pt-3 border-t border-white/15">
              <Award className="w-4 h-4 text-[#FFD76A]" />
              <span>Total Competition Score: 90 Points</span>
            </p>
          </div>
        </div>
      </section>

      {/* 6. JURY — YET TO BE CONFIRMED */}
      <section id="vx-jury" className="py-10 bg-[#E8EEF7] border-b border-slate-300">
        <div className="max-w-lg mx-auto px-4 sm:px-6 text-center">
          <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#1D4ED8]">
            Evaluation Panel
          </span>
          <h2 className="text-2xl font-bold text-[#0B1638] mt-0.5 mb-5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Meet the Jury
          </h2>
          <div className="rounded-xl bg-[#0B1638] border-2 border-[#38BDF8]/65 p-6 text-white flex flex-col items-center gap-2 shadow-md">
            <UserCheck className="w-8 h-8 text-[#38BDF8]" />
            <span className="text-lg font-bold tracking-wider uppercase text-[#FFD76A]">
              Yet To Be Confirmed
            </span>
            <p className="text-xs text-slate-300">Jury member details will be announced shortly.</p>
          </div>
        </div>
      </section>

      {/* 7. EVENT COORDINATORS */}
      <section className="py-10 bg-white border-b border-slate-300">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-6">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#1D4ED8]">
              Event Leadership
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0B1638] mt-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Coordinators
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {coordinators.map((c) => (
              <div
                key={c.name}
                className="rounded-2xl bg-[#0B1638] text-white border-2 border-[#38BDF8]/60 p-4 flex items-center gap-3.5 shadow-sm"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-[#1E3A8A] border border-[#38BDF8]/70 overflow-hidden shrink-0">
                  <img
                    src={c.photo}
                    alt={c.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-[#38BDF8]">{c.role}</span>
                  <h3 className="text-base font-bold text-white truncate">{c.name}</h3>
                  <a href={`tel:${c.phone}`} className="inline-flex items-center gap-1.5 text-xs text-slate-200 hover:text-[#38BDF8] mt-1">
                    <Phone className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                    <span>{c.phone}</span>
                  </a>
                  <a href={`mailto:${c.email}`} className="flex items-center gap-1.5 text-xs text-slate-300 hover:text-[#38BDF8] truncate mt-0.5">
                    <Mail className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                    <span className="truncate">{c.email}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. IEEE SOCIETIES ENDLESS HORIZONTAL MARQUEE (CIRCULAR LOGOS) */}
      <section className="py-8 bg-gradient-to-r from-[#DCE4F0] via-[#F1F5FA] to-[#DCE4F0] border-b border-slate-300 overflow-hidden">
        <div className="relative w-full py-2 overflow-hidden">
          <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[#DCE4F0] to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[#DCE4F0] to-transparent z-10 pointer-events-none" />

          <div className="flex w-max animate-marquee pause-marquee">
            {[0, 1].map((dupIdx) => (
              <div key={dupIdx} className="flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8 shrink-0">
                {societyLogos.map((soc, idx) => (
                  <div
                    key={`${dupIdx}-${soc.alt}-${idx}`}
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white border border-[#38BDF8]/55 shadow-sm flex items-center justify-center p-3 shrink-0"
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
      <footer id="vx-contact" className="bg-[#0B1638] text-white py-9 border-t-2 border-[#38BDF8]/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <img src={asemicShortLogo} alt="ASEMIC 2K27" className="h-9 w-auto object-contain" />
            <div>
              <p className="text-sm font-bold tracking-wide">VOLTIX • ASEMIC 2K27</p>
              <p className="text-xs text-slate-300 flex items-center justify-center sm:justify-start gap-1 mt-0.5">
                <Building2 className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>IEEE PES × Dept. of EEE, Jeppiaar Engineering College</span>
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
              href="https://forms.gle/uLyZEJQ9SX93SgBb8"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-[#1E3A8A] hover:bg-[#1D4ED8] border border-[#38BDF8]/60 text-[#FFD76A] text-xs font-semibold transition-colors"
            >
              Register Now
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
