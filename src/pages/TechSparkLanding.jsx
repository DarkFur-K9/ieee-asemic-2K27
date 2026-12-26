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
  Cpu,
  Database,
  Wrench,
  Bot,
  ExternalLink,
  Building2,
  UserCheck,
  Linkedin
} from 'lucide-react';
import asemicShortLogo from '../assets/asemic_short_logo.png';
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
import techsparkLogo from '../assets/events/techspark.png';
import aimlLogo from '../assets/techspark/aiml_logo.png';
import balajiJuryImg from '../assets/techspark/balaji_palanidurai.png';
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
  { src: aimlLogo, alt: 'Department of AI & ML' },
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
  { name: 'Home', href: '#ts-hero' },
  { name: 'Rounds', href: '#ts-rounds' },
  { name: 'Agenda', href: '#ts-agenda' },
  { name: 'Rules', href: '#ts-rules' },
  { name: 'Jury', href: '#ts-jury' },
  { name: 'Contact', href: '#ts-contact' }
];

const roundModules = [
  {
    num: '01',
    time: '09:45 AM – 10:15 AM',
    title: 'Dataset Cleaning & Preprocessing',
    icon: Database,
    highlight: false,
    desc: 'Clean and preprocess the provided improper dataset by correcting errors and inconsistencies.',
    tags: ['Data Cleaning', 'Preprocessing', 'Consistency']
  },
  {
    num: '02',
    time: '10:30 AM – 11:15 AM',
    title: 'Model Debugging & Refinement',
    icon: Wrench,
    highlight: true,
    desc: 'Debug the given pre-built machine learning model and integrate the cleaned dataset.',
    tags: ['ML Debugging', 'Optimization', 'Integration']
  },
  {
    num: '03',
    time: '11:15 AM – 12:45 PM',
    title: 'AI-Powered Chatbot Implementation',
    icon: Bot,
    highlight: false,
    desc: 'Develop and demonstrate a functional AI-powered chatbot using the corrected model and dataset.',
    tags: ['AI Chatbot', 'Live Demo', 'Accuracy']
  }
];

const criteria = [
  { label: 'Dataset Cleaning & Preprocessing Accuracy', pct: 25 },
  { label: 'ML Model Debugging & Optimization', pct: 30 },
  { label: 'AI Chatbot Functionality & Integration', pct: 30 },
  { label: 'Response Accuracy & Reliability', pct: 15 }
];

export default function TechSparkLanding({ event }) {
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const studentLeads = event?.customContacts?.studentLeads || [];

  useEffect(() => {
    document.title = 'TechSpark — Decode. Develop. Dominate.';
    if (!document.getElementById('techspark-fonts')) {
      const link = document.createElement('link');
      link.id = 'techspark-fonts';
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

  const getInitials = (name) =>
    name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0].toUpperCase())
      .join('');

  return (
    <div
      className="min-h-screen bg-[#F2F7FD] text-[#08336E] antialiased overflow-x-clip"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* 1. FIXED NAVIGATION BAR */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#DDAF32]/50 py-2.5'
            : 'bg-white/90 backdrop-blur-sm border-b border-[#DDAF32]/30 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link to="/" aria-label="Go to Home page" className="flex items-center gap-3 shrink-0">
            <img src={asemicShortLogo} alt="ASEMIC 2K27" className="h-9 sm:h-10 w-auto object-contain" />
            <div className="hidden sm:block leading-tight border-l border-[#BFDBFE] pl-3">
              <span
                className="block text-sm font-bold tracking-[0.12em] text-[#08336E]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                TECHSPARK
              </span>
              <span className="block text-[10px] tracking-[0.12em] uppercase text-[#0B4EA2] font-semibold">
                IEEE CS × AI &amp; ML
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
                className="px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#08336E]/80 hover:text-[#0B4EA2] transition-colors"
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
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B4EA2] hover:bg-[#08336E] text-white text-xs font-bold tracking-wide border border-[#C59B38]/60 transition-colors"
              >
                <span>Register Now</span>
                <ExternalLink className="w-3.5 h-3.5 text-cyan-300" />
              </a>
            )}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg text-[#08336E] hover:bg-[#E0EEFF]"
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
              className="lg:hidden bg-white border-t border-[#BFDBFE] px-4 py-3 space-y-1 overflow-hidden shadow-md"
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                  className="block px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wide text-[#08336E] hover:bg-[#EFF6FF]"
                >
                  {link.name}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. HERO SECTION — ICE WHITE + ROYAL TECH BLUE + CYAN CIRCUIT THEME */}
      <section
        id="ts-hero"
        className="relative pt-24 pb-24 lg:pt-28 lg:pb-28 bg-gradient-to-br from-[#E6F0FD] via-white to-[#DCEBFF] overflow-hidden border-b border-[#DDAF32]/50"
      >
        {/* Subtle Tech Hexagon & Neural Circuit SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 420"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-25"
        >
          <path d="M0 70 L90 70 L135 120 L250 120" stroke="#0B4EA2" strokeWidth="1.5" />
          <circle cx="250" cy="120" r="4" fill="#06B6D4" />
          <path d="M1440 310 L1310 310 L1250 250 L1140 250" stroke="#0B4EA2" strokeWidth="1.5" />
          <circle cx="1140" cy="250" r="4" fill="#06B6D4" />
          <circle cx="1270" cy="120" r="95" stroke="#38BDF8" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="1270" cy="120" r="65" stroke="#0B4EA2" strokeWidth="0.9" />
          <circle cx="140" cy="300" r="85" stroke="#38BDF8" strokeWidth="1" strokeDasharray="4 6" />
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Endless Scrolling Institutional Partner Strip */}
          <div className="mb-10 bg-white/95 rounded-2xl border border-[#DDAF32]/45 shadow-sm px-2 sm:px-4 py-2.5 sm:py-3 overflow-hidden relative">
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
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#DDAF32]/70 text-[11px] font-bold tracking-[0.18em] uppercase text-[#0B4EA2] shadow-sm">
              <Cpu className="w-3.5 h-3.5 text-[#C59B38]" />
              IEEE Computer Society × Dept. of AI &amp; ML
            </span>

            <div className="flex items-center justify-center w-full py-2">
              <img
                src={techsparkLogo}
                alt="TechSpark logo"
                className="h-28 sm:h-36 lg:h-44 w-auto max-w-full object-contain drop-shadow-md"
              />
            </div>

            <p className="text-sm sm:text-base text-[#08336E]/80 leading-relaxed max-w-2xl">
              {event.shortDescription}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2 w-full sm:w-auto">
              {event.googleFormUrl && (
                <a
                  href={event.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#0B4EA2] hover:bg-[#08336E] text-white font-semibold text-sm shadow-md transition-colors"
                >
                  <span>Register Your Team</span>
                  <ExternalLink className="w-4 h-4 text-cyan-300" />
                </a>
              )}
              <button
                type="button"
                onClick={() => scrollTo('#ts-rounds')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-[#93C5FD] hover:border-[#0B4EA2] text-[#08336E] font-semibold text-sm shadow-sm transition-colors"
              >
                <span>Explore 3 Rounds</span>
                <ChevronDown className="w-4 h-4 text-[#0B4EA2]" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. FLOATING INFO STRIP (-mt-12) */}
      <section className="relative z-20 -mt-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            { img: eventDateImg, value: '20 JANUARY 2027', label: 'Event Date (Offline)' },
            { img: eventScheduleImg, value: '9:30 AM – 2:00 PM', label: 'Event Time (IST)' },
            { img: registrationFeeImg, value: '₹100 / ₹150', label: 'IEEE / Non-IEEE Fee' },
            { img: challengeOverviewImg, value: '2–3 MEMBERS', label: 'EDC Lab • Engg Students' }
          ].map((item) => (
            <div
              key={item.label}
              className="relative overflow-hidden p-4 sm:p-5 rounded-xl bg-white border border-[#C59B38]/60 shadow-md flex items-center gap-3"
            >
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#08336E] via-[#DDAF32] to-[#06B6D4]" />
              <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] overflow-hidden flex items-center justify-center shrink-0 p-0.5">
                <img src={item.img} alt={item.label} className="w-full h-full object-contain mix-blend-multiply" />
              </div>
              <div className="min-w-0">
                <span className="block text-xs sm:text-sm font-extrabold text-[#08336E] leading-tight">
                  {item.value}
                </span>
                <span className="block text-[11px] text-[#0B4EA2] mt-0.5 truncate">
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. THE THREE ROUNDS — OPEN-AIR AI PIPELINE TRACK */}
      <section id="ts-rounds" className="py-16 bg-white border-b border-[#BFDBFE]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <img src={challengeOverviewImg} alt="Rounds" className="w-11 h-11 rounded-xl object-contain mx-auto mb-2 mix-blend-multiply" />
            <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#0B4EA2]">
              Three Timed Rounds
            </span>
            <h2
              className="text-2xl sm:text-4xl font-bold text-[#08336E] mt-1"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              From Messy Data to Live AI Chatbot
            </h2>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-7 left-[16%] right-[16%] h-[2px] bg-gradient-to-r from-[#08336E] via-[#DDAF32] to-[#06B6D4] opacity-60"
            />
            <div
              aria-hidden="true"
              className="lg:hidden absolute left-7 top-7 bottom-7 w-[2px] bg-gradient-to-b from-[#08336E] via-[#DDAF32] to-[#06B6D4] opacity-55"
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8 relative z-10">
              {roundModules.map((r, idx) => {
                const Icon = r.icon;
                return (
                  <motion.div
                    key={r.num}
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : idx * 0.08 }}
                    className="flex flex-row lg:flex-col items-start lg:items-center gap-4 lg:gap-5"
                  >
                    <div
                      className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 font-bold text-sm border-2 shadow-md ${
                        r.highlight
                          ? 'bg-[#08336E] border-[#FFD76A] text-[#FFD76A]'
                          : 'bg-white border-[#DDAF32] text-[#08336E]'
                      }`}
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {r.num}
                    </div>

                    <div
                      className={`flex-1 w-full rounded-2xl p-6 border text-left lg:text-center transition-all ${
                        r.highlight
                          ? 'bg-gradient-to-b from-[#08336E] to-[#0B4EA2] text-white border-[#DDAF32]/80 shadow-xl'
                          : 'bg-[#F2F7FD] border-[#C59B38]/45 hover:border-[#DDAF32] shadow-sm'
                      }`}
                    >
                      <span
                        className={`inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.16em] uppercase mb-2 ${
                          r.highlight ? 'text-cyan-300' : 'text-[#0B4EA2]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{r.time}</span>
                      </span>
                      <h3
                        className={`text-lg sm:text-xl font-bold mb-2 ${
                          r.highlight ? 'text-white' : 'text-[#08336E]'
                        }`}
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {r.title}
                      </h3>
                      <p className={`text-xs sm:text-sm leading-relaxed mb-4 ${r.highlight ? 'text-blue-100' : 'text-[#08336E]/80'}`}>
                        {r.desc}
                      </p>
                      <div className={`flex flex-wrap lg:justify-center gap-1.5 pt-3 border-t ${r.highlight ? 'border-white/15' : 'border-[#BFDBFE]'}`}>
                        {r.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                              r.highlight
                                ? 'bg-white/10 border border-cyan-300/35 text-cyan-100'
                                : 'bg-white border border-[#93C5FD] text-[#08336E]'
                            }`}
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

      {/* 5. EVENT AGENDA */}
      <section id="ts-agenda" className="py-12 bg-[#F2F7FD] border-b border-[#BFDBFE]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-7">
            <img src={eventScheduleImg} alt="Agenda" className="w-10 h-10 rounded-lg object-contain mx-auto mb-2 mix-blend-multiply" />
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#0B4EA2]">
              Event Schedule • 20 January 2027
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#08336E] mt-1"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Event Agenda
            </h2>
          </div>

          <div className="rounded-xl overflow-hidden border border-[#C59B38]/65 shadow-sm bg-white">
            <div className="h-[3px] bg-gradient-to-r from-[#08336E] via-[#DDAF32] to-[#06B6D4]" />
            <div className="divide-y divide-[#DCEBFF]">
              {event.agenda.map((row, idx) => (
                <div
                  key={`${row.time}-${idx}`}
                  className={`flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6 px-5 py-3.5 ${
                    idx % 2 === 1 ? 'bg-[#EFF6FF]/70' : 'bg-white'
                  }`}
                >
                  <div className="sm:w-48 shrink-0 text-xs font-bold text-[#0B4EA2] flex items-center gap-2">
                    <span className="w-5 h-5 rounded bg-[#08336E] text-cyan-200 text-[10px] font-bold flex items-center justify-center shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{row.time}</span>
                  </div>
                  <div className="text-sm font-medium text-[#08336E] pl-7 sm:pl-0">
                    {row.session}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. RULES & JUDGING CRITERIA */}
      <section id="ts-rules" className="py-12 bg-white border-b border-[#BFDBFE]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Rules */}
          <div className="lg:col-span-7 rounded-xl bg-[#F2F7FD] border border-[#C59B38]/60 shadow-sm overflow-hidden">
            <div className="h-[3px] bg-gradient-to-r from-[#08336E] via-[#DDAF32] to-[#0B4EA2]" />
            <div className="p-5 sm:p-6">
              <div className="flex items-center gap-3 mb-4">
                <img src={rulesRegImg} alt="Rules" className="w-10 h-10 rounded-lg object-contain mix-blend-multiply" />
                <div>
                  <span className="block text-[10px] font-bold tracking-[0.2em] uppercase text-[#0B4EA2]">
                    Official Guidelines
                  </span>
                  <h3 className="text-lg font-bold text-[#08336E]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Rules &amp; Regulations
                  </h3>
                </div>
              </div>
              <ul className="space-y-2">
                {event.rules.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#08336E]/90 leading-snug">
                    <span className="w-5 h-5 rounded bg-[#08336E] text-cyan-200 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Judging Criteria */}
          <div className="lg:col-span-5 rounded-xl bg-[#F2F7FD] border border-[#C59B38]/60 shadow-sm overflow-hidden flex flex-col">
            <div className="h-[3px] bg-gradient-to-r from-[#06B6D4] via-[#DDAF32] to-[#08336E]" />
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-3">
                    <img src={judgingCriteriaImg} alt="Judging Criteria" className="w-10 h-10 rounded-lg object-contain mix-blend-multiply" />
                    <div>
                      <span className="block text-[10px] font-bold tracking-[0.2em] uppercase text-[#0B4EA2]">
                        Evaluation
                      </span>
                      <h3 className="text-lg font-bold text-[#08336E]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                        Judging Criteria
                      </h3>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded bg-[#08336E] text-cyan-200 text-xs font-bold">
                    100
                  </span>
                </div>

                <div className="space-y-3.5">
                  {criteria.map((c) => (
                    <div key={c.label} className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-semibold text-[#08336E]">
                        <span>{c.label}</span>
                        <span className="font-bold text-[#0B4EA2]">{c.pct}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-white border border-[#BFDBFE] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#08336E] via-[#0B4EA2] to-[#06B6D4]"
                          style={{ width: `${c.pct * 2.5}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-5 pt-3 border-t border-[#BFDBFE] text-[11px] font-mono text-[#0B4EA2] text-center">
                Total Weightage: 100
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CASH PRIZES BANNER */}
      <section className="py-10 bg-[#F2F7FD] border-b border-[#BFDBFE]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl bg-gradient-to-r from-[#08336E] via-[#0B4EA2] to-[#08336E] border border-[#C59B38]/80 p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-5 text-white">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white p-1 border border-cyan-300 shrink-0">
                <img src={prizeImg} alt="Cash Prizes" className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-cyan-200 block">
                  Cash Prizes
                </span>
                <h2 className="text-xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Top Performing Teams
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="px-4 py-2 rounded-xl bg-white/15 border border-cyan-300/60 text-center">
                <span className="block text-[9px] font-bold uppercase tracking-widest text-cyan-200">Winner</span>
                <span className="text-lg font-bold text-white">₹1,500</span>
              </div>
              <div className="px-4 py-2 rounded-xl bg-white/10 border border-white/25 text-center">
                <span className="block text-[9px] font-bold uppercase tracking-widest text-blue-200">Runner-up</span>
                <span className="text-lg font-bold text-white">₹1,000</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. JURY — INDUSTRY EXPERT */}
      <section id="ts-jury" className="py-12 bg-white border-b border-[#BFDBFE]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-6">
            <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#0B4EA2]">
              Evaluation Panel
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#08336E] mt-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Meet the Jury
            </h2>
          </div>

          <div className="relative overflow-hidden rounded-xl bg-white border-2 border-[#C59B38]/65 shadow-sm flex flex-col sm:flex-row items-center">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#08336E] via-[#DDAF32] to-[#0B4EA2]" />
            <div className="w-full sm:w-52 bg-[#EFF6FF] shrink-0 overflow-hidden sm:self-stretch flex items-center justify-center">
              <img
                src={balajiJuryImg}
                alt="Balaji Palanidurai"
                className="w-full h-auto sm:h-full object-contain sm:object-cover object-top block"
              />
            </div>
            <div className="p-6 sm:p-7 flex-1 text-center sm:text-left space-y-2">
              <span className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] px-2.5 py-0.5 rounded bg-[#EFF6FF] text-[#08336E] border border-[#93C5FD]">
                Industry Expert
              </span>
              <h3
                className="text-xl sm:text-2xl font-bold text-[#08336E] tracking-tight"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Balaji Palanidurai
              </h3>
              <p className="text-sm font-semibold text-[#0B4EA2]">
                Director &amp; Happiness Ambassador • eMXL Growth Ventures
              </p>
              <div className="pt-2">
                <a
                  href="https://www.linkedin.com/in/bpalanidurai?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0A66C2] hover:bg-[#004182] text-white text-xs font-semibold transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn Profile</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. STUDENT EVENT COORDINATORS — GOLD-TRIMMED LIKE POSTER */}
      <section className="py-9 bg-[#F2F7FD] border-b border-[#BFDBFE]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-5">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#0B4EA2]">
              Student Leadership
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-[#08336E] mt-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Event Coordinators
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {studentLeads.map((lead, idx) => (
              <div
                key={lead.name}
                className="rounded-xl bg-white border-2 border-[#C59B38]/65 p-4 flex items-center gap-3.5 shadow-sm"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-[#EFF6FF] border border-[#93C5FD] text-[#08336E] font-bold text-lg flex items-center justify-center shrink-0 overflow-hidden">
                  {lead.photo ? (
                    <img
                      src={lead.photo}
                      alt={lead.name}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <span>{getInitials(lead.name)}</span>
                  )}
                </div>
                <div className="flex-1 min-w-0 space-y-0.5">
                  <span
                    className={`inline-block text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded ${
                      idx === 0 ? 'bg-[#08336E] text-cyan-200' : 'bg-[#EFF6FF] text-[#0B4EA2] border border-[#93C5FD]'
                    }`}
                  >
                    {lead.role}
                  </span>
                  <h3 className="text-base font-bold text-[#08336E] leading-tight truncate">{lead.name}</h3>
                  <a href={`tel:${lead.phone}`} className="flex items-center gap-1.5 text-xs text-[#08336E]/80 hover:text-[#0B4EA2] font-medium">
                    <Phone className="w-3 h-3 text-[#0B4EA2] shrink-0" />
                    <span>{lead.phone}</span>
                  </a>
                  <a href={`mailto:${lead.email}`} className="flex items-center gap-1.5 text-xs text-[#08336E]/80 hover:text-[#0B4EA2] truncate">
                    <Mail className="w-3 h-3 text-[#0B4EA2] shrink-0" />
                    <span className="truncate">{lead.email}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. IEEE SOCIETIES ENDLESS HORIZONTAL MARQUEE */}
      <section className="py-8 bg-gradient-to-r from-[#E6F0FD] via-white to-[#DCEBFF] border-b border-[#93C5FD] overflow-hidden">
        <div className="relative w-full py-2 overflow-hidden">
          <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[#E6F0FD] to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[#DCEBFF] to-transparent z-10 pointer-events-none" />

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
      <footer id="ts-contact" className="bg-[#08336E] text-blue-100 pt-14 pb-10 border-t-2 border-[#DDAF32]/75">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-3">
            <div>
              <h3 className="text-xl font-bold text-white tracking-wider" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                TECHSPARK
              </h3>
            </div>
            <p className="text-xs text-blue-100 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-cyan-300" /> 20 January 2027 • 9:30 AM – 2:00 PM (IST)
            </p>
            <p className="text-xs text-blue-100 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-cyan-300" /> EDC Lab (Offline)
            </p>
            <p className="text-xs text-blue-100 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-cyan-300" /> IEEE Computer Society × Dept. of AI &amp; ML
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
                    className="hover:text-cyan-300 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-white/15 text-center text-[11px] text-blue-200">
          © TechSpark • IEEE Computer Society, Jeppiaar Engineering College (SB Code: 64691)
        </div>
      </footer>
    </div>
  );
}
