import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Clock,
  MapPin,
  Laptop,
  Phone,
  Mail,
  ChevronDown,
  Menu,
  X,
  Sparkles,
  Brain,
  Presentation,
  Building2,
  UserCheck,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import asemicShortLogo from '../assets/asemic_short_logo.png';
import sdgAiLogo from '../assets/events/sdg_ai.png';
import saadhanaImg from '../assets/sdg_ai/saadhana.png';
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
  { src: sightLogo, alt: 'IEEE SIGHT' },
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
  { name: 'Home', href: '#sdg-hero' },
  { name: 'Categories', href: '#sdg-tracks' },
  { name: 'Agenda', href: '#sdg-agenda' },
  { name: 'Problems', href: '#sdg-problems' },
  { name: 'Rules', href: '#sdg-rules' },
  { name: 'Jury', href: '#sdg-jury' },
  { name: 'Contact', href: '#sdg-contact' }
];

const problemStatements = [
  { title: 'Forest Fire Detection', question: 'How can AI detect forest fires at an early stage?' },
  { title: 'Animal Tracking', question: 'How can AI track wildlife movements and prevent habitat loss?' },
  { title: 'Biodiversity Conservation', question: 'How can AI identify and monitor different plant and animal species?' },
  { title: 'Illegal Hunting Detection', question: 'How can AI help detect and prevent illegal hunting?' },
  { title: 'Tree Health Monitoring', question: 'How can AI identify diseases affecting forest trees?' },
  { title: 'Soil Protection', question: 'How can AI detect soil degradation and prevent erosion?' },
  { title: 'Habitat Restoration', question: 'How can AI identify damaged forest areas for restoration?' },
  { title: 'Invasive Species Detection', question: 'How can AI identify harmful invasive species?' },
  { title: 'Water Resource Monitoring', question: 'How can AI monitor water availability in forest ecosystems?' },
  { title: 'Pollution Detection', question: 'How can AI detect environmental pollution in forests?' },
  { title: 'Human–Wildlife Conflict', question: 'How can AI reduce conflicts between humans and wild animals?' },
  { title: 'Smart Plantation', question: 'How can AI recommend suitable native trees for reforestation?' },
  { title: 'Ecosystem Health Prediction', question: 'How can AI predict environmental changes and help maintain forest ecosystem balance?' }
];

const agendaItems = [
  { time: '8:00 AM – 8:30 AM', title: 'Registration', highlight: false },
  { time: '8:30 AM – 9:30 AM', title: 'Inauguration', highlight: false },
  { time: '9:30 AM – 10:15 AM', title: 'Evaluation (College & School – Round 1)', highlight: true },
  { time: '10:15 AM – 10:30 AM', title: 'Tea Break', highlight: false },
  { time: '10:30 AM – 12:45 PM', title: 'School PPT Presentation', highlight: true },
  { time: '12:45 PM – 1:30 PM', title: 'Lunch Break', highlight: false },
  { time: '1:30 PM – 2:00 PM', title: 'Re-evaluation (School – Round 2)', highlight: true },
  { time: '2:00 PM – 3:00 PM', title: 'Prize Distribution & Valedictory', highlight: true }
];

const coordinators = [
  {
    name: 'Saadhana MK',
    role: 'Event Coordinator',
    phone: '7339310905',
    email: 'mksaadhana01@gmail.com',
    initials: 'SM',
    photo: saadhanaImg
  }
];

export default function SdgAiLanding({ event }) {
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.title = 'SDG AI INNOVATE — The Intelligent Solution Challenge';
    if (!document.getElementById('sdgai-fonts')) {
      const link = document.createElement('link');
      link.id = 'sdgai-fonts';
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
      className="min-h-screen bg-[#F5F0FF] text-[#1E1B4B] antialiased overflow-x-clip"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* 1. FIXED NAVIGATION BAR */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#A78BFA]/50 py-2.5'
            : 'bg-white/90 backdrop-blur-sm border-b border-[#DDD6FE] py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link to="/" aria-label="Go to Home page" className="flex items-center gap-3 shrink-0">
            <img src={asemicShortLogo} alt="ASEMIC 2K27" className="h-9 sm:h-10 w-auto object-contain" />
            <div className="hidden sm:block leading-tight border-l border-[#C4B5FD] pl-3">
              <span
                className="block text-sm font-extrabold tracking-[0.12em] text-[#1E1B4B]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                SDG AI INNOVATE
              </span>
              <span className="block text-[10px] tracking-[0.12em] uppercase text-[#6D28D9] font-semibold">
                IEEE SIGHT × AI &amp; DS
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.name}
                type="button"
                onClick={() => scrollTo(link.href)}
                className="px-3.5 py-2 rounded-lg text-sm font-medium text-[#1E1B4B]/80 hover:text-[#6D28D9] hover:bg-[#EDE9FE] transition-colors cursor-pointer"
              >
                {link.name}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1E1B4B] text-[#FBBF24] text-xs sm:text-sm font-semibold border border-[#A78BFA]/60">
              <Sparkles className="w-3.5 h-3.5 text-[#C4B5FD]" />
              <span>Team of 2–3</span>
            </span>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2 rounded-lg border border-[#C4B5FD] text-[#1E1B4B] hover:bg-[#EDE9FE]"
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
                  className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-[#1E1B4B] hover:bg-[#EDE9FE]"
                >
                  {link.name}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. HERO SECTION — PASTEL LAVENDER-LILAC + INDIGO + AMBER POSTER THEME */}
      <section
        id="sdg-hero"
        className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 overflow-hidden border-b border-[#C4B5FD]"
        style={{
          background:
            'radial-gradient(circle at 16% 24%, rgba(167,139,250,0.32) 0%, transparent 45%), radial-gradient(circle at 86% 78%, rgba(129,140,248,0.28) 0%, transparent 46%), linear-gradient(180deg, #FBF9FF 0%, #E7DDFF 100%)'
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Top Partner Logos Bar — Endless Left-to-Right Scroll */}
          <style>{`
            @keyframes sdgMarqueeLTR {
              0% { transform: translateX(-50%); }
              100% { transform: translateX(0); }
            }
          `}</style>
          <div className="mb-7 rounded-2xl bg-white/95 border border-[#C4B5FD] shadow-sm py-2.5 overflow-hidden relative">
            <div className="absolute top-0 bottom-0 left-0 w-10 sm:w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
            <div className="absolute top-0 bottom-0 right-0 w-10 sm:w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
            <div
              className="flex w-max items-center"
              style={{ animation: 'sdgMarqueeLTR 24s linear infinite' }}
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
                  <span className="px-2.5 py-1 rounded-lg bg-[#1E1B4B] text-[#FBBF24] border border-[#A78BFA]/70 text-[11px] font-bold tracking-wider uppercase shrink-0">
                    Dept. of AI &amp; DS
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
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white border border-[#DDAF32]/75 shadow-xs">
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A6B13]">
                ASEMIC 2K27 Proudly Presents
              </span>
            </div>

            {/* Event Logo */}
            <div className="mt-5 flex justify-center">
              <img
                src={sdgAiLogo}
                alt="SDG AI INNOVATE"
                className="h-28 sm:h-36 md:h-44 w-auto max-w-[90vw] object-contain drop-shadow-md"
              />
            </div>

            <p
              className="mt-3 text-base sm:text-xl font-bold text-[#1E1B4B]"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              The Intelligent Solution Challenge
            </p>

            {/* School & College Category Pills (Poster Style Lavender Pills) */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-2xl mx-auto">
              <div className="rounded-full bg-[#C4B5FD]/85 border-2 border-[#C59B38] px-6 py-3 shadow-xs">
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#312E81]">School</span>
                <span className="block text-base sm:text-lg font-extrabold tracking-wide text-[#1E1B4B]">
                  JUNIOR SPARKS
                </span>
              </div>
              <div className="rounded-full bg-[#C4B5FD]/85 border-2 border-[#C59B38] px-6 py-3 shadow-xs">
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#312E81]">College</span>
                <span className="block text-base sm:text-lg font-extrabold tracking-wide text-[#1E1B4B]">
                  AI PIONEERS
                </span>
              </div>
            </div>

            {/* Registration Fee Amber Banner (Poster Style) */}
            <div className="mt-4 max-w-xl mx-auto rounded-full bg-[#FBBF24] border-2 border-[#1E1B4B] ring-2 ring-[#DDAF32]/65 px-6 py-3 shadow-sm">
              <span className="block text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#1E1B4B]">
                Registration Fee
              </span>
              <div className="flex flex-wrap items-center justify-center gap-6 mt-0.5 text-sm sm:text-base font-extrabold text-[#1E1B4B]">
                <span>School — ₹100</span>
                <span>•</span>
                <span>College — ₹200</span>
              </div>
            </div>

            {/* Date / Time / Venue / Mode Strip (Poster Style) */}
            <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 max-w-4xl mx-auto">
              <div className="rounded-2xl bg-white/95 border-2 border-[#C59B38]/75 p-3 flex items-center gap-2.5 shadow-xs">
                <Calendar className="w-5 h-5 text-[#9A6B13] shrink-0" />
                <div className="text-left">
                  <span className="block text-[9px] font-bold uppercase tracking-wider text-[#9A6B13]">Date</span>
                  <span className="text-xs sm:text-sm font-bold text-[#1E1B4B]">20.01.2027</span>
                </div>
              </div>

              <div className="rounded-2xl bg-white/95 border-2 border-[#C59B38]/75 p-3 flex items-center gap-2.5 shadow-xs">
                <Clock className="w-5 h-5 text-[#9A6B13] shrink-0" />
                <div className="text-left">
                  <span className="block text-[9px] font-bold uppercase tracking-wider text-[#9A6B13]">Time</span>
                  <span className="text-xs sm:text-sm font-bold text-[#1E1B4B]">9:00 AM – 2:30 PM</span>
                </div>
              </div>

              <div className="rounded-2xl bg-white/95 border-2 border-[#C59B38]/75 p-3 flex items-center gap-2.5 shadow-xs">
                <MapPin className="w-5 h-5 text-[#9A6B13] shrink-0" />
                <div className="text-left">
                  <span className="block text-[9px] font-bold uppercase tracking-wider text-[#9A6B13]">Venue</span>
                  <span className="text-xs sm:text-sm font-bold text-[#1E1B4B]">AI &amp; DS Lab, EduCity</span>
                </div>
              </div>

              <div className="rounded-2xl bg-white/95 border-2 border-[#C59B38]/75 p-3 flex items-center gap-2.5 shadow-xs">
                <Laptop className="w-5 h-5 text-[#9A6B13] shrink-0" />
                <div className="text-left">
                  <span className="block text-[9px] font-bold uppercase tracking-wider text-[#9A6B13]">Mode</span>
                  <span className="text-xs sm:text-sm font-bold text-[#1E1B4B]">Offline</span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={event?.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1E1B4B] hover:bg-[#2E2A6E] text-[#FBBF24] font-semibold text-sm border-2 border-[#DDAF32] shadow-md transition-all"
              >
                <Sparkles className="w-4 h-4 text-[#FFD76A]" />
                <span>Register Your Team</span>
                <ExternalLink className="w-4 h-4 text-[#FFD76A]" />
              </a>

              <button
                type="button"
                onClick={() => scrollTo('#sdg-tracks')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-[#EDE9FE] text-[#1E1B4B] font-semibold text-sm border-2 border-[#C59B38]/80 shadow-xs transition-colors cursor-pointer"
              >
                <span>Explore Categories</span>
                <ChevronDown className="w-4 h-4 text-[#9A6B13]" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. TWO CATEGORIES & ROUNDS */}
      <section id="sdg-tracks" className="py-12 sm:py-16 bg-white border-b border-[#C59B38]/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-block px-5 py-1 rounded-full bg-[#1E1B4B] text-[#FFD76A] border border-[#DDAF32]/75 text-[11px] font-bold tracking-[0.22em] uppercase">
              Competition Categories
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] mt-3"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Two Tracks: Junior Sparks &amp; AI Pioneers
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* School Track */}
            <div className="relative overflow-hidden rounded-2xl bg-[#F5F0FF] border-2 border-[#C59B38]/75 p-6 shadow-sm">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#1E1B4B] via-[#DDAF32] to-[#7C3AED]" />
              <div className="flex items-center justify-between gap-3 mb-4 pt-1">
                <span className="px-3.5 py-1 rounded-full bg-[#1E1B4B] text-[#FFD76A] border border-[#DDAF32]/70 text-xs font-bold uppercase tracking-wider">
                  School • ₹100 / Team
                </span>
                <Presentation className="w-6 h-6 text-[#9A6B13]" />
              </div>
              <h3 className="text-xl font-bold text-[#1E1B4B]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                JUNIOR SPARKS — PPT &amp; Quiz Spark
              </h3>
              <p className="text-xs font-semibold text-[#9A6B13] mt-0.5 mb-4">
                Open to School Students (2–3 Members per Team)
              </p>
              <div className="space-y-3 text-xs sm:text-sm text-[#312E81]">
                <div className="rounded-xl bg-white border border-[#C59B38]/55 p-3.5">
                  <strong className="block text-[#1E1B4B]">PPT Presentation + Quiz Spark Round 1</strong>
                  <span>Present your SDG-aligned idea and answer the given quiz questions.</span>
                </div>
                <div className="rounded-xl bg-white border border-[#C59B38]/55 p-3.5">
                  <strong className="block text-[#1E1B4B]">Quiz Spark Round 2</strong>
                  <span>Selected qualifiers from Round 1 compete in the final question round.</span>
                </div>
              </div>
            </div>

            {/* College Track */}
            <div className="relative overflow-hidden rounded-2xl bg-[#1E1B4B] text-white border-2 border-[#DDAF32] p-6 shadow-lg">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#DDAF32] via-[#FFD76A] to-[#DDAF32]" />
              <div className="flex items-center justify-between gap-3 mb-4 pt-1">
                <span className="px-3.5 py-1 rounded-full bg-[#FBBF24] text-[#1E1B4B] text-xs font-extrabold uppercase tracking-wider">
                  College • ₹200 / Team
                </span>
                <Brain className="w-6 h-6 text-[#FFD76A]" />
              </div>
              <h3 className="text-xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                AI PIONEERS — AI Model &amp; Feature Challenge
              </h3>
              <p className="text-xs font-semibold text-[#FFD76A] mt-0.5 mb-4">
                UG Students from AI-Involved Departments (2–3 Members per Team)
              </p>
              <div className="space-y-3 text-xs sm:text-sm text-indigo-100">
                <div className="rounded-xl bg-white/10 border border-[#DDAF32]/60 p-3.5">
                  <strong className="block text-[#FFD76A]">Round 1 — AI Model Explanation</strong>
                  <span>Present and explain your prepared AI model, architecture, and SDG impact.</span>
                </div>
                <div className="rounded-xl bg-white/10 border border-[#DDAF32]/60 p-3.5">
                  <strong className="block text-[#FFD76A]">Round 2 — Live Feature Addition</strong>
                  <span>Implement and integrate new features assigned live by the Jury.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3.5 EVENT AGENDA — VERTICAL TIMELINE REDESIGN */}
      <section id="sdg-agenda" className="py-14 bg-[#F5F0FF] border-b border-[#C59B38]/40 relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-10">
            <span className="inline-block px-4 py-1 rounded-full bg-[#1E1B4B] text-[#FFD76A] border border-[#DDAF32]/75 text-[10px] font-bold tracking-[0.22em] uppercase">
              20 January 2027 • Day Flow
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] mt-2.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Event Agenda
            </h2>
            <div className="w-14 h-1 rounded-full bg-gradient-to-r from-[#1E1B4B] via-[#DDAF32] to-[#7C3AED] mx-auto mt-3" />
          </div>

          <div className="relative pl-6 sm:pl-8">
            {/* Vertical Timeline Spine */}
            <div className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-[3px] rounded-full bg-gradient-to-b from-[#1E1B4B] via-[#DDAF32] to-[#7C3AED]" />

            <div className="space-y-4">
              {agendaItems.map((item, idx) => (
                <div key={item.time} className="relative flex items-start gap-4">
                  {/* Timeline Node */}
                  <div
                    className={`absolute -left-6 sm:-left-8 top-4 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border-2 text-[10px] sm:text-xs font-extrabold shadow-sm ${
                      item.highlight
                        ? 'bg-[#1E1B4B] text-[#FFD76A] border-[#DDAF32]'
                        : 'bg-white text-[#6D28D9] border-[#A78BFA]'
                    }`}
                  >
                    {idx + 1}
                  </div>

                  {/* Milestone Card */}
                  <div
                    className={`w-full rounded-2xl p-4 sm:p-5 border-2 transition-transform hover:-translate-y-0.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 shadow-xs ${
                      item.highlight
                        ? 'bg-white border-[#C59B38]/80 shadow-md'
                        : 'bg-white/80 border-[#DDD6FE]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-mono font-bold shrink-0 ${
                          item.highlight
                            ? 'bg-[#1E1B4B] text-[#FFD76A] border border-[#DDAF32]/70'
                            : 'bg-[#EDE9FE] text-[#4C1D95] border border-[#C4B5FD]'
                        }`}
                      >
                        {item.time}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#9A6B13]">
                        {item.highlight ? 'Key Session' : 'Schedule'}
                      </span>
                    </div>

                    <h3
                      className={`text-sm sm:text-base font-bold sm:text-right ${
                        item.highlight ? 'text-[#1E1B4B]' : 'text-[#312E81]'
                      }`}
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {item.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3.75 PROBLEM STATEMENTS */}
      <section id="sdg-problems" className="py-14 bg-white border-b border-[#C59B38]/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-block px-4 py-1 rounded-full bg-[#1E1B4B] text-[#FFD76A] border border-[#DDAF32]/75 text-[10px] font-bold tracking-[0.22em] uppercase">
              13 SDG Focus Challenges
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1B4B] mt-2.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Problem Statements
            </h2>
            <div className="w-14 h-1 rounded-full bg-gradient-to-r from-[#1E1B4B] via-[#DDAF32] to-[#7C3AED] mx-auto mt-3" />
          </div>

          <div className="space-y-3">
            {problemStatements.map((ps, idx) => (
              <div
                key={ps.title}
                className="rounded-xl bg-[#F5F0FF] border-2 border-[#C59B38]/55 hover:border-[#DDAF32] px-4 py-3.5 sm:px-5 sm:py-4 flex items-start gap-4 transition-colors shadow-xs"
              >
                <span className="w-8 h-8 rounded-lg bg-[#1E1B4B] border border-[#DDAF32]/75 text-[#FFD76A] text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#1E1B4B]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {ps.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#312E81] mt-0.5">{ps.question}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. RULES & JUDGING CRITERIA */}
      <section id="sdg-rules" className="py-12 bg-[#F5F0FF] border-b border-[#C59B38]/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl bg-white border-2 border-[#C59B38]/75 p-6 shadow-xs">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#9A6B13]">Guidelines</span>
            <h2 className="text-xl font-bold text-[#1E1B4B] mt-0.5 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Eligibility &amp; Rules
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#312E81]">
              {event?.rules?.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#1E1B4B] border border-[#DDAF32]/75 text-[#FFD76A] text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-white border-2 border-[#DDAF32] p-6 shadow-xs flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#9A6B13]">Evaluation</span>
              <h2 className="text-xl font-bold text-[#1E1B4B] mt-0.5 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Judging Criteria
              </h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#312E81]">
                {event?.evaluationCriteria?.map((crit) => (
                  <li key={crit} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#9A6B13] shrink-0" />
                    <span>{crit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-6 pt-3 border-t border-[#EDE9FE] text-[11px] font-mono text-[#6D28D9] text-center">
              9:30 AM – 2:00 PM • AI &amp; DS Laboratory
            </p>
          </div>
        </div>
      </section>

      {/* 5. JURY — TO BE CONFIRMED */}
      <section id="sdg-jury" className="py-10 bg-white border-b border-[#DDD6FE]">
        <div className="max-w-lg mx-auto px-4 sm:px-6 text-center">
          <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#6D28D9]">
            Evaluation Panel
          </span>
          <h2 className="text-2xl font-bold text-[#1E1B4B] mt-0.5 mb-5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Meet the Jury
          </h2>
          <div className="rounded-xl bg-[#1E1B4B] border-2 border-[#A78BFA] p-6 text-white flex flex-col items-center gap-2 shadow-md">
            <UserCheck className="w-8 h-8 text-[#FBBF24]" />
            <span className="text-lg font-bold tracking-wider uppercase text-[#FBBF24]">
              To Be Confirmed
            </span>
            <p className="text-xs text-indigo-200">Jury member details will be announced shortly.</p>
          </div>
        </div>
      </section>

      {/* 6. EVENT COORDINATORS */}
      <section className="py-10 bg-[#F5F0FF] border-b border-[#DDD6FE]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-6">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#6D28D9]">
              Event Leadership
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-[#1E1B4B] mt-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Coordinators
            </h2>
          </div>

          <div className="max-w-md mx-auto">
            {coordinators.map((c) => (
              <div
                key={c.name}
                className="rounded-2xl bg-[#C4B5FD]/70 border-2 border-[#1E1B4B] p-4 flex items-center gap-3.5 shadow-sm"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-[#1E1B4B] border border-[#DDAF32]/75 text-[#FBBF24] font-bold text-lg flex items-center justify-center shrink-0 overflow-hidden">
                  {c.photo ? (
                    <img
                      src={c.photo}
                      alt={c.name}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    c.initials
                  )}
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-[#312E81]">{c.role}</span>
                  <h3 className="text-base font-extrabold text-[#1E1B4B] truncate">{c.name}</h3>
                  {c.phone && (
                    <a href={`tel:${c.phone}`} className="inline-flex items-center gap-1.5 text-xs text-[#1E1B4B] font-medium mt-1">
                      <Phone className="w-3.5 h-3.5 text-[#5B21B6] shrink-0" />
                      <span>{c.phone}</span>
                    </a>
                  )}
                  {c.email && (
                    <a href={`mailto:${c.email}`} className="flex items-center gap-1.5 text-xs text-[#312E81] truncate mt-0.5">
                      <Mail className="w-3.5 h-3.5 text-[#5B21B6] shrink-0" />
                      <span className="truncate">{c.email}</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. IEEE SOCIETIES ENDLESS HORIZONTAL MARQUEE (CIRCULAR LOGOS) */}
      <section className="py-8 bg-gradient-to-r from-[#E7DDFF] via-white to-[#E7DDFF] border-b border-[#C4B5FD] overflow-hidden">
        <div className="relative w-full py-2 overflow-hidden">
          <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[#E7DDFF] to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[#E7DDFF] to-transparent z-10 pointer-events-none" />

          <div className="flex w-max animate-marquee pause-marquee">
            {[0, 1].map((dupIdx) => (
              <div key={dupIdx} className="flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8 shrink-0">
                {societyLogos.map((soc, idx) => (
                  <div
                    key={`${dupIdx}-${soc.alt}-${idx}`}
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white border-2 border-[#A78BFA]/70 shadow-sm flex items-center justify-center p-3 shrink-0"
                  >
                    <img src={soc.src} alt={soc.alt} className="w-full h-full object-contain" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer id="sdg-contact" className="bg-[#1E1B4B] text-white py-9 border-t-2 border-[#FBBF24]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <img src={asemicShortLogo} alt="ASEMIC 2K27" className="h-9 w-auto object-contain" />
            <div>
              <p className="text-sm font-bold tracking-wide">SDG AI INNOVATE • ASEMIC 2K27</p>
              <p className="text-xs text-indigo-200 flex items-center justify-center sm:justify-start gap-1 mt-0.5">
                <Building2 className="w-3.5 h-3.5 text-[#FBBF24]" />
                <span>IEEE SIGHT × Dept. of AI &amp; DS, Jeppiaar Engineering College</span>
              </p>
            </div>
          </div>

          <Link
            to="/"
            className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-[#A78BFA]/60 text-xs font-semibold transition-colors"
          >
            Back to ASEMIC 2K27
          </Link>
        </div>
      </footer>
    </div>
  );
}
