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
  Gavel,
  Cpu,
  Radio,
  Presentation,
  ExternalLink,
  Building2,
  UserCheck,
  Award,
  Linkedin
} from 'lucide-react';
import asemicShortLogo from '../assets/asemic_short_logo.png';
import bidsAndBitsLogo from '../assets/events/bids_and_bits.png';
import shivaImg from '../assets/bids_and_bits/shiva.png';
import keerthanaImg from '../assets/bids_and_bits/keerthana.png';
import eceLogo from '../assets/bids_and_bits/ece_logo.png';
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
import registrationFeeImg from '../assets/revanta/registration_fee.jpg';
import prizeImg from '../assets/revanta/prize.jpg';
import challengeOverviewImg from '../assets/revanta/challenge_overview.jpg';
import eventScheduleImg from '../assets/revanta/event_schedule_and_rounds.jpg';
import rulesRegImg from '../assets/revanta/rules_and_regulation.jpg';

const heroPartnerLogos = [
  { src: jecLogo, alt: 'Jeppiaar Engineering College' },
  { src: ieeeLogo, alt: 'IEEE' },
  { src: sacLogo, alt: 'IEEE SAC' },
  { src: spsLogo, alt: 'IEEE Signal Processing Society' },
  { src: eceLogo, alt: 'Department of ECE' },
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
  { name: 'Home', href: '#bb-hero' },
  { name: 'Rounds', href: '#bb-rounds' },
  { name: 'Agenda', href: '#bb-agenda' },
  { name: 'Rules', href: '#bb-rules' },
  { name: 'Jury', href: '#bb-jury' },
  { name: 'Contact', href: '#bb-contact' }
];

const roundModules = [
  {
    num: '01',
    time: '9:45 AM – 10:15 AM',
    title: 'Signal Escape',
    subtitle: 'Quiz Challenge',
    icon: Radio,
    highlight: false,
    desc: 'Solve escape-room themed quiz questions and puzzles on signals, communication systems, and basic electronics.',
    tags: ['Escape Room', 'Signals', 'Quiz']
  },
  {
    num: '02',
    time: '10:30 AM – 11:00 AM',
    title: 'The Component Auction',
    subtitle: 'Strategic Bidding',
    icon: Gavel,
    highlight: true,
    desc: 'Receive a development board and bid for electronic components within a fixed budget; mystery components must be used.',
    tags: ['Fixed Budget', 'Dev Board', 'Mystery Parts']
  },
  {
    num: '03',
    time: '11:00 AM – 12:45 PM',
    title: 'Build & Decode',
    subtitle: 'Circuit & Signal Hack',
    icon: Cpu,
    highlight: false,
    desc: 'Design and build a working circuit, incorporate mystery components, and unlock an extra part via signal-decoding tasks.',
    tags: ['Circuit Build', 'Signal Decode', 'Bonus Part']
  },
  {
    num: '04',
    time: '1:30 PM – 2:30 PM',
    title: 'Pitch Your Innovation',
    subtitle: 'Prototype Showcase',
    icon: Presentation,
    highlight: true,
    desc: 'Present your prototype to the jury, explaining the concept, working principle, features, and real-world applications.',
    tags: ['Live Pitch', 'Jury Q&A', 'Applications']
  }
];

const agendaItems = [
  { time: '9:00 – 9:30 AM', title: 'Registration & Reporting', sub: 'Team check-in at VLSI Lab' },
  { time: '9:30 – 9:45 AM', title: 'Photo Session', sub: 'Official team & symposium group photograph' },
  { time: '9:45 – 10:15 AM', title: 'Round 1 – Signal Escape', sub: 'Escape-room quiz on signals & basic electronics', highlight: true },
  { time: '10:15 – 10:30 AM', title: 'Break', sub: 'Short refreshment break' },
  { time: '10:30 – 11:00 AM', title: 'Round 2 – The Component Auction', sub: 'Strategic bidding within fixed team budget', highlight: true },
  { time: '11:00 AM – 12:45 PM', title: 'Round 3 – Build & Decode', sub: 'Circuit construction & signal-decoding bonus unlock', highlight: true },
  { time: '12:45 – 1:30 PM', title: 'Lunch Break', sub: 'Afternoon recess' },
  { time: '1:30 – 2:30 PM', title: 'Round 4 – Pitch Your Innovation & Results', sub: 'Jury prototype pitches & winner announcement', highlight: true }
];

const studentLeads = [
  { name: 'Shiva Sankar J', role: 'Student Event Lead', phone: '9940619739', email: 'shivasankar1012@gmail.com', photo: shivaImg },
  { name: 'Keerthana G', role: 'Student Event Co-Lead', phone: '7339493747', email: '', photo: keerthanaImg }
];

export default function BidsAndBitsLanding({ event }) {
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.title = 'BIDS AND BITS — Bid It. Build It. Pitch It.';
    if (!document.getElementById('bidsbits-fonts')) {
      const link = document.createElement('link');
      link.id = 'bidsbits-fonts';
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

  const getInitials = (name) =>
    name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0].toUpperCase())
      .join('');

  return (
    <div
      className="min-h-screen bg-[#FAF8FF] text-[#111D5E] antialiased overflow-x-clip"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* 1. FIXED NAVIGATION BAR */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#C59B38]/45 py-2.5'
            : 'bg-white/90 backdrop-blur-sm border-b border-[#DDD6FE] py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link to="/" aria-label="Go to Home page" className="flex items-center gap-3 shrink-0">
            <img src={asemicShortLogo} alt="ASEMIC 2K27" className="h-9 sm:h-10 w-auto object-contain" />
            <div className="hidden sm:block leading-tight border-l border-[#DDD6FE] pl-3">
              <span
                className="block text-sm font-extrabold tracking-[0.12em] text-[#111D5E]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                BIDS &amp; BITS
              </span>
              <span className="block text-[10px] tracking-[0.12em] uppercase text-[#6D28D9] font-semibold">
                IEEE SPS × ECE
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.name}
                type="button"
                onClick={() => scrollTo(link.href)}
                className="px-3.5 py-2 rounded-lg text-sm font-medium text-[#111D5E]/80 hover:text-[#6D28D9] hover:bg-[#F3EEFF] transition-colors cursor-pointer"
              >
                {link.name}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="https://forms.gle/1gNFs9XWZNz4MAiY7"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-[#5B21B6] to-[#7C3AED] hover:from-[#4C1D95] hover:to-[#6D28D9] text-white text-xs sm:text-sm font-semibold border border-[#DDAF32]/70 shadow-sm transition-all"
            >
              <span>Register</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#FFD76A]" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2 rounded-lg border border-[#DDD6FE] text-[#111D5E] hover:bg-[#F3EEFF]"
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
              className="lg:hidden bg-white border-t border-[#DDD6FE] px-4 py-3 space-y-1"
            >
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  type="button"
                  onClick={() => scrollTo(link.href)}
                  className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-[#111D5E] hover:bg-[#F3EEFF]"
                >
                  {link.name}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. HERO SECTION — WHITE & SOFT LAVENDER WITH PURPLE + NAVY + GOLD POSTER THEME */}
      <section
        id="bb-hero"
        className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 overflow-hidden border-b border-[#C59B38]/40"
        style={{
          background:
            'radial-gradient(circle at 12% 18%, rgba(124,58,237,0.12) 0%, transparent 45%), radial-gradient(circle at 88% 82%, rgba(109,40,217,0.14) 0%, transparent 48%), linear-gradient(180deg, #FFFFFF 0%, #F5F1FF 100%)'
        }}
      >
        {/* Subtle decorative gavel & circuit corner accents */}
        <svg
          aria-hidden="true"
          viewBox="0 0 220 220"
          className="pointer-events-none hidden md:block absolute -right-8 top-24 w-56 h-56 text-[#6D28D9]/10"
          fill="none"
        >
          <circle cx="110" cy="110" r="90" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
          <path d="M55 110 H165 M110 55 V165" stroke="currentColor" strokeWidth="1" />
          <rect x="78" y="78" width="64" height="64" rx="10" stroke="currentColor" strokeWidth="2" />
        </svg>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Top Partner Logos Bar — Endless Left-to-Right Scroll */}
          <style>{`
            @keyframes bbMarqueeLTR {
              0% { transform: translateX(-50%); }
              100% { transform: translateX(0); }
            }
          `}</style>
          <div className="mb-7 rounded-2xl bg-white/95 border border-[#C59B38]/45 shadow-sm py-2.5 overflow-hidden relative">
            <div className="absolute top-0 bottom-0 left-0 w-10 sm:w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
            <div className="absolute top-0 bottom-0 right-0 w-10 sm:w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
            <div
              className="flex w-max items-center"
              style={{ animation: 'bbMarqueeLTR 24s linear infinite' }}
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

          {/* Center Hero Content */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-center max-w-4xl mx-auto"
          >
            {/* ASEMIC 2K27 Presents */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#DDAF32]/70 shadow-xs">
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A6B13]">
                ASEMIC 2K27 Presents
              </span>
            </div>

            {/* Event Logo */}
            <div className="mt-5 flex justify-center">
              <img
                src={bidsAndBitsLogo}
                alt="BIDS AND BITS"
                className="h-20 sm:h-24 md:h-28 w-auto max-w-[85vw] object-contain drop-shadow-sm rounded-xl"
              />
            </div>

            <p
              className="mt-4 text-base sm:text-xl font-bold italic tracking-wide text-[#111D5E]"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Bid It. <span className="text-[#6D28D9]">Build It.</span> Pitch It.
            </p>

            <p className="mt-4 text-sm sm:text-base text-[#3F4568] max-w-2xl mx-auto leading-relaxed">
              A one-day hands-on electronics build-a-thon in four rounds: solve a signal-themed escape room,
              bid strategically for components, build a working circuit while decoding hidden signals, and pitch
              your prototype to the jury.
            </p>

            {/* CTAs */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="https://forms.gle/1gNFs9XWZNz4MAiY7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#111D5E] via-[#5B21B6] to-[#6D28D9] hover:opacity-95 text-white font-semibold text-sm border border-[#DDAF32]/80 shadow-md transition-all"
              >
                <span>Register Your Team</span>
                <ExternalLink className="w-4 h-4 text-[#FFD76A]" />
              </a>

              <button
                type="button"
                onClick={() => scrollTo('#bb-rounds')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-[#F3EEFF] text-[#111D5E] font-semibold text-sm border border-[#C59B38]/70 shadow-xs transition-colors cursor-pointer"
              >
                <span>Explore 4 Rounds</span>
                <ChevronDown className="w-4 h-4 text-[#9A6B13]" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. QUICK METRICS BAR */}
      <section className="py-8 bg-white border-b border-[#C59B38]/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl bg-[#FAF8FF] border border-[#C59B38]/60 p-4 flex items-center gap-3.5 shadow-xs">
            <div className="w-11 h-11 rounded-lg bg-[#F3EEFF] border border-[#DDAF32]/70 flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5 text-[#6D28D9]" />
            </div>
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#9A6B13]">Registration Deadline</span>
              <span className="text-sm font-bold text-[#111D5E]">18 January 2027</span>
            </div>
          </div>

          <div className="rounded-xl bg-[#FAF8FF] border border-[#C59B38]/60 p-4 flex items-center gap-3.5 shadow-xs">
            <img src={registrationFeeImg} alt="Registration Fee" className="w-11 h-11 rounded-lg object-cover border border-[#DDAF32]/70 shrink-0" />
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#9A6B13]">Team Size &amp; Fee</span>
              <span className="block text-sm font-bold text-[#111D5E]">2–3 Members</span>
              <span className="block text-xs font-semibold text-[#5B21B6]">IEEE: ₹100 | Non-IEEE: ₹150</span>
            </div>
          </div>

          <div className="rounded-xl bg-[#FAF8FF] border border-[#C59B38]/60 p-4 flex items-center gap-3.5 shadow-xs">
            <img src={challengeOverviewImg} alt="Eligibility" className="w-11 h-11 rounded-lg object-cover border border-[#DDAF32]/70 shrink-0" />
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#9A6B13]">Eligibility</span>
              <span className="text-sm font-bold text-[#111D5E]">Open to All College Students (Any Year / Dept.)</span>
            </div>
          </div>

          <div className="rounded-xl bg-[#FAF8FF] border border-[#C59B38]/60 p-4 flex items-center gap-3.5 shadow-xs">
            <div className="w-11 h-11 rounded-lg bg-[#F3EEFF] border border-[#DDAF32]/70 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-[#6D28D9]" />
            </div>
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#9A6B13]">Venue</span>
              <span className="text-sm font-bold text-[#111D5E]">VLSI Lab</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. EVENT ROUNDS — 4 ROUND CARDS MATCHING POSTER */}
      <section id="bb-rounds" className="py-12 sm:py-16 bg-[#F5F1FF] border-b border-[#C59B38]/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-block px-5 py-1 rounded-full bg-gradient-to-r from-[#111D5E] to-[#5B21B6] text-[#FFD76A] text-[11px] font-bold tracking-[0.22em] uppercase border border-[#DDAF32]/75 shadow-xs">
              Event Rounds
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#111D5E] mt-3"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Four Stages from Auction to Prototype
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {roundModules.map((round) => {
              const IconComp = round.icon;
              return (
                <div
                  key={round.num}
                  className={`relative rounded-2xl bg-white p-5 pt-7 border-2 shadow-sm flex flex-col justify-between transition-transform hover:-translate-y-1 ${
                    round.highlight ? 'border-[#C59B38]' : 'border-[#C59B38]/65'
                  }`}
                >
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#5B21B6] to-[#7C3AED] text-white text-[11px] font-bold tracking-widest uppercase border border-[#FFD76A]/85 shadow-xs whitespace-nowrap">
                    Round {round.num}
                  </span>

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-semibold text-[#9A6B13]">{round.time}</span>
                      <div className="w-8 h-8 rounded-lg bg-[#F3EEFF] border border-[#DDAF32]/60 flex items-center justify-center text-[#5B21B6]">
                        <IconComp className="w-4 h-4" />
                      </div>
                    </div>

                    <h3
                      className="text-lg font-bold text-[#111D5E] leading-snug"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {round.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#6D28D9] mt-0.5 mb-2.5">({round.subtitle})</p>
                    <p className="text-xs sm:text-sm text-[#43496B] leading-relaxed">{round.desc}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#DDAF32]/30 flex flex-wrap gap-1.5">
                    {round.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md bg-[#FAF8FF] border border-[#C59B38]/45 text-[#5B21B6] text-[10px] font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. EVENT AGENDA / SCHEDULE */}
      <section id="bb-agenda" className="py-12 bg-white border-b border-[#C59B38]/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-3 mb-8 text-center">
            <img src={eventScheduleImg} alt="Schedule" className="w-10 h-10 rounded-lg object-cover border border-[#DDAF32]/75" />
            <div className="text-left">
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#9A6B13] block">
                20 January 2027
              </span>
              <h2
                className="text-2xl font-bold text-[#111D5E]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Event Agenda
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {agendaItems.map((item) => (
              <div
                key={item.time}
                className={`rounded-xl p-4 border flex items-start gap-3 ${
                  item.highlight
                    ? 'bg-[#FAF8FF] border-[#C59B38]/65'
                    : 'bg-white border-[#C59B38]/35'
                }`}
              >
                <span className="px-2.5 py-1 rounded-md bg-[#111D5E] text-[#FFD76A] border border-[#DDAF32]/60 text-[11px] font-mono font-semibold shrink-0">
                  {item.time}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#111D5E]">{item.title}</h3>
                  <p className="text-xs text-[#4B5278] mt-0.5">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. RULES & REGULATIONS */}
      <section id="bb-rules" className="py-12 bg-[#FAF8FF] border-b border-[#C59B38]/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Rules */}
          <div className="rounded-2xl bg-white border-2 border-[#C59B38]/60 p-6 shadow-xs">
            <div className="flex items-center gap-3 mb-4">
              <img src={rulesRegImg} alt="Rules" className="w-10 h-10 rounded-lg object-cover border border-[#DDAF32]/75" />
              <div>
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#9A6B13]">Guidelines</span>
                <h2 className="text-xl font-bold text-[#111D5E]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Rules &amp; Regulations
                </h2>
              </div>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[#3F4568]">
              {event?.rules?.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#F3EEFF] border border-[#C59B38]/60 text-[#5B21B6] text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. CASH PRIZES & MEDALS BANNER */}
      <section className="py-10 bg-white border-b border-[#C59B38]/40">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl bg-gradient-to-r from-[#111D5E] via-[#4C1D95] to-[#111D5E] border-2 border-[#DDAF32]/80 p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-5 text-white">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white p-1 border border-[#DDAF32] shrink-0">
                <img src={prizeImg} alt="Prizes" className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#FFD76A] block">
                  Awards &amp; Recognition
                </span>
                <h2 className="text-xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Winning Team
                </h2>
                <p className="text-xs text-purple-200 mt-0.5 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-[#FFD76A]" />
                  <span>Medals for Winner &amp; Runner-up Teams</span>
                </p>
              </div>
            </div>

            <div className="px-5 py-2.5 rounded-xl bg-white/15 border border-[#FFD76A]/65 text-center shrink-0">
              <span className="block text-[9px] font-bold uppercase tracking-widest text-[#FFD76A]">Winner Cash Prize</span>
              <span className="text-xl font-bold text-white">₹1,000</span>
            </div>
          </div>
        </div>
      </section>

      {/* 8. JURY — CONFIRMED INDUSTRY PANEL */}
      <section id="bb-jury" className="py-12 bg-[#FAF8FF] border-b border-[#C59B38]/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#9A6B13]">
              Evaluation Panel
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#111D5E] mt-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Meet the Jury
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
            {event?.juryMembers?.map((jury) => (
              <div
                key={jury.name}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#111D5E] to-[#5B21B6] text-white border-2 border-[#DDAF32]/85 p-7 shadow-lg flex flex-col items-center text-center justify-between"
              >
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#DDAF32] via-[#FFD76A] to-[#DDAF32]" />
                <div className="flex flex-col items-center">
                  <div className="w-28 h-28 rounded-full bg-white border-[3px] border-[#FFD76A] overflow-hidden shadow-md mb-4 flex items-center justify-center">
                    {jury.photo ? (
                      <img
                        src={jury.photo}
                        alt={jury.name}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <UserCheck className="w-10 h-10 text-[#5B21B6]" />
                    )}
                  </div>
                  <span className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-0.5 rounded-full bg-[#DDAF32] text-[#111D5E] mb-2">
                    Industry Jury
                  </span>
                  <h3
                    className="text-xl sm:text-2xl font-bold text-white tracking-tight"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {jury.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#FFD76A] mt-1">
                    {jury.designation}
                  </p>
                  <p className="text-xs sm:text-sm text-purple-100 mt-1">
                    {jury.organization}
                  </p>
                </div>

                {jury.linkedin && (
                  <div className="mt-5 pt-4 border-t border-white/15 w-full flex justify-center">
                    <a
                      href={jury.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0A66C2] hover:bg-[#004182] text-white text-xs font-semibold transition-colors shadow-sm"
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                      <span>LinkedIn Profile</span>
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. EVENT LEADERSHIP & COORDINATORS */}
      <section className="py-10 bg-white border-b border-[#C59B38]/40">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-6">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#9A6B13]">
              Event Leadership
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-[#111D5E] mt-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Coordinators
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Student Leads */}
            {studentLeads.map((lead) => (
              <div
                key={lead.name}
                className="rounded-xl bg-[#FAF8FF] border-2 border-[#C59B38]/70 p-4 flex items-center gap-3.5 shadow-xs"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-gradient-to-br from-[#111D5E] to-[#6D28D9] border border-[#DDAF32]/80 text-[#FFD76A] font-bold text-base flex items-center justify-center shrink-0 overflow-hidden">
                  {lead.photo ? (
                    <img
                      src={lead.photo}
                      alt={lead.name}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    getInitials(lead.name)
                  )}
                </div>
                <div className="min-w-0">
                  <span className="block text-[9px] font-bold uppercase tracking-wider text-[#9A6B13]">{lead.role}</span>
                  <h3 className="text-sm font-bold text-[#111D5E] truncate">{lead.name}</h3>
                  <a href={`tel:${lead.phone}`} className="inline-flex items-center gap-1 text-[11px] text-[#5B21B6] font-medium mt-1">
                    <Phone className="w-3 h-3 text-[#9A6B13]" />
                    <span>{lead.phone}</span>
                  </a>
                  {lead.email && (
                    <a href={`mailto:${lead.email}`} className="flex items-center gap-1 text-[11px] text-[#4B5278] truncate mt-0.5">
                      <Mail className="w-3 h-3 text-[#9A6B13] shrink-0" />
                      <span className="truncate">{lead.email}</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. IEEE SOCIETIES ENDLESS HORIZONTAL MARQUEE (CIRCULAR LOGOS) */}
      <section className="py-8 bg-gradient-to-r from-[#F5F1FF] via-white to-[#F5F1FF] border-b border-[#C59B38]/40 overflow-hidden">
        <div className="relative w-full py-2 overflow-hidden">
          <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[#F5F1FF] to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[#F5F1FF] to-transparent z-10 pointer-events-none" />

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

      {/* 11. FOOTER */}
      <footer id="bb-contact" className="bg-[#111D5E] text-white py-9 border-t border-[#DDAF32]/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <img src={asemicShortLogo} alt="ASEMIC 2K27" className="h-9 w-auto object-contain" />
            <div>
              <p className="text-sm font-bold tracking-wide">BIDS AND BITS • ASEMIC 2K27</p>
              <p className="text-xs text-purple-200 flex items-center justify-center sm:justify-start gap-1 mt-0.5">
                <Building2 className="w-3.5 h-3.5 text-[#FFD76A]" />
                <span>IEEE SPS × Dept. of ECE, Jeppiaar Engineering College</span>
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
              href="https://forms.gle/1gNFs9XWZNz4MAiY7"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-[#6D28D9] hover:bg-[#7C3AED] border border-[#FFD76A]/70 text-xs font-semibold transition-colors"
            >
              Register Now
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
