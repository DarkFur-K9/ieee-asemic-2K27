import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Clock,
  ExternalLink,
  CheckCircle2,
  Phone,
  Mail,
  Instagram,
  Linkedin,
  Twitter,
  ChevronDown,
  ArrowRight,
  ArrowDown,
  Play,
  Flag,
  AlertTriangle,
  MapPin,
  Menu,
  X,
  Dna,
  UserCheck
} from 'lucide-react';
import { symposiumData } from '../data/symposium';
import asemicShortLogo from '../assets/asemic_short_logo.png';
import jecLogo from '../assets/revanta/01_jec_logo.png';
import ieeeLogo from '../assets/revanta/02_ieee_logo.png';
import biotechLogo from '../assets/revanta/04_bio_tech_logo.png';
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
import eventDateImg from '../assets/revanta/event_date_and_time.jpg';
import registrationFeeImg from '../assets/revanta/registration_fee.jpg';
import prizeImg from '../assets/revanta/prize.jpg';
import challengeOverviewImg from '../assets/revanta/challenge_overview.jpg';
import eventScheduleImg from '../assets/revanta/event_schedule_and_rounds.jpg';
import rulesRegImg from '../assets/revanta/rules_and_regulation.jpg';
import judgingCriteriaImg from '../assets/revanta/judging_criteria.jpg';

const headerLogos = [
  { src: jecLogo, alt: 'Jeppiaar Engineering College' },
  { src: ieeeLogo, alt: 'IEEE' },
  { src: biotechLogo, alt: 'Department of Biotechnology' },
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
  { name: 'Home', href: '#rev-hero' },
  { name: 'Challenge', href: '#rev-challenge' },
  { name: 'Agenda', href: '#rev-agenda' },
  { name: 'Rules', href: '#rev-rules' },
  { name: 'Jury', href: '#rev-jury' },
  { name: 'Contact', href: '#rev-contact' }
];

const challengeSteps = [
  {
    num: '01',
    title: 'Product Selection',
    points: [
      'Teams randomly receive a failed commercial product.',
      'Products cannot be exchanged or swapped.',
      'Products must have failed or left the market due to biological reasons.'
    ]
  },
  {
    num: '02',
    title: 'Root-Cause Investigation',
    points: [
      'Investigate why the product failed.',
      'Understand the biological reasons behind its market failure.',
      'Identify the exact underlying problem.'
    ]
  },
  {
    num: '03',
    title: 'Engineering a Solution',
    points: [
      'Develop a practical biological or technical solution.',
      'Focus on safety, feasibility and effectiveness.',
      'Address the identified root cause.'
    ]
  },
  {
    num: '04',
    title: 'Product Relaunch Strategy',
    points: [
      'Create a refined relaunch advertisement.',
      'Rebuild public trust.',
      "Communicate the improved product's value."
    ]
  }
];

const officialRules = [
  { num: '01', title: 'Participation', desc: 'Students can participate individually or in teams of 2–3 members (Maximum 15 teams).' },
  { num: '02', title: 'Product Allocation', desc: 'Products will be assigned randomly during the topic selection slot; topic swaps are not allowed.' },
  { num: '03', title: 'Presentation Requirements', desc: 'Keep the presentation simple (6–8 slides) covering failure reason, new solution, relaunch ad, and legal steps.' },
  { num: '04', title: 'Tools & Originality', desc: 'Teams may use PowerPoint, Canva, or Google Slides. Copied or plagiarised content will lead to disqualification.' },
  { num: '05', title: 'Submission & Timing', desc: 'Submit the final PPT before 12:15 PM. Each team gets 5 minutes to present and 2 minutes for Q&A.' },
  { num: '06', title: 'Final Decision', desc: "The judges' decision will be final and binding." }
];

const judgingPillars = [
  { num: '01', name: 'Biological Root-Cause Analysis', pct: 30, bar: 'from-[#176B9B] to-[#43C5D8]' },
  { num: '02', name: 'Solution Feasibility & Bio-Safety', pct: 30, bar: 'from-[#43C5D8] to-[#176B9B]' },
  { num: '03', name: 'Refined Advertisement', pct: 20, bar: 'from-[#7665C5] to-[#A83D91]' },
  { num: '04', name: 'Presentation & Q&A', pct: 20, bar: 'from-[#10294B] to-[#DDAF32]' }
];

export default function RevantaLanding({ event }) {
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const studentLeads = event.customContacts?.studentLeads || [];

  useEffect(() => {
    document.title = 'REVANTA 2027 — Rethink. Reengineer. Relaunch.';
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
      .map((part) => part[0].toUpperCase())
      .join('');

  return (
    <div className="min-h-screen bg-[#F9FCFD] text-[#35465B] font-sans antialiased overflow-x-clip relative">
      {/* Subtle Animated Biotechnology Background Elements */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
        <motion.svg
          animate={shouldReduceMotion ? {} : { y: [0, -14, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-32 left-[3%] w-16 h-16 text-[#10294B] opacity-[0.14]"
          viewBox="0 0 64 64"
          fill="none"
        >
          <circle cx="32" cy="32" r="14" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="32" cy="32" r="5" stroke="#176B9B" strokeWidth="1.5" />
          <path d="M32 10V18M32 46V54M10 32H18M46 32H54" stroke="#7665C5" strokeWidth="1.4" strokeLinecap="round" />
        </motion.svg>

        <motion.svg
          animate={shouldReduceMotion ? {} : { y: [0, 16, 0], rotate: [10, 18, 10] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden lg:block absolute top-44 right-[4%] w-12 h-24 text-[#10294B] opacity-[0.14]"
          viewBox="0 0 56 112"
          fill="none"
        >
          <path d="M14 8C14 28 42 28 42 48C42 68 14 68 14 88C14 98 22 104 28 106" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M42 8C42 28 14 28 14 48C14 68 42 68 42 88C42 98 34 104 28 106" stroke="#A83D91" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="18" y1="24" x2="38" y2="24" stroke="#176B9B" strokeWidth="1.4" />
          <line x1="18" y1="52" x2="38" y2="52" stroke="#176B9B" strokeWidth="1.4" />
          <line x1="18" y1="80" x2="38" y2="80" stroke="#176B9B" strokeWidth="1.4" />
        </motion.svg>

        <motion.svg
          animate={shouldReduceMotion ? {} : { y: [0, -16, 0], rotate: [-12, -4, -12] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden md:block absolute bottom-28 left-[4%] w-14 h-28 text-[#10294B] opacity-[0.14]"
          viewBox="0 0 56 112"
          fill="none"
        >
          <path d="M14 8C14 28 42 28 42 48C42 68 14 68 14 88C14 98 22 104 28 106" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M42 8C42 28 14 28 14 48C14 68 42 68 42 88C42 98 34 104 28 106" stroke="#7665C5" strokeWidth="1.8" strokeLinecap="round" />
        </motion.svg>
      </div>

      {/* 1. FIXED NAVIGATION BAR (Matching Other Events) */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#DDAF32]/45 py-2.5'
            : 'bg-white/90 backdrop-blur-sm border-b border-[#43C5D8]/30 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link to="/" aria-label="Go to Home page" className="flex items-center gap-3 shrink-0">
            <img src={asemicShortLogo} alt="ASEMIC 2K27" className="h-9 sm:h-10 w-auto object-contain" />
            <div className="hidden sm:block leading-tight border-l border-slate-200 pl-3">
              <span className="block text-sm font-serif font-bold tracking-wider text-[#10294B]">
                REVANTA 2027
              </span>
              <span className="block text-[10px] tracking-[0.14em] uppercase text-[#176B9B] font-semibold">
                IEEE EMBS × Biotechnology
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
                className="px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#35465B] hover:text-[#176B9B] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {event.googleFormUrl && (
              <a
                href={event.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#10294B] hover:bg-[#176B9B] text-white text-xs font-bold tracking-wide border border-[#DDAF32]/50 transition-colors"
              >
                <span>Register Now</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#FFD76A]" />
              </a>
            )}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg text-[#10294B] hover:bg-[#EAF6F8]"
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
              className="lg:hidden bg-white border-t border-slate-200 px-4 py-3 space-y-1 overflow-hidden shadow-md"
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                  className="block px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wide text-[#10294B] hover:bg-[#EAF6F8]"
                >
                  {link.name}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. HERO SECTION — ICY BLUE + GOLD DETAILING + ENDLESS PARTNER STRIP */}
      <section
        id="rev-hero"
        className="relative pt-24 pb-24 lg:pt-28 lg:pb-28 bg-gradient-to-b from-[#EAF6F8] via-[#F2FAFC] to-[#F9FCFD] border-b border-[#DDAF32]/45 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(23,107,155,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(23,107,155,0.05) 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}
        />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#43C5D8]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 -right-24 w-96 h-96 bg-[#7665C5]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Endless Scrolling Institutional Partner Strip (Unified with Other Events) */}
          <div className="mb-10 bg-white/95 rounded-2xl border border-[#43C5D8]/35 shadow-sm px-2 sm:px-4 py-2.5 sm:py-3 overflow-hidden relative">
            <div className="absolute top-0 bottom-0 left-0 w-8 sm:w-14 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
            <div className="absolute top-0 bottom-0 right-0 w-8 sm:w-14 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
            <div className="flex w-max animate-marquee pause-marquee">
              {[0, 1].map((dupIdx) => (
                <div key={dupIdx} className="flex items-center gap-6 sm:gap-10 pr-6 sm:pr-10 shrink-0">
                  {headerLogos.map((logo, idx) => (
                    <img
                      key={`${dupIdx}-${logo.alt}-${idx}`}
                      src={logo.src}
                      alt={logo.alt}
                      className="h-8 sm:h-10 lg:h-12 w-auto object-contain shrink-0"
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
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#DDAF32]/60 text-[11px] font-bold tracking-[0.18em] uppercase text-[#10294B] shadow-sm">
              <Dna className="w-3.5 h-3.5 text-[#176B9B]" />
              IEEE EMBS × Dept. of Biotechnology
            </span>

            <div className="flex items-center justify-center w-full py-1">
              {event.logo && (
                <img
                  src={event.logo}
                  alt={`${event.name} logo`}
                  className="h-24 sm:h-32 lg:h-40 w-auto max-w-full object-contain"
                />
              )}
            </div>

            <div className="inline-block px-5 py-2 rounded-full bg-[#10294B] border border-[#DDAF32]/70 text-[#FFD76A] font-mono text-xs sm:text-sm font-bold tracking-[0.2em] shadow-md">
              RETHINK. REENGINEER. RELAUNCH.
            </div>

            <p className="text-base sm:text-lg text-[#35465B] leading-relaxed max-w-2xl">
              A biotechnology-focused innovation event challenging participants to rethink failed
              commercial products, engineer safer solutions and develop practical relaunch
              strategies.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2 w-full sm:w-auto">
              {event.googleFormUrl && (
                <a
                  href={event.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#176B9B] hover:bg-[#10294B] text-white font-semibold text-sm tracking-wide shadow-lg shadow-[#176B9B]/25 transition-all flex items-center justify-center gap-2 group"
                >
                  <span>REGISTER NOW</span>
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>
              )}

              <button
                type="button"
                onClick={() => scrollTo('#rev-challenge')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white hover:bg-[#EAF6F8] text-[#10294B] font-semibold text-sm border border-[#176B9B]/25 shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <span>EXPLORE EVENT DETAILS</span>
                <ChevronDown className="w-4 h-4 text-[#176B9B]" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. FLOATING EVENT INFO STRIP (-mt-12 Overlap) */}
      <section className="relative z-20 -mt-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {/* Date & Time */}
          <div className="relative overflow-hidden p-5 rounded-2xl bg-white border border-[#C5A66A]/45 hover:border-[#DDAF32] shadow-lg transition-all flex items-start gap-4">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#176B9B] via-[#DDAF32] to-[#43C5D8]" />
            <div className="w-12 h-12 rounded-xl bg-[#EAF6F8] border border-[#C5A66A]/25 p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
              <img src={eventDateImg} alt="Event Date and Time" className="w-full h-full object-contain mix-blend-multiply" />
            </div>
            <div>
              <span className="block text-[11px] font-mono font-bold tracking-wider uppercase text-[#176B9B]">
                Event Date &amp; Time
              </span>
              <p className="text-lg font-serif font-bold text-[#10294B] mt-0.5">20 January 2027</p>
              <p className="text-xs sm:text-sm text-[#35465B] font-medium flex items-center gap-1.5 mt-1">
                <Clock className="w-3.5 h-3.5 text-[#C5A66A]" />
                09:30 AM – 01:30 PM
              </p>
            </div>
          </div>

          {/* Registration Fee */}
          <div className="relative overflow-hidden p-5 rounded-2xl bg-white border border-[#C5A66A]/45 hover:border-[#DDAF32] shadow-lg transition-all flex items-start gap-4">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#7665C5] via-[#DDAF32] to-[#43C5D8]" />
            <div className="w-12 h-12 rounded-xl bg-[#7665C5]/10 border border-[#C5A66A]/25 p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
              <img src={registrationFeeImg} alt="Registration Fee" className="w-full h-full object-contain mix-blend-multiply" />
            </div>
            <div>
              <span className="block text-[11px] font-mono font-bold tracking-wider uppercase text-[#7665C5]">
                Registration Fee
              </span>
              <p className="text-sm font-serif font-bold text-[#10294B] mt-0.5">IEEE Member: ₹100</p>
              <p className="text-xs font-semibold text-[#176B9B] mt-0.5">Non-IEEE: ₹150</p>
              <p className="text-xs text-[#35465B] mt-1">
                {event.participationType} • {event.venue}
              </p>
            </div>
          </div>

          {/* Cash Prizes */}
          <div className="relative overflow-hidden p-5 rounded-2xl bg-white border border-[#DDAF32]/65 hover:border-[#DDAF32] shadow-lg transition-all flex items-start gap-4">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C5A66A] via-[#FFD76A] to-[#A83D91]" />
            <div className="w-12 h-12 rounded-xl bg-[#DDAF32]/10 border border-[#DDAF32]/35 p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
              <img src={prizeImg} alt="Cash Prizes" className="w-full h-full object-contain mix-blend-multiply" />
            </div>
            <div>
              <span className="block text-[11px] font-mono font-bold tracking-wider uppercase text-[#A17822]">
                Cash Prizes
              </span>
              <p className="text-base font-serif font-bold text-[#10294B] mt-0.5">Winner: ₹1,000</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. THE CHALLENGE — OPEN-AIR 4-STEP PROGRESSION TRACK */}
      <section id="rev-challenge" className="py-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-[#DDAF32]/50 shadow-sm mb-3">
              <img src={challengeOverviewImg} alt="The Challenge" className="w-5 h-5 object-contain mix-blend-multiply" />
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-[#176B9B]">
                Rethink. Reengineer. Relaunch.
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-extrabold text-[#10294B] tracking-tight">
              THE CHALLENGE
            </h2>
            <p className="text-sm sm:text-base text-[#35465B] mt-3 leading-relaxed">
              REVANTA is a Biotechnology Product Revival Challenge organized by the IEEE EMBS Student
              Chapter, Jeppiaar Engineering College (Autonomous).
            </p>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-7 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-[#176B9B] via-[#43C5D8] to-[#A83D91] opacity-40"
            />
            <div
              aria-hidden="true"
              className="lg:hidden absolute left-7 top-7 bottom-7 w-[2px] bg-gradient-to-b from-[#176B9B] via-[#43C5D8] to-[#A83D91] opacity-40"
            />

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-7 lg:gap-5 relative z-10">
              {challengeSteps.map((step, idx) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : idx * 0.06 }}
                  className="flex flex-row lg:flex-col items-start lg:items-center gap-4 lg:gap-4"
                >
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 font-mono font-bold text-sm border-2 shadow-md ${
                      idx === 3
                        ? 'bg-[#10294B] border-[#DDAF32] text-[#FFD76A]'
                        : 'bg-white border-[#43C5D8] text-[#10294B]'
                    }`}
                  >
                    {step.num}
                  </div>

                  <div className="flex-1 w-full rounded-2xl bg-white border border-[#43C5D8]/30 hover:border-[#DDAF32]/70 p-5 shadow-sm hover:shadow-md transition-all lg:text-center">
                    <h3 className="text-base sm:text-lg font-serif font-bold text-[#10294B] mb-2.5">
                      {step.title}
                    </h3>
                    <ul className="space-y-1.5 text-xs text-[#35465B] text-left">
                      {step.points.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2 leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#43C5D8] mt-1.5 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. EVENT AGENDA — 2-STAGE + 3-MILESTONE FLOWCHART */}
      <section
        id="rev-agenda"
        className="py-14 bg-gradient-to-b from-[#EAF6F8]/70 via-[#F9FCFD] to-[#EAF6F8]/60 border-y border-[#43C5D8]/20 relative z-10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-[#7665C5]/30 shadow-sm mb-3">
              <img src={eventScheduleImg} alt="Event Agenda" className="w-5 h-5 object-contain mix-blend-multiply" />
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-[#7665C5]">
                From Product Discovery to Innovation Pitch
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#10294B] tracking-tight">
              EVENT AGENDA
            </h2>
          </div>

          <div className="space-y-5">
            <div className="flex justify-center">
              <div className="px-6 py-2.5 rounded-full bg-[#10294B] text-white shadow-md border-2 border-[#DDAF32]/70 inline-flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#43C5D8] animate-pulse" />
                <span className="text-xs font-mono font-bold tracking-widest uppercase">
                  EVENT BEGINS • 09:30 AM IST
                </span>
                <Play className="w-3.5 h-3.5 text-[#FFD76A] fill-[#FFD76A]" />
              </div>
            </div>

            <div className="flex justify-center text-[#176B9B]">
              <ArrowDown className="w-5 h-5" />
            </div>

            <div className="flex flex-col lg:flex-row items-center lg:items-stretch justify-between gap-4">
              {/* STAGE 01 */}
              <div className="w-full lg:flex-1 rounded-2xl bg-white border-2 border-[#176B9B]/35 shadow-sm hover:shadow-lg transition-shadow p-6 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-mono font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-[#176B9B] text-white">
                      STAGE 01
                    </span>
                    <span className="text-xs font-mono font-bold px-3 py-1 rounded-lg bg-[#EAF6F8] text-[#10294B] border border-[#43C5D8]/40 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#176B9B]" />
                      10:00 AM – 12:00 PM
                    </span>
                  </div>
                  <h3 className="text-lg font-serif font-bold text-[#10294B] mb-3">
                    TOPIC ALLOTMENT &amp; SOLUTION / PPT PREPARATION
                  </h3>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#35465B]">
                    {[
                      'Random allotment of failed commercial products.',
                      'Product swaps are not allowed.',
                      "Research and identify the reasons behind the product's failure.",
                      'Design a practical biological or technical solution.',
                      'Create a product relaunch advertisement.',
                      'Prepare a 6–8 slide PowerPoint presentation.'
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#43C5D8] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-center justify-center text-[#A83D91] shrink-0">
                <ArrowDown className="w-6 h-6 lg:hidden" />
                <ArrowRight className="w-6 h-6 hidden lg:block" />
              </div>

              {/* PPT SUBMISSION DEADLINE */}
              <div className="w-full sm:w-auto lg:w-52 shrink-0 flex items-center justify-center">
                <div className="w-full rounded-2xl bg-gradient-to-br from-[#7665C5] to-[#A83D91] text-white p-5 shadow-lg border-2 border-[#DDAF32]/70 text-center">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-2">
                    <AlertTriangle className="w-5 h-5 text-white" />
                  </div>
                  <span className="block text-[10px] font-mono font-bold tracking-widest uppercase text-white/85">
                    MILESTONE
                  </span>
                  <h4 className="text-sm font-serif font-bold mt-1">PPT SUBMISSION DEADLINE</h4>
                  <div className="mt-2.5 inline-block px-3 py-1 rounded-lg bg-[#10294B]/50 text-xs font-mono font-bold text-[#FFD76A]">
                    Before 12:15 PM
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center text-[#7665C5] shrink-0">
                <ArrowDown className="w-6 h-6 lg:hidden" />
                <ArrowRight className="w-6 h-6 hidden lg:block" />
              </div>

              {/* STAGE 02 */}
              <div className="w-full lg:flex-1 rounded-2xl bg-white border-2 border-[#7665C5]/35 shadow-sm hover:shadow-lg transition-shadow p-6 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-mono font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-[#7665C5] text-white">
                      STAGE 02
                    </span>
                    <span className="text-xs font-mono font-bold px-3 py-1 rounded-lg bg-[#7665C5]/10 text-[#10294B] border border-[#7665C5]/30 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#7665C5]" />
                      12:45 PM – 02:30 PM
                    </span>
                  </div>
                  <h3 className="text-lg font-serif font-bold text-[#10294B] mb-3">
                    LIVE PPT PRESENTATION &amp; JURY Q&amp;A
                  </h3>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#35465B] mb-4">
                    {[
                      'Teams present their prepared 6–8 slide PPT to the judging panel.',
                      'Explain their product failure analysis.',
                      'Present their proposed biological or technical solution.',
                      'Explain their product relaunch strategy.'
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#7665C5] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-md bg-[#EAF6F8] text-[#176B9B] border border-[#43C5D8]/30">
                    5 min – Presentation
                  </span>
                  <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-md bg-[#A83D91]/10 text-[#A83D91] border border-[#A83D91]/25">
                    2 min – Jury Q&amp;A
                  </span>
                </div>
              </div>
            </div>

            <div className="flex justify-center text-[#10294B]">
              <ArrowDown className="w-5 h-5" />
            </div>

            <div className="flex justify-center">
              <div className="px-6 py-2.5 rounded-full bg-white text-[#10294B] shadow-md border-2 border-[#10294B] inline-flex items-center gap-2.5">
                <Flag className="w-4 h-4 text-[#176B9B]" />
                <span className="text-xs font-mono font-bold tracking-widest uppercase">
                  COMPETITION COMPLETED • 02:30 PM IST
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. RULES & JUDGING CRITERIA — UNIFIED SIDE-BY-SIDE PANEL */}
      <section id="rev-rules" className="py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Rules & Regulations */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-[#C5A66A]/55 shadow-sm overflow-hidden">
            <div className="h-[3px] bg-gradient-to-r from-[#10294B] via-[#DDAF32] to-[#43C5D8]" />
            <div className="p-5 sm:p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#EAF6F8] p-1 border border-[#43C5D8]/30 shrink-0">
                  <img src={rulesRegImg} alt="Rules & Regulations" className="w-full h-full object-contain mix-blend-multiply" />
                </div>
                <div>
                  <span className="block text-[10px] font-mono font-bold tracking-widest uppercase text-[#176B9B]">
                    Important Guidelines
                  </span>
                  <h2 className="text-xl font-serif font-extrabold text-[#10294B]">
                    RULES &amp; REGULATIONS
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {officialRules.map((r) => (
                  <div key={r.num} className="p-3 rounded-xl bg-[#F9FCFD] border border-[#43C5D8]/25">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-[#10294B] text-[#FFD76A]">
                        {r.num}
                      </span>
                      <h3 className="text-xs font-serif font-bold text-[#10294B]">{r.title}</h3>
                    </div>
                    <p className="text-xs text-[#35465B] leading-relaxed">{r.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Judging Criteria */}
          <div className="lg:col-span-5 rounded-2xl bg-white border border-[#C5A66A]/55 shadow-sm overflow-hidden flex flex-col">
            <div className="h-[3px] bg-gradient-to-r from-[#A83D91] via-[#DDAF32] to-[#176B9B]" />
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#EAF6F8] p-1 border border-[#43C5D8]/30 shrink-0">
                      <img src={judgingCriteriaImg} alt="Judging Criteria" className="w-full h-full object-contain mix-blend-multiply" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-mono font-bold tracking-widest uppercase text-[#A83D91]">
                        Evaluation Pillars
                      </span>
                      <h2 className="text-xl font-serif font-extrabold text-[#10294B]">
                        JUDGING CRITERIA
                      </h2>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#10294B] text-[#FFD76A] text-xs font-mono font-bold">
                    100%
                  </span>
                </div>

                <div className="space-y-3.5">
                  {judgingPillars.map((c) => (
                    <div key={c.num} className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-bold text-[#10294B]">
                        <span>{c.num}. {c.name}</span>
                        <span className="font-mono text-[#176B9B]">{c.pct}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div className={`h-full rounded-full bg-gradient-to-r ${c.bar}`} style={{ width: `${c.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-5 pt-3 border-t border-slate-100 text-[11px] font-mono text-[#35465B] text-center">
                Four evaluation pillars • Total 100%
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. MEET THE JURY — SINGLE COMING SOON CARD */}
      <section id="rev-jury" className="py-12 bg-gradient-to-b from-[#EAF6F8]/60 to-[#F9FCFD] border-t border-[#43C5D8]/20 relative z-10">
        <div className="max-w-xl mx-auto px-4 sm:px-6 text-center">
          <span className="text-xs font-mono font-bold tracking-widest uppercase text-[#176B9B]">
            Distinguished experts. Diverse perspectives.
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#10294B] mt-2 mb-8">
            MEET THE JURY
          </h2>

          <div className="rounded-2xl bg-gradient-to-br from-[#10294B] to-[#176B9B] border-2 border-[#DDAF32]/70 p-8 shadow-xl text-white flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-full bg-white/15 border border-[#FFD76A]/60 flex items-center justify-center">
              <UserCheck className="w-8 h-8 text-[#FFD76A]" />
            </div>
            <span className="text-xl sm:text-2xl font-serif font-bold tracking-wider uppercase text-[#FFD76A]">
              Coming Soon
            </span>
            <p className="text-xs sm:text-sm text-[#EAF6F8] max-w-sm">
              Jury member details will be announced shortly. Stay tuned!
            </p>
          </div>
        </div>
      </section>

      {/* 8. STUDENT LEADERSHIP — COMPACT EVENT LEADERS */}
      <section className="py-8 relative z-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-5">
            <span className="inline-block text-[10px] font-mono font-bold tracking-widest uppercase text-[#176B9B] px-2.5 py-0.5 rounded-full bg-[#EAF6F8] border border-[#43C5D8]/35 mb-1.5">
              STUDENT LEADERSHIP
            </span>
            <h2 className="text-xl sm:text-2xl font-serif font-extrabold text-[#10294B] tracking-tight">
              Meet Our Event Leaders
            </h2>
            <p className="text-xs text-[#35465B] mt-1">
              The student team driving REVANTA towards innovation and excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {studentLeads.map((lead, idx) => (
              <div
                key={lead.name}
                className="rounded-xl bg-white border border-[#C5A66A]/45 hover:border-[#176B9B]/60 shadow-sm hover:shadow-md transition-all p-3.5 flex items-center gap-3.5"
              >
                <div className="w-20 h-20 rounded-xl shrink-0 bg-[#EAF6F8] border border-[#43C5D8]/30 overflow-hidden">
                  {lead.photo ? (
                    <img
                      src={lead.photo}
                      alt={lead.name}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div
                      className={`w-full h-full flex items-center justify-center font-serif font-bold text-xl text-white ${
                        idx === 0
                          ? 'bg-gradient-to-br from-[#10294B] to-[#176B9B]'
                          : 'bg-gradient-to-br from-[#7665C5] to-[#A83D91]'
                      }`}
                    >
                      {getInitials(lead.name)}
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <span
                    className={`inline-block text-[9px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded ${
                      idx === 0
                        ? 'bg-[#10294B] text-[#FFD76A]'
                        : 'bg-[#7665C5]/15 text-[#7665C5] border border-[#7665C5]/30'
                    }`}
                  >
                    {idx === 0 ? 'EVENT LEAD' : 'EVENT CO-LEAD'}
                  </span>

                  <h3 className="text-base font-serif font-extrabold text-[#10294B] leading-tight truncate">
                    {lead.name}
                  </h3>

                  <div className="space-y-0.5 pt-0.5 text-xs">
                    <a
                      href={`tel:${lead.phone}`}
                      className="flex items-center gap-1.5 font-mono font-semibold text-[#176B9B] hover:text-[#10294B]"
                    >
                      <Phone className="w-3 h-3 shrink-0" />
                      <span>{lead.phone}</span>
                    </a>

                    <a
                      href={`mailto:${lead.email}`}
                      className="flex items-center gap-1.5 text-[#35465B] hover:text-[#176B9B] truncate"
                    >
                      <Mail className="w-3 h-3 text-[#176B9B] shrink-0" />
                      <span className="truncate">{lead.email}</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. ENDLESS IEEE SOCIETIES HORIZONTAL MARQUEE */}
      <section className="py-8 bg-[#EAF6F8]/70 border-y border-[#43C5D8]/20 overflow-hidden relative z-10">
        <div className="relative w-full py-2 overflow-hidden">
          <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[#EAF6F8] to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[#EAF6F8] to-transparent z-10 pointer-events-none" />

          <div className="flex w-max animate-marquee pause-marquee">
            {[0, 1].map((dupIdx) => (
              <div key={dupIdx} className="flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8 shrink-0">
                {societyLogos.map((soc, idx) => (
                  <div
                    key={`${dupIdx}-${soc.alt}-${idx}`}
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white border border-[#43C5D8]/35 shadow-sm hover:shadow-md transition-shadow flex items-center justify-center p-3 shrink-0"
                  >
                    <img src={soc.src} alt={soc.alt} className="w-full h-full object-contain" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. STANDALONE FOOTER */}
      <footer id="rev-contact" className="relative z-10 bg-[#10294B] text-slate-200 pt-14 pb-10 border-t-2 border-[#DDAF32]/65">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              {event.logo && (
                <img src={event.logo} alt="REVANTA" className="h-10 w-auto object-contain rounded-md bg-white p-1" />
              )}
              <div>
                <h3 className="text-lg font-serif font-bold text-white">REVANTA 2027</h3>
                <p className="text-xs font-mono text-[#FFD76A]">RETHINK. REENGINEER. RELAUNCH.</p>
              </div>
            </div>
            <p className="text-xs text-slate-300 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#43C5D8]" /> 20 January 2027 • 09:30 AM – 01:30 PM (IST)
            </p>
            <p className="text-xs text-slate-300 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#43C5D8]" /> Biotechnology Block (Offline)
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={symposiumData.contact.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#43C5D8] text-white hover:text-[#10294B] flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={symposiumData.contact.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#43C5D8] text-white hover:text-[#10294B] flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={symposiumData.contact.socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X / Twitter"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#43C5D8] text-white hover:text-[#10294B] flex items-center justify-center transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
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
                    className="hover:text-[#43C5D8] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-white/15 text-center text-[11px] text-slate-400">
          © REVANTA 2027 • IEEE EMBS Student Chapter, Jeppiaar Engineering College (SB Code: 64691)
        </div>
      </footer>
    </div>
  );
}
