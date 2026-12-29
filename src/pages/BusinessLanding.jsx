import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  ExternalLink,
  Award,
  ChevronDown,
  Phone,
  Mail,
  Linkedin,
  TrendingUp,
  Target,
  BarChart3,
  Briefcase,
  Lightbulb,
  DollarSign,
  Menu,
  X,
  Medal,
  CheckCircle2,
  Building2,
  ArrowRight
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
import businessLogo from '../assets/events/business.png';
import asemicShortLogo from '../assets/asemic_short_logo.png';
import mbaLogo from '../assets/business/mba_logo.png';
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
  { src: sacLogo, alt: 'IEEE SAC' },
  { src: photonicLogo, alt: 'IEEE Photonics Society' },
  { src: embsSocietyLogo, alt: 'IEEE EMBS' },
  { src: mbaLogo, alt: 'Department of MBA' },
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
  { src: embsSocietyLogo, alt: 'IEEE EMBS' },
  { src: photonicLogo, alt: 'IEEE Photonics Society' }
];

const scheduleItems = [
  { time: '9:00–9:30 AM', title: 'Registration & Reporting', icon: Users },
  { time: '9:30–10:00 AM', title: 'Welcome & Guest Introduction', icon: Briefcase },
  { time: '10:00 AM–12:15 PM', title: 'Round 1: Sell It', icon: TrendingUp },
  { time: '12:15–12:45 PM', title: 'Round 2: Case Study & Discussion', icon: Lightbulb },
  { time: '12:45–1:30 PM', title: 'Lunch Break', icon: Clock },
  { time: '1:30–2:00 PM', title: 'Presentations & Winners Announcement', icon: Award }
];

const officialRules = [
  'Participation is open exclusively to MBA students.',
  'Teams must register and pay ₹100.',
  'Teams must report on time.',
  'Every team receives an assigned product in Round 1.',
  'Teams receive 15 minutes to discuss their Round 2 case study.',
  'Every member must represent a leadership role and participate.',
  'Professional conduct is mandatory. Malpractice results in disqualification.',
  "Judges' decisions are final."
];

const round1Criteria = [
  { label: 'Product Pitch & Persuasion', pct: 30 },
  { label: 'Communication & Confidence', pct: 25 },
  { label: 'Creativity', pct: 25 },
  { label: "Handling Judges' Questions", pct: 20 }
];

const round2Criteria = [
  { label: 'Problem Analysis', pct: 25 },
  { label: 'Feasibility & Budget Utilisation', pct: 25 },
  { label: 'Role-Based Contribution & Teamwork', pct: 25 },
  { label: 'Presentation & Q&A', pct: 25 }
];

const navLinks = [
  { name: 'Home', href: '#biz-hero' },
  { name: 'About', href: '#biz-about' },
  { name: 'Challenges', href: '#biz-challenges' },
  { name: 'Schedule', href: '#biz-schedule' },
  { name: 'Jury', href: '#biz-jury' },
  { name: 'Rules', href: '#biz-rules' },
  { name: 'Contact', href: '#biz-contact' }
];

const featureBlocks = [
  { icon: TrendingUp, title: 'Sales & Persuasion', sub: 'Pitch with conviction' },
  { icon: Lightbulb, title: 'Strategic Thinking', sub: 'Solve real cases' },
  { icon: DollarSign, title: 'Financial Decision-Making', sub: 'Optimize fixed budgets' },
  { icon: Users, title: 'Executive Leadership', sub: 'Own the boardroom' }
];

export default function BusinessLanding({ event }) {
  const shouldReduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openRule, setOpenRule] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id.replace('#', ''));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const jury = event.juryMembers?.[0];
  const lead = event.customContacts?.studentLeads?.[0];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#2E1065] font-sans selection:bg-[#6D28D9] selection:text-white overflow-x-hidden">
      {/* 1. SLIM FIXED DARK NAVY NAVIGATION BAR */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#2E1065]/95 backdrop-blur-md border-b border-white/10 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0"
            title="Go to Home"
          >
            <img src={asemicShortLogo} alt="ASEMIC 2K27" className="h-9 sm:h-10 w-auto object-contain" />
            <div className="leading-tight">
              <span className="block text-sm sm:text-base font-serif font-bold tracking-wider text-white">
                BUSINESS
              </span>
              <span className="hidden sm:block text-[10px] text-[#C5A66A] tracking-wide">
                Interactive Business &amp; Management Challenge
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
                className="px-3 py-1.5 text-xs font-medium text-slate-200 hover:text-white hover:bg-white/5 rounded-md transition-colors"
              >
                {link.name}
              </a>
            ))}
            {event.googleFormUrl && (
              <a
                href={event.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-3 px-4 py-2 rounded-lg bg-[#6D28D9] hover:bg-[#7C3AED] text-white text-xs font-bold tracking-wide transition-colors shadow-sm"
              >
                Register Now
              </a>
            )}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            className="lg:hidden p-2 rounded-lg text-slate-200 hover:bg-white/10"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden bg-[#2E1065] border-t border-white/10 px-4 py-3 space-y-1 overflow-hidden"
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                  className="block px-3 py-2 rounded-md text-sm text-slate-200 hover:bg-white/5"
                >
                  {link.name}
                </a>
              ))}
              {event.googleFormUrl && (
                <a
                  href={event.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block w-full py-2.5 rounded-lg bg-[#6D28D9] text-white text-center text-sm font-bold"
                >
                  Register Now
                </a>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. HERO SECTION — LIGHT EDITORIAL WITH FINANCIAL GRID & BOARDROOM PHOTO */}
      <section
        id="biz-hero"
        className="relative pt-28 pb-24 lg:pt-32 lg:pb-28 bg-gradient-to-br from-[#F5F3FF] via-[#F8FAFC] to-[#FFFFFF] overflow-hidden"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(76, 29, 149, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(76, 29, 149, 0.05) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      >
        {/* Subtle Animated Financial Growth Curve */}
        <svg
          className="absolute bottom-0 left-0 right-0 w-full h-40 opacity-[0.14] pointer-events-none"
          viewBox="0 0 1440 160"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <motion.path
            d="M0 135 L180 120 L340 128 L520 92 L700 104 L900 58 L1080 68 L1260 28 L1440 14"
            stroke="#6D28D9"
            strokeWidth="3"
            fill="none"
            initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.6, ease: 'easeOut' }}
          />
          <path
            d="M0 135 L180 120 L340 128 L520 92 L700 104 L900 58 L1080 68 L1260 28 L1440 14 L1440 160 L0 160 Z"
            fill="#6D28D9"
            opacity="0.18"
          />
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 8-Logo Endless Scrolling Strip Above Hero Eyebrow */}
          <div className="mb-8 bg-white/95 rounded-2xl border border-[#6D28D9]/20 shadow-sm px-2 sm:px-4 py-2.5 sm:py-3 overflow-hidden relative">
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
                      className="h-8 sm:h-11 lg:h-12 w-auto object-contain shrink-0"
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="max-w-4xl mx-auto space-y-5 text-center flex flex-col items-center"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#C5A66A]/60 text-[11px] font-bold tracking-[0.18em] uppercase text-[#4C1D95] shadow-sm">
              <BarChart3 className="w-3.5 h-3.5 text-[#6D28D9]" />
              THE BUSINESS &amp; MANAGEMENT CHALLENGE
            </span>

            <div className="flex items-center justify-center w-full py-1">
              <img
                src={businessLogo}
                alt="BUSINESS logo"
                className="h-28 sm:h-36 lg:h-44 w-auto max-w-full object-contain mix-blend-multiply"
              />
            </div>

            <p className="text-xl sm:text-2xl font-serif font-semibold text-[#6D28D9] tracking-wide">
              Pitch It. Plan It. Lead It.
            </p>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              A competitive business experience where sharp minds meet real-world challenges. Sell
              with confidence, strategise with intelligence and lead with purpose.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2 w-full sm:w-auto">
              {event.googleFormUrl && (
                <a
                  href={event.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-lg bg-[#6D28D9] hover:bg-[#7C3AED] text-white font-bold text-sm tracking-wide shadow-lg shadow-[#6D28D9]/20 transition-all flex items-center justify-center gap-2"
                >
                  <span>Register Your Team</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              )}
              <button
                type="button"
                onClick={() => scrollTo('#biz-challenges')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-lg bg-white hover:bg-slate-50 text-[#2E1065] font-semibold text-sm border border-[#2E1065]/20 shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <span>Discover the Challenge</span>
                <ChevronDown className="w-4 h-4 text-[#6D28D9]" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. FLOATING EVENT INFORMATION STRIP */}
      <section className="relative z-20 -mt-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {[
            { icon: Calendar, img: eventDateImg, value: '20 JANUARY 2027', label: 'Event Date' },
            { icon: Clock, img: eventScheduleImg, value: '9:00 AM – 2:00 PM', label: 'Event Time' },
            { icon: DollarSign, img: registrationFeeImg, value: '₹100 / ₹150', label: 'IEEE / Non-IEEE Fee' },
            { icon: Users, img: challengeOverviewImg, value: '2–3 MEMBERS', label: 'Team Size' }
          ].map((item) => {
            return (
              <div
                key={item.label}
                className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200/90 shadow-lg flex items-center gap-3.5"
              >
                <div className="w-11 h-11 rounded-lg bg-white border border-[#6D28D9]/15 overflow-hidden flex items-center justify-center shrink-0">
                  <img src={item.img} alt={item.label} className="w-full h-full object-contain" />
                </div>
                <div className="min-w-0">
                  <span className="block text-sm sm:text-base font-extrabold text-[#2E1065] leading-tight">
                    {item.value}
                  </span>
                  <span className="block text-[11px] text-slate-500 mt-0.5 truncate">
                    {item.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. ABOUT BUSINESS — CLEAN & CENTERED */}
      <section id="biz-about" className="py-14 bg-[#F8FAFC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold tracking-[0.18em] uppercase text-[#6D28D9]">
              About BUSINESS
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2E1065] leading-tight">
              Where Business Minds Meet Real-World Challenges
            </h2>
            <p className="text-base text-slate-600 leading-relaxed pt-1">
              BUSINESS is an interactive business and management challenge that tests persuasion,
              strategic thinking, financial awareness, problem-solving and leadership through two
              competitive rounds.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {featureBlocks.map((fb) => {
              const Icon = fb.icon;
              return (
                <div
                  key={fb.title}
                  className="p-5 rounded-xl bg-white border border-slate-200 hover:border-[#6D28D9]/50 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#F5F3FF] text-[#6D28D9] flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-[#2E1065]">{fb.title}</h3>
                  <p className="text-xs text-slate-500 mt-1">{fb.sub}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. THE TWO CHALLENGES — EXECUTIVE SPLIT SHOWCASE */}
      <section id="biz-challenges" className="py-12 sm:py-14 bg-white border-y border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <img
              src={challengeOverviewImg}
              alt="The Two Challenges"
              className="w-11 h-11 rounded-xl object-contain mx-auto mb-2"
            />
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F3FF] border border-[#6D28D9]/20 text-[10px] font-bold tracking-[0.18em] uppercase text-[#6D28D9]">
              The Two Challenges
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#2E1065] mt-2">
              Compete. Strategise. Conquer.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* 01 — SELL IT */}
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="relative overflow-hidden rounded-2xl bg-[#F8FAFC] border border-slate-200 shadow-sm hover:shadow-md hover:border-[#6D28D9]/40 transition-all flex flex-col justify-between"
            >
              <div className="h-1.5 bg-gradient-to-r from-[#6D28D9] to-[#C5A66A]" />
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute right-5 top-4 font-serif text-7xl sm:text-8xl font-bold text-[#6D28D9]/[0.07] leading-none"
              >
                01
              </span>

              <div className="relative p-6 sm:p-7 space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-[#6D28D9] text-white flex items-center justify-center shrink-0">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold tracking-[0.18em] uppercase text-[#6D28D9]">
                      Round 01 • Sell It
                    </span>
                    <span className="block text-[11px] font-medium text-slate-500">
                      Entrepreneurship &amp; Product Pitching
                    </span>
                  </div>
                </div>

                <h3 className="text-2xl font-serif font-bold text-[#2E1065] pt-1">
                  Can You Sell Anything?
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">
                  Teams receive an assigned product and must convince the visiting judges to buy it.
                </p>
              </div>

              <div className="relative px-6 sm:px-7 py-4 bg-white border-t border-slate-200/80 flex flex-wrap gap-2">
                {['Product Pitch', 'Persuasion', 'Quick Thinking'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-[#F5F3FF] border border-[#6D28D9]/20 text-[11px] font-semibold text-[#2E1065]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* 02 — BOARDROOM CHALLENGE */}
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : 0.08 }}
              className="relative overflow-hidden rounded-2xl bg-[#2E1065] text-white border border-[#C5A66A]/40 shadow-md flex flex-col justify-between"
            >
              <div className="h-1.5 bg-gradient-to-r from-[#C5A66A] via-[#FFD76A] to-[#6D28D9]" />
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute right-5 top-4 font-serif text-7xl sm:text-8xl font-bold text-[#C5A66A]/[0.1] leading-none"
              >
                02
              </span>

              <div className="relative p-6 sm:p-7 space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-[#C5A66A] text-[#2E1065] flex items-center justify-center shrink-0">
                    <Target className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold tracking-[0.18em] uppercase text-[#C5A66A]">
                      Round 02 • Boardroom Challenge
                    </span>
                    <span className="block text-[11px] font-medium text-slate-300">
                      Strategy &amp; Executive Leadership
                    </span>
                  </div>
                </div>

                <h3 className="text-2xl font-serif font-bold text-white pt-1">
                  Think Like a Leader. Solve Like a CEO.
                </h3>

                <p className="text-sm text-slate-200 leading-relaxed">
                  Teams receive a real-world business case with a fixed budget, discuss for 15
                  minutes, and present their solution to the judges.
                </p>
              </div>

              <div className="relative px-6 sm:px-7 py-4 bg-white/[0.06] border-t border-white/10 grid grid-cols-3 gap-2">
                {[
                  { role: 'CEO', desc: 'Strategy' },
                  { role: 'CFO', desc: 'Finance' },
                  { role: 'Marketing Head', desc: 'Growth' }
                ].map((r) => (
                  <div
                    key={r.role}
                    className="py-2 px-1.5 rounded-lg bg-white/10 border border-white/10 text-center"
                  >
                    <span className="block text-xs font-serif font-bold text-[#C5A66A] leading-tight">
                      {r.role}
                    </span>
                    <span className="block text-[10px] text-slate-300 mt-0.5">{r.desc}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. EVENT SCHEDULE — COMPACT EXECUTIVE AGENDA */}
      <section id="biz-schedule" className="py-12 sm:py-14 bg-[#F8FAFC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <img
              src={eventScheduleImg}
              alt="Event Schedule"
              className="w-11 h-11 rounded-xl object-contain mx-auto mb-2"
            />
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#C5A66A]/60 text-[10px] font-bold tracking-[0.18em] uppercase text-[#6D28D9] shadow-sm">
              Event Schedule • 20 January 2027
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#2E1065] mt-2">
              The Day of Business. The Time to Lead.
            </h2>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
            {/* Accent Top Bar */}
            <div className="h-1.5 bg-gradient-to-r from-[#2E1065] via-[#6D28D9] to-[#C5A66A]" />

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-slate-200/70">
              {scheduleItems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.time}
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: shouldReduceMotion ? 0 : idx * 0.04 }}
                    className="group bg-white hover:bg-[#F5F3FF]/60 transition-colors p-4 sm:p-5 flex items-center gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#2E1065] group-hover:bg-[#6D28D9] text-[#C5A66A] group-hover:text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 transition-colors">
                      0{idx + 1}
                    </div>

                    <div className="flex-1 min-w-0">
                      <span className="inline-block text-[11px] font-bold text-[#6D28D9] tracking-wide mb-0.5">
                        {item.time}
                      </span>
                      <h3 className="text-sm sm:text-base font-serif font-bold text-[#2E1065] leading-snug">
                        {item.title}
                      </h3>
                    </div>

                    <div className="w-9 h-9 rounded-lg bg-[#F5F3FF] text-[#6D28D9] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. JUDGING & EVALUATION */}
      <section className="py-14 bg-white border-y border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <img src={judgingCriteriaImg} alt="Judging Criteria" className="w-12 h-12 rounded-xl object-contain mx-auto mb-2" />
            <span className="text-xs font-bold tracking-[0.18em] uppercase text-[#6D28D9]">
              Judging &amp; Evaluation
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2E1065] mt-2">
              Performance. Strategy. Leadership.
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              The final result is determined by the combined scores of both rounds.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-3">
              <h3 className="text-base font-serif font-bold text-[#2E1065] flex justify-between">
                <span>Round 1 — Sell It</span>
                <span className="text-[#6D28D9] font-sans text-sm">100%</span>
              </h3>
              {round1Criteria.map((c) => (
                <div key={c.label} className="space-y-1">
                  <div className="flex justify-between text-xs text-slate-700 font-medium">
                    <span>{c.label}</span>
                    <span className="font-bold">{c.pct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
                    <div className="h-full bg-[#6D28D9]" style={{ width: `${c.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="p-6 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-3">
              <h3 className="text-base font-serif font-bold text-[#2E1065] flex justify-between">
                <span>Round 2 — Boardroom Challenge</span>
                <span className="text-[#4C1D95] font-sans text-sm">100%</span>
              </h3>
              {round2Criteria.map((c) => (
                <div key={c.label} className="space-y-1">
                  <div className="flex justify-between text-xs text-slate-700 font-medium">
                    <span>{c.label}</span>
                    <span className="font-bold">{c.pct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
                    <div className="h-full bg-[#4C1D95]" style={{ width: `${c.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. INDUSTRY JURY — SINGLE CONFIRMED EXPERT */}
      <section id="biz-jury" className="py-16 bg-[#F8FAFC]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold tracking-[0.18em] uppercase text-[#6D28D9]">
              Industry Jury
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2E1065] mt-2">
              Meet the Industry Expert
            </h2>
          </div>

          {jury && (
            <div className="rounded-2xl bg-white border border-slate-200 shadow-lg overflow-hidden flex flex-col sm:flex-row">
              <div className="w-full sm:w-64 h-64 sm:h-auto bg-[#F5F3FF] overflow-hidden shrink-0">
                {jury.photo && (
                  <img src={jury.photo} alt={jury.name} className="w-full h-full object-cover object-top" />
                )}
              </div>
              <div className="p-7 flex-1 flex flex-col justify-center space-y-3">
                <span className="self-start text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded bg-[#F5F3FF] text-[#6D28D9]">
                  Industry Expert
                </span>
                <h3 className="text-2xl font-serif font-bold text-[#2E1065]">{jury.name}</h3>
                <p className="text-sm font-semibold text-[#4C1D95]">
                  {jury.designation} • {jury.organization}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {['Cybersecurity', 'Industrial Intelligence', 'Compliance Technology'].map((exp) => (
                    <span
                      key={exp}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-100 text-[#2E1065]"
                    >
                      {exp}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-slate-500">Company operating since 2016.</p>
                {jury.linkedin && (
                  <a
                    href={jury.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="self-start inline-flex items-center gap-1.5 mt-1 px-4 py-2 rounded-lg bg-[#0A66C2] hover:bg-[#004182] text-white text-xs font-semibold transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    <span>LinkedIn Profile</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 10. RULES & REGULATIONS — ULTRA-COMPACT 4×2 GRID */}
      <section id="biz-rules" className="py-7 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-4">
            <img src={rulesRegImg} alt="Rules & Regulations" className="w-10 h-10 rounded-lg object-contain mx-auto mb-1.5" />
            <span className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#6D28D9]">
              Official Guidelines
            </span>
            <h2 className="text-2xl font-serif font-bold text-[#2E1065]">
              Rules &amp; Regulations
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {officialRules.map((rule, idx) => (
              <div
                key={idx}
                className="p-3 rounded-lg bg-[#F5F3FF]/50 border border-[#6D28D9]/20 flex items-start gap-2.5"
              >
                <span className="w-6 h-6 rounded bg-[#2E1065] text-[#C5A66A] font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  0{idx + 1}
                </span>
                <p className="text-xs text-[#2E1065] leading-[1.4] font-medium">
                  {rule}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. AWARDS */}
      <section className="py-14 bg-[#F5F3FF]/50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <img src={prizeImg} alt="Awards" className="w-14 h-14 rounded-xl object-contain mx-auto mb-2" />
          <span className="text-xs font-bold tracking-[0.18em] uppercase text-[#C5A66A]">
            Awards
          </span>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#2E1065] mt-1 mb-8">
            Recognising the Next Generation of Business Leaders
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
            <div className="p-6 rounded-xl bg-white border border-[#C5A66A]/60 shadow-sm flex flex-col items-center">
              <Medal className="w-9 h-9 text-[#C5A66A] mb-2" />
              <h3 className="text-xl font-serif font-bold text-[#2E1065]">Winner</h3>
              <p className="text-lg font-bold text-[#6D28D9] mt-1">₹1,000 Cash Prize</p>
              <p className="text-xs text-slate-500 mt-0.5">Medal of Excellence</p>
            </div>
            <div className="p-6 rounded-xl bg-white border border-slate-200 shadow-sm flex flex-col items-center">
              <Award className="w-9 h-9 text-[#6D28D9] mb-2" />
              <h3 className="text-xl font-serif font-bold text-[#2E1065]">Runner-up</h3>
              <p className="text-xs text-slate-500 mt-1">Medal of Merit</p>
            </div>
          </div>
          <p className="inline-block px-4 py-1 rounded-full bg-white border border-[#C5A66A]/50 text-xs font-semibold text-[#2E1065]">
            Winner receives ₹1,000 cash prize &amp; medal. Medals for runner-up.
          </p>
        </div>
      </section>

      {/* 11.5 STUDENT EVENT COORDINATOR */}
      {lead && (
        <section className="py-8 sm:py-10 bg-white border-b border-slate-200">
          <div className="max-w-md mx-auto px-4 sm:px-6">
            <div className="text-center mb-4">
              <span className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#6D28D9]">
                Student Coordinator
              </span>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#2E1065] mt-0.5">
                Event Coordinator
              </h2>
            </div>

            <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 shadow-sm overflow-hidden flex items-center">
              {lead.photo && (
                <div className="w-24 sm:w-28 bg-[#F5F3FF] shrink-0 overflow-hidden">
                  <img
                    src={lead.photo}
                    alt={lead.name}
                    className="w-full h-24 sm:h-28 object-cover object-top block"
                  />
                </div>
              )}
              <div className="p-3.5 sm:p-4 flex-1 min-w-0 space-y-1">
                <span className="inline-block text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-[#F5F3FF] text-[#6D28D9]">
                  Student Event Lead
                </span>
                <h3 className="text-base sm:text-lg font-serif font-bold text-[#2E1065] leading-tight">
                  {lead.name}
                </h3>
                <div className="flex flex-col gap-0.5 pt-0.5 text-xs text-slate-700">
                  <a
                    href={`tel:${lead.phone}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#6D28D9] transition-colors font-medium"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#6D28D9] shrink-0" />
                    <span>{lead.phone}</span>
                  </a>
                  <a
                    href={`mailto:${lead.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#6D28D9] transition-colors font-medium truncate"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#6D28D9] shrink-0" />
                    <span className="truncate">{lead.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 12. IEEE SOCIETIES ENDLESS HORIZONTAL MARQUEE */}
      <section className="py-8 bg-[#F5F3FF]/70 border-y border-[#6D28D9]/15 overflow-hidden">
        <div className="relative w-full py-2 overflow-hidden">
          <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[#F5F3FF] to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[#F5F3FF] to-transparent z-10 pointer-events-none" />

          <div className="flex w-max animate-marquee pause-marquee">
            {[0, 1].map((dupIdx) => (
              <div key={dupIdx} className="flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8 shrink-0">
                {societyLogos.map((soc, idx) => (
                  <div
                    key={`${dupIdx}-${soc.alt}-${idx}`}
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white border border-[#6D28D9]/25 shadow-sm hover:shadow-md transition-shadow flex items-center justify-center p-3 shrink-0"
                  >
                    <img src={soc.src} alt={soc.alt} className="w-full h-full object-contain" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. LARGE DARK NAVY FOOTER */}
      <footer id="biz-contact" className="bg-[#2E1065] text-slate-300 pt-14 pb-10 border-t border-[#C5A66A]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="h-10 rounded-md bg-white p-1">
                <img src={businessLogo} alt="BUSINESS" className="h-full w-auto object-contain" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-white">BUSINESS</h3>
                <p className="text-xs text-[#C5A66A]">Interactive Business &amp; Management Challenge</p>
              </div>
            </div>
            <p className="text-xs text-slate-300 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#6D28D9]" /> 20 January 2027 • 9:00 AM – 2:00 PM
            </p>
            <p className="text-xs text-slate-300 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#6D28D9]" /> ECE Seminar Hall, Jeppiaar Engineering College
            </p>
            <p className="text-xs text-slate-300 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#6D28D9]" /> IEEE Student Branch &amp; Department of MBA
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

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-white/10 text-center text-xs text-slate-400">
          © 2027 BUSINESS — Interactive Business &amp; Management Challenge.
        </div>
      </footer>
    </div>
  );
}
