import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  Clock,
  ExternalLink,
  CheckCircle2,
  ShieldCheck,
  FileText,
  Sparkles,
  Phone,
  Mail,
  Ticket,
  Dna,
  Microscope,
  Instagram,
  Linkedin,
  Twitter,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ArrowDown,
  Play,
  Flag,
  AlertTriangle,
  MapPin,
  Users
} from 'lucide-react';
import { symposiumData } from '../data/symposium';
import { juryMembersData, collaborationPartnerData } from '../data/revantaExtras';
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
  { src: embsSocietyLogo, alt: 'IEEE EMBS' },
  { src: photonicLogo, alt: 'IEEE Photonics Society' }
];

const challengeSteps = [
  {
    num: '01',
    title: 'Product Selection',
    accent: 'from-[#176B9B] to-[#43C5D8]',
    points: [
      'Teams randomly receive a failed commercial product.',
      'Products cannot be exchanged or swapped.',
      'Products must have failed or left the market due to biological reasons.'
    ]
  },
  {
    num: '02',
    title: 'Root-Cause Investigation',
    accent: 'from-[#43C5D8] to-[#176B9B]',
    points: [
      'Investigate why the product failed.',
      'Understand the biological reasons behind its market failure.',
      'Identify the exact underlying problem.'
    ]
  },
  {
    num: '03',
    title: 'Engineering a Solution',
    accent: 'from-[#176B9B] to-[#7665C5]',
    points: [
      'Develop a practical biological or technical solution.',
      'Focus on safety, feasibility and effectiveness.',
      'Address the identified root cause.'
    ]
  },
  {
    num: '04',
    title: 'Product Relaunch Strategy',
    accent: 'from-[#7665C5] to-[#A83D91]',
    points: [
      'Create a refined relaunch advertisement.',
      'Rebuild public trust.',
      "Communicate the improved product's value."
    ]
  }
];

export default function RevantaLanding({ event }) {
  const shouldReduceMotion = useReducedMotion();
  const logoStripRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);

  const slides = collaborationPartnerData.slides;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
  };

  const scrollLogos = (direction) => {
    if (!logoStripRef.current) return;
    const scrollAmount = direction === 'left' ? -240 : 240;
    logoStripRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  const scrollToDetails = () => {
    const el = document.getElementById('revanta-details');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const fadeUp = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } }
  };

  const floatAnim = shouldReduceMotion
    ? {}
    : {
      y: [0, -10, 0],
      transition: { duration: 5, repeat: Infinity, ease: 'easeInOut' }
    };

  const floatSlowAnim = shouldReduceMotion
    ? {}
    : {
      y: [0, 8, 0],
      transition: { duration: 6.5, repeat: Infinity, ease: 'easeInOut' }
    };

  const studentLeads = event.customContacts?.studentLeads || [
    { name: 'Shakthi Shree M', phone: '8838647020', email: 'shakthishree020907@gmail.com' },
    { name: 'D Kaviraj', phone: '9345458497', email: 'dkaviraj6501@gmail.com' }
  ];

  const getInitials = (name) =>
    name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((n) => n[0].toUpperCase())
      .join('');

  return (
    <div
      className="min-h-screen pt-20 bg-[#F9FCFD] text-[#35465B] selection:bg-[#43C5D8] selection:text-[#10294B] overflow-x-hidden relative"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(23, 107, 155, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(23, 107, 155, 0.04) 1px, transparent 1px)',
        backgroundSize: '36px 36px'
      }}
    >
      {/* Subtle Moving Biotechnology Page Background Elements (clearly visible, respects reduced motion) */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        {/* 1. Top-left tiny microorganism */}
        <motion.svg
          animate={
            shouldReduceMotion
              ? {}
              : { y: [0, -18, 0], x: [0, 10, 0], rotate: [0, 12, 0] }
          }
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-36 left-[3%] w-16 h-16 text-[#10294B] opacity-[0.25]"
          viewBox="0 0 64 64"
          fill="none"
        >
          <circle cx="32" cy="32" r="18" stroke="currentColor" strokeWidth="1.8" strokeDasharray="3 3" />
          <circle cx="32" cy="32" r="10" stroke="#176B9B" strokeWidth="1.5" />
          <circle cx="29" cy="30" r="2.5" fill="currentColor" />
          <circle cx="36" cy="35" r="1.8" fill="#A83D91" />
          <path d="M32 8V14M32 50V56M8 32H14M50 32H56M15 15L19 19M45 45L49 49M49 15L45 19M19 45L15 49" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </motion.svg>

        {/* 2. Mid-right small bacterium */}
        <motion.svg
          animate={
            shouldReduceMotion
              ? {}
              : { y: [0, 16, 0], x: [0, -14, 0], rotate: [12, 22, 12] }
          }
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden sm:block absolute top-[42%] right-[3%] w-20 h-20 text-[#176B9B] opacity-[0.26]"
          viewBox="0 0 80 80"
          fill="none"
        >
          <rect x="20" y="28" width="34" height="18" rx="9" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="30" cy="37" r="2.5" fill="#10294B" />
          <circle cx="42" cy="35" r="2.2" fill="#A83D91" />
          <path d="M54 35C60 32 64 38 70 34M54 39C61 42 65 37 72 41" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M26 28V24M37 28V23M47 28V24M26 46V50M37 46V51M47 46V50" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </motion.svg>

        {/* 3. Bottom-left subtle DNA double helix */}
        <motion.svg
          animate={
            shouldReduceMotion
              ? {}
              : { y: [0, -20, 0], rotate: [-12, -4, -12] }
          }
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden md:block absolute bottom-24 left-[3%] w-14 h-28 text-[#10294B] opacity-[0.24]"
          viewBox="0 0 56 112"
          fill="none"
        >
          <path d="M14 8C14 28 42 28 42 48C42 68 14 68 14 88C14 98 22 104 28 106" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M42 8C42 28 14 28 14 48C14 68 42 68 42 88C42 98 34 104 28 106" stroke="#7665C5" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="18" y1="18" x2="38" y2="18" stroke="#176B9B" strokeWidth="1.5" />
          <line x1="18" y1="38" x2="38" y2="38" stroke="#176B9B" strokeWidth="1.5" />
          <line x1="18" y1="58" x2="38" y2="58" stroke="#176B9B" strokeWidth="1.5" />
          <line x1="18" y1="78" x2="38" y2="78" stroke="#176B9B" strokeWidth="1.5" />
        </motion.svg>

        {/* 4. Top-right subtle DNA double helix */}
        <motion.svg
          animate={
            shouldReduceMotion
              ? {}
              : { y: [0, 15, 0], rotate: [10, 18, 10] }
          }
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden lg:block absolute top-44 right-[4%] w-12 h-24 text-[#10294B] opacity-[0.22]"
          viewBox="0 0 56 112"
          fill="none"
        >
          <path d="M14 8C14 28 42 28 42 48C42 68 14 68 14 88C14 98 22 104 28 106" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M42 8C42 28 14 28 14 48C14 68 42 68 42 88C42 98 34 104 28 106" stroke="#A83D91" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="18" y1="18" x2="38" y2="18" stroke="#176B9B" strokeWidth="1.5" />
          <line x1="18" y1="38" x2="38" y2="38" stroke="#176B9B" strokeWidth="1.5" />
          <line x1="18" y1="58" x2="38" y2="58" stroke="#176B9B" strokeWidth="1.5" />
          <line x1="18" y1="78" x2="38" y2="78" stroke="#176B9B" strokeWidth="1.5" />
        </motion.svg>

        {/* 5. Mid-left microscopic particles */}
        <motion.svg
          animate={
            shouldReduceMotion
              ? {}
              : { y: [0, 12, 0], x: [0, 8, 0] }
          }
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[55%] left-[5%] w-16 h-16 text-[#176B9B] opacity-[0.26]"
          viewBox="0 0 64 64"
          fill="none"
        >
          <circle cx="18" cy="20" r="3.5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="46" cy="28" r="2.8" fill="#10294B" />
          <circle cx="28" cy="48" r="3" stroke="#A83D91" strokeWidth="1.6" />
          <line x1="21" y1="21" x2="43" y2="27" stroke="currentColor" strokeWidth="1.3" strokeDasharray="2 3" />
        </motion.svg>

        {/* 6. Bottom-right tiny microorganism */}
        <motion.svg
          animate={
            shouldReduceMotion
              ? {}
              : { y: [0, -14, 0], x: [0, -10, 0], rotate: [0, -15, 0] }
          }
          transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden sm:block absolute bottom-20 right-[5%] w-14 h-14 text-[#7665C5] opacity-[0.25]"
          viewBox="0 0 64 64"
          fill="none"
        >
          <circle cx="32" cy="32" r="14" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="32" cy="32" r="6" stroke="#176B9B" strokeWidth="1.5" />
          <circle cx="10" cy="18" r="2.5" fill="#176B9B" />
          <circle cx="54" cy="48" r="3" fill="#10294B" />
          <circle cx="48" cy="14" r="2" fill="#A83D91" />
        </motion.svg>
      </div>

      {/* 1. INSTITUTIONAL HEADER LOGO SHOWCASE */}
      <div className="bg-gradient-to-b from-[#EAF6F8] to-[#EAF6F8]/80 pt-3 pb-2 px-3 sm:px-6 lg:px-8 relative z-30">
        <div className="max-w-[1400px] mx-auto flex items-center gap-2 sm:gap-3">
          {/* Clean Arrow-Only Back Navigation */}
          <Link
            to="/#events"
            aria-label="Back to Symposium"
            className="p-2.5 rounded-full bg-white/90 hover:bg-white text-[#176B9B] hover:text-[#10294B] border border-[#43C5D8]/30 shadow-sm transition-all shrink-0 flex items-center justify-center group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
          </Link>

          {/* Full-Width Rounded White Logo Strip Container (110–130px height on desktop) */}
          <div className="relative flex-1 min-w-0 bg-white rounded-2xl border border-[#43C5D8]/25 shadow-sm px-2 sm:px-5 lg:px-8 py-2.5 lg:py-3 min-h-[84px] sm:min-h-[104px] lg:h-[120px] flex items-center">
            {/* Subtle Left Carousel Arrow (visible on mobile/tablet overflow) */}
            <button
              type="button"
              onClick={() => scrollLogos('left')}
              aria-label="Scroll logos left"
              className="lg:hidden absolute left-1.5 z-10 w-7 h-7 rounded-full bg-white/95 border border-slate-200 shadow flex items-center justify-center text-[#10294B] hover:bg-[#EAF6F8] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Flex-Based Horizontal Logo Row (All 7 visible simultaneously on desktop, smooth scroll on mobile) */}
            <div
              ref={logoStripRef}
              className="w-full flex flex-nowrap items-center justify-start lg:justify-between gap-5 sm:gap-6 lg:gap-4 overflow-x-auto lg:overflow-visible scroll-smooth px-7 lg:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {headerLogos.map((logo) => (
                <img
                  key={logo.alt}
                  src={logo.src}
                  alt={logo.alt}
                  className="h-14 sm:h-16 lg:h-[78px] xl:h-[86px] w-auto max-w-none object-contain shrink-0"
                />
              ))}
            </div>

            {/* Subtle Right Carousel Arrow (visible on mobile/tablet overflow) */}
            <button
              type="button"
              onClick={() => scrollLogos('right')}
              aria-label="Scroll logos right"
              className="lg:hidden absolute right-1.5 z-10 w-7 h-7 rounded-full bg-white/95 border border-slate-200 shadow flex items-center justify-center text-[#10294B] hover:bg-[#EAF6F8] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. HERO SECTION — LIGHT ICY-BLUE WITH SUBTLE BIOTECHNOLOGY ELEMENTS */}
      <section className="relative bg-gradient-to-b from-[#EAF6F8] via-[#F2FAFC] to-[#F9FCFD] pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-[#DDAF32]/40 overflow-hidden">
        {/* Subtle Glowing Cyan & Violet Accents */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#43C5D8]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 -right-24 w-96 h-96 bg-[#7665C5]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-[#A83D91]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Subtle Biotechnology Hero Decorative Elements (5–10% opacity, behind content) */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
          {/* Top-right subtle DNA helix */}
          <svg className="absolute top-6 right-[6%] w-14 h-28 sm:w-16 sm:h-32 text-[#176B9B] opacity-[0.08] rotate-12" viewBox="0 0 64 128" fill="none">
            <path d="M16 10C16 32 48 32 48 54C48 76 16 76 16 98C16 110 26 118 32 120" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M48 10C48 32 16 32 16 54C16 76 48 76 48 98C48 110 38 118 32 120" stroke="#7665C5" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="20" y1="22" x2="44" y2="22" stroke="#43C5D8" strokeWidth="1.3" />
            <line x1="20" y1="43" x2="44" y2="43" stroke="#43C5D8" strokeWidth="1.3" />
            <line x1="20" y1="65" x2="44" y2="65" stroke="#43C5D8" strokeWidth="1.3" />
            <line x1="20" y1="87" x2="44" y2="87" stroke="#43C5D8" strokeWidth="1.3" />
          </svg>

          {/* Bottom-left tiny bacterium */}
          <svg className="absolute bottom-8 left-[6%] w-16 h-16 sm:w-20 sm:h-20 text-[#176B9B] opacity-[0.08] -rotate-12" viewBox="0 0 80 80" fill="none">
            <rect x="20" y="30" width="32" height="16" rx="8" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="29" cy="38" r="2" fill="#43C5D8" />
            <circle cx="40" cy="36" r="1.8" fill="#7665C5" />
            <path d="M52 36C58 33 63 39 69 35M52 40C59 43 64 38 71 42" stroke="#43C5D8" strokeWidth="1.2" strokeLinecap="round" />
          </svg>

          {/* Bottom-right tiny microorganism & microscopic particles */}
          <svg className="absolute bottom-10 right-[10%] w-14 h-14 text-[#7665C5] opacity-[0.08]" viewBox="0 0 64 64" fill="none">
            <circle cx="32" cy="32" r="14" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="32" cy="32" r="6" stroke="#43C5D8" strokeWidth="1.2" />
            <circle cx="10" cy="18" r="2" fill="#43C5D8" />
            <circle cx="54" cy="48" r="2.5" fill="#176B9B" />
            <circle cx="48" cy="14" r="1.5" fill="currentColor" />
          </svg>

          {/* Top-left microscopic particles */}
          <svg className="hidden sm:block absolute top-12 left-[10%] w-16 h-16 text-[#43C5D8] opacity-[0.1]" viewBox="0 0 64 64" fill="none">
            <circle cx="20" cy="20" r="3" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="44" cy="28" r="2" fill="#176B9B" />
            <circle cx="28" cy="46" r="2.5" stroke="#7665C5" strokeWidth="1.2" />
            <line x1="23" y1="21" x2="42" y2="27" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" />
          </svg>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="space-y-6 text-center flex flex-col items-center"
          >
            <div className="flex items-center justify-center w-full">
              {event.logo && (
                <img
                  src={event.logo}
                  alt={`${event.name} logo`}
                  className="h-24 sm:h-32 lg:h-40 w-auto max-w-full object-contain"
                />
              )}
            </div>

            {/* Tagline Pill */}
            <div className="inline-block px-5 py-2 rounded-full bg-[#10294B] border border-[#DDAF32]/70 text-[#FFD76A] font-mono text-xs sm:text-sm font-bold tracking-[0.2em] shadow-md">
              RETHINK. REENGINEER. RELAUNCH.
            </div>

            <p className="text-base sm:text-lg text-[#35465B] leading-relaxed max-w-2xl mx-auto">
              A biotechnology-focused innovation event challenging participants to rethink failed
              commercial products, engineer safer solutions and develop practical relaunch
              strategies.
            </p>

            {/* Hero CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 w-full sm:w-auto">
              {event.googleFormUrl && (
                <a
                  href={event.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#176B9B] hover:bg-[#10294B] text-white font-semibold text-sm tracking-wide shadow-lg shadow-[#176B9B]/25 transition-all duration-200 flex items-center justify-center gap-2 group"
                >
                  <span>REGISTER NOW</span>
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>
              )}

              <button
                onClick={scrollToDetails}
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-white hover:bg-[#EAF6F8] text-[#10294B] font-semibold text-sm border border-[#176B9B]/25 shadow-sm transition-all duration-200 flex items-center justify-center gap-2"
              >
                <span>EXPLORE EVENT DETAILS</span>
                <ChevronDown className="w-4 h-4 text-[#176B9B]" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. EVENT INFORMATION CARDS SECTION */}
      <section className="py-12 -mt-6 relative z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Date & Time */}
            <div className="relative overflow-hidden p-6 rounded-2xl bg-white border border-[#C5A66A]/40 hover:border-[#DDAF32] shadow-md hover:shadow-xl transition-all flex items-start gap-4">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#176B9B] via-[#DDAF32] to-[#43C5D8]" />
              <div className="w-12 h-12 rounded-xl bg-[#EAF6F8] border border-[#C5A66A]/25 p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
                <img src={eventDateImg} alt="Event Date and Time" className="w-full h-full object-contain mix-blend-multiply" />
              </div>
              <div>
                <span className="block text-[11px] font-mono font-bold tracking-wider uppercase text-[#176B9B]">
                  Event Date & Time
                </span>
                <p className="text-lg font-serif font-bold text-[#10294B] mt-0.5">
                  21 January 2027
                </p>
                <p className="text-sm text-[#35465B] font-medium flex items-center gap-1.5 mt-1">
                  <Clock className="w-3.5 h-3.5 text-[#C5A66A]" />
                  09:30 AM – 01:30 PM
                </p>
              </div>
            </div>

            {/* Registration Fee */}
            <div className="relative overflow-hidden p-6 rounded-2xl bg-white border border-[#C5A66A]/40 hover:border-[#DDAF32] shadow-md hover:shadow-xl transition-all flex items-start gap-4">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#7665C5] via-[#DDAF32] to-[#43C5D8]" />
              <div className="w-12 h-12 rounded-xl bg-[#7665C5]/10 border border-[#C5A66A]/25 p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
                <img src={registrationFeeImg} alt="Registration Fee" className="w-full h-full object-contain mix-blend-multiply" />
              </div>
              <div>
                <span className="block text-[11px] font-mono font-bold tracking-wider uppercase text-[#7665C5]">
                  Registration Fee
                </span>
                <p className="text-2xl font-serif font-bold text-[#10294B] mt-0.5">₹150</p>
                <p className="text-xs text-[#35465B] mt-1">
                  {event.participationType} • {event.venue}
                </p>
              </div>
            </div>

            {/* Cash Prizes */}
            <div className="relative overflow-hidden p-6 rounded-2xl bg-white border border-[#DDAF32]/60 hover:border-[#DDAF32] shadow-md hover:shadow-xl transition-all flex items-start gap-4">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C5A66A] via-[#FFD76A] to-[#A83D91]" />
              <div className="w-12 h-12 rounded-xl bg-[#DDAF32]/10 border border-[#DDAF32]/35 p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
                <img src={prizeImg} alt="Cash Prizes" className="w-full h-full object-contain mix-blend-multiply" />
              </div>
              <div>
                <span className="block text-[11px] font-mono font-bold tracking-wider uppercase text-[#A17822]">
                  Cash Prizes
                </span>
                <p className="text-base font-serif font-bold text-[#10294B] mt-0.5">
                  Winner: ₹1,000
                </p>
                <p className="text-sm font-semibold text-[#176B9B] mt-0.5">
                  Runner-up: ₹750
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. THE CHALLENGE — 5-STEP INNOVATION PROCESS */}
      <section id="revanta-details" className="py-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-14"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-[#DDAF32]/50 shadow-sm mb-4">
              <img
                src={challengeOverviewImg}
                alt="The Challenge"
                className="w-5 h-5 object-contain mix-blend-multiply"
              />
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-[#176B9B]">
                Rethink. Reengineer. Relaunch.
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-extrabold text-[#10294B] tracking-tight">
              THE CHALLENGE
            </h2>
            <p className="text-sm sm:text-base text-[#35465B] mt-4 leading-relaxed">
              REVANTA is a Biotechnology Product Revival Challenge organized by the IEEE EMBS Student
              Chapter, Jeppiaar Engineering College (Autonomous).
            </p>
          </motion.div>

          {/* 4-Step Progression: Centered on Desktop, Vertical Timeline on Mobile */}
          <div className="relative max-w-5xl mx-auto">
            {/* Desktop Horizontal Connecting Line (starts at center of 01, ends at center of 04) */}
            <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-[#43C5D8] via-[#7665C5] to-[#A83D91] opacity-40 z-0" />
            {/* Mobile Vertical Connecting Line */}
            <div className="lg:hidden absolute top-6 bottom-6 left-7 w-0.5 bg-gradient-to-b from-[#43C5D8] via-[#7665C5] to-[#A83D91] opacity-40 z-0" />

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6 relative z-10">
              {challengeSteps.map((step, idx) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : idx * 0.08 }}
                  className="flex lg:flex-col items-start gap-5 lg:gap-4 group"
                >
                  {/* Large Prominent Step Badge */}
                  <div className="relative shrink-0 lg:mx-auto">
                    <div
                      className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br ${step.accent} text-white flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300`}
                    >
                      <span className="text-xl sm:text-2xl font-serif font-extrabold tracking-tight">
                        {step.num}
                      </span>
                    </div>
                  </div>

                  {/* Step Content */}
                  <div className="flex-1 lg:text-center pt-0.5 lg:pt-2">
                    <h3 className="text-lg font-serif font-bold text-[#10294B] mb-2.5 group-hover:text-[#176B9B] transition-colors">
                      {step.title}
                    </h3>
                    <ul className="space-y-2 text-xs sm:text-sm text-[#35465B] leading-relaxed lg:text-left bg-white/80 backdrop-blur-sm p-4 rounded-xl border border-[#43C5D8]/25 shadow-sm">
                      {step.points.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2">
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

      {/* 6. EVENT AGENDA — CONNECTED PROCESS FLOWCHART */}
      <section className="py-16 bg-gradient-to-b from-[#EAF6F8]/60 via-[#F4FAFC] to-[#F9FCFD] border-y border-[#43C5D8]/20 relative z-10 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-[#7665C5]/30 shadow-sm mb-4">
              <img
                src={eventScheduleImg}
                alt="Event Agenda"
                className="w-5 h-5 object-contain mix-blend-multiply"
              />
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-[#7665C5]">
                From Product Discovery to Innovation Pitch
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-extrabold text-[#10294B] tracking-tight">
              EVENT AGENDA
            </h2>
          </motion.div>

          {/* FLOWCHART: Exact 2-Stage + 3-Milestone Process Flow */}
          <div className="space-y-6">
            {/* 1. EVENT START MILESTONE (Centered) */}
            <div className="flex justify-center">
              <div className="px-6 py-3 rounded-full bg-[#10294B] text-white shadow-lg border-2 border-[#43C5D8] inline-flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#43C5D8] animate-pulse" />
                <span className="text-xs font-mono font-bold tracking-widest uppercase">
                  EVENT BEGINS • 09:30 AM IST
                </span>
                <Play className="w-3.5 h-3.5 text-[#43C5D8] fill-[#43C5D8]" />
              </div>
            </div>

            <div className="flex justify-center text-[#176B9B]">
              <ArrowDown className="w-5 h-5" />
            </div>

            {/* 2. MAIN HORIZONTAL FLOW: STAGE 01 -> PPT SUBMISSION MILESTONE -> STAGE 02 */}
            <div className="flex flex-col lg:flex-row items-center lg:items-stretch justify-between gap-4 lg:gap-4">
              {/* STAGE 01 */}
              <motion.div
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="w-full lg:flex-1 rounded-2xl bg-white border-2 border-[#176B9B]/35 shadow-md hover:shadow-xl transition-shadow p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-mono font-bold tracking-widest uppercase px-3.5 py-1 rounded-full bg-[#176B9B] text-white">
                      STAGE 01
                    </span>
                    <span className="text-xs font-mono font-bold px-3 py-1 rounded-lg bg-[#EAF6F8] text-[#10294B] border border-[#43C5D8]/40 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#176B9B]" />
                      10:00 AM – 12:00 PM
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-[#10294B] mb-4 leading-snug">
                    TOPIC ALLOTMENT &amp; SOLUTION / PPT PREPARATION
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#35465B]">
                    {[
                      'Random allotment of failed commercial products.',
                      'Product swaps are not allowed.',
                      "Research and identify the reasons behind the product's failure.",
                      'Design a practical biological or technical solution.',
                      'Create a product relaunch advertisement.',
                      'Prepare a 6–8 slide PowerPoint presentation.'
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#43C5D8] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              {/* Connector Arrow */}
              <div className="flex items-center justify-center text-[#A83D91] shrink-0">
                <ArrowDown className="w-6 h-6 lg:hidden" />
                <ArrowRight className="w-6 h-6 hidden lg:block" />
              </div>

              {/* PPT SUBMISSION DEADLINE MILESTONE */}
              <motion.div
                initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: shouldReduceMotion ? 0 : 0.08 }}
                className="w-full sm:w-auto lg:w-52 shrink-0 flex items-center justify-center"
              >
                <div className="w-full rounded-2xl bg-gradient-to-br from-[#7665C5] to-[#A83D91] text-white p-6 shadow-lg border-2 border-white text-center">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-2.5">
                    <AlertTriangle className="w-5 h-5 text-white" />
                  </div>
                  <span className="block text-[10px] font-mono font-bold tracking-widest uppercase text-white/85">
                    MILESTONE
                  </span>
                  <h4 className="text-base font-serif font-bold mt-1">
                    PPT SUBMISSION DEADLINE
                  </h4>
                  <div className="mt-3 inline-block px-3 py-1.5 rounded-lg bg-[#10294B]/45 text-xs font-mono font-bold">
                    Before 12:15 PM
                  </div>
                </div>
              </motion.div>

              {/* Connector Arrow */}
              <div className="flex items-center justify-center text-[#7665C5] shrink-0">
                <ArrowDown className="w-6 h-6 lg:hidden" />
                <ArrowRight className="w-6 h-6 hidden lg:block" />
              </div>

              {/* STAGE 02 */}
              <motion.div
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: shouldReduceMotion ? 0 : 0.14 }}
                className="w-full lg:flex-1 rounded-2xl bg-white border-2 border-[#7665C5]/35 shadow-md hover:shadow-xl transition-shadow p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-mono font-bold tracking-widest uppercase px-3.5 py-1 rounded-full bg-[#7665C5] text-white">
                      STAGE 02
                    </span>
                    <span className="text-xs font-mono font-bold px-3 py-1 rounded-lg bg-[#7665C5]/10 text-[#10294B] border border-[#7665C5]/30 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#7665C5]" />
                      12:45 PM – 02:30 PM
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-[#10294B] mb-4 leading-snug">
                    LIVE PPT PRESENTATION &amp; JURY Q&amp;A
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#35465B] mb-5">
                    {[
                      'Teams present their prepared 6–8 slide PPT to the judging panel.',
                      'Explain their product failure analysis.',
                      'Present their proposed biological or technical solution.',
                      'Explain their product relaunch strategy.'
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#7665C5] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Presentation Format */}
                <div className="pt-3.5 border-t border-slate-100 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-md bg-[#EAF6F8] text-[#176B9B] border border-[#43C5D8]/30">
                    5 minutes – Presentation
                  </span>
                  <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-md bg-[#A83D91]/10 text-[#A83D91] border border-[#A83D91]/25">
                    2 minutes – Jury Q&amp;A
                  </span>
                </div>
              </motion.div>
            </div>

            <div className="flex justify-center text-[#10294B]">
              <ArrowDown className="w-5 h-5" />
            </div>

            {/* 3. EVENT COMPLETION MILESTONE (Centered) */}
            <div className="flex justify-center">
              <div className="px-6 py-3 rounded-full bg-white text-[#10294B] shadow-lg border-2 border-[#10294B] inline-flex items-center gap-2.5">
                <Flag className="w-4 h-4 text-[#176B9B]" />
                <span className="text-xs font-mono font-bold tracking-widest uppercase">
                  COMPETITION COMPLETED • 02:30 PM IST
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. RULES & REGULATIONS — COMPACT 6-POINT GUIDELINE GRID */}
      <section className="py-7 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Compact Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
            <div>
              <span className="text-[11px] font-mono font-bold tracking-widest uppercase text-[#176B9B] block">
                Important guidelines every participant must follow.
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#10294B] tracking-tight">
                RULES &amp; REGULATIONS
              </h2>
            </div>
          </div>

          {/* Compact 3-Column x 2-Row Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              {
                num: '01',
                title: 'Participation',
                desc: 'Students can participate individually or in teams of 2–3 members (Maximum 15 teams).',
                accent: 'text-[#176B9B] bg-[#EAF6F8]'
              },
              {
                num: '02',
                title: 'Product Allocation',
                desc: 'Products will be assigned randomly during the topic selection slot; topic swaps are not allowed.',
                accent: 'text-[#176B9B] bg-[#EAF6F8]'
              },
              {
                num: '03',
                title: 'Presentation Requirements',
                desc: 'Keep the presentation simple (6–8 slides) covering failure reason, new solution, relaunch ad, and legal steps.',
                accent: 'text-[#7665C5] bg-[#7665C5]/10'
              },
              {
                num: '04',
                title: 'Tools & Originality',
                desc: 'Teams may use PowerPoint, Canva, or Google Slides. Copied or plagiarised content will lead to disqualification.',
                accent: 'text-[#7665C5] bg-[#7665C5]/10'
              },
              {
                num: '05',
                title: 'Submission & Presentation Timing',
                desc: 'Submit the final PPT before 12:15 PM. Each team gets 5 minutes to present and 2 minutes for Q&A.',
                accent: 'text-[#A83D91] bg-[#A83D91]/10'
              },
              {
                num: '06',
                title: 'Final Decision',
                desc: "The judges' decision will be final and binding.",
                accent: 'text-[#10294B] bg-slate-100'
              }
            ].map((rule) => (
              <div
                key={rule.num}
                className="rounded-xl bg-white border border-[#43C5D8]/30 shadow-sm p-3.5 hover:border-[#176B9B]/50 transition-colors"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${rule.accent} shrink-0`}>
                    {rule.num}
                  </span>
                  <h3 className="text-sm font-serif font-bold text-[#10294B] leading-snug">
                    {rule.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-[13px] text-[#35465B] leading-[1.45]">
                  {rule.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. JUDGING CRITERIA — COMPACT 100% EVALUATION LAYOUT */}
      <section className="py-7 bg-gradient-to-b from-[#EAF6F8]/60 to-[#F9FCFD] border-t border-[#43C5D8]/20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-white border border-[#43C5D8]/30 shadow-md p-4 sm:p-5">
            {/* Compact Header + Total 100% Badge + Thin Stacked Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <span className="text-[11px] font-mono font-bold tracking-widest uppercase text-[#A83D91] block">
                  Five evaluation pillars. One winning innovation.
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#10294B] tracking-tight">
                  JUDGING CRITERIA
                </h2>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10294B] text-white text-xs font-mono font-bold">
                <span className="text-[#43C5D8]">TOTAL:</span>
                <span>100%</span>
              </div>
            </div>

            <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden flex mb-4">
              <div className="h-full bg-[#176B9B]" style={{ width: '30%' }} />
              <div className="h-full bg-[#43C5D8]" style={{ width: '30%' }} />
              <div className="h-full bg-[#7665C5]" style={{ width: '20%' }} />
              <div className="h-full bg-[#10294B]" style={{ width: '20%' }} />
            </div>

            {/* Compact 2-Column Evaluation Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                { num: '01', name: 'Biological Root-Cause Analysis', pct: 30, color: 'bg-[#176B9B]', text: 'text-[#176B9B]' },
                { num: '02', name: 'Solution Feasibility & Bio-Safety', pct: 30, color: 'bg-[#43C5D8]', text: 'text-[#0E7490]' },
                { num: '03', name: 'Refined Advertisement', pct: 20, color: 'bg-[#7665C5]', text: 'text-[#7665C5]' },
                { num: '04', name: 'Presentation & Q&A', pct: 20, color: 'bg-[#10294B]', text: 'text-[#10294B]' }
              ].map((crit) => (
                <div
                  key={crit.num}
                  className="p-3 rounded-xl bg-[#F9FCFD] border border-slate-200/80"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={`text-[11px] font-mono font-bold ${crit.text} shrink-0`}>
                        {crit.num}.
                      </span>
                      <span className="text-xs sm:text-sm font-serif font-bold text-[#10294B] truncate">
                        {crit.name}
                      </span>
                    </div>
                    <span className={`text-sm font-mono font-extrabold ${crit.text} shrink-0`}>
                      {crit.pct}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-200/70 overflow-hidden">
                    <div className={`h-full rounded-full ${crit.color}`} style={{ width: `${crit.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. JURY MEMBERS — MEET THE JURY */}
      <section className="py-12 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-[#176B9B]">
              Distinguished experts. Diverse perspectives. Excellence in innovation.
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#10294B] mt-2">
              MEET THE JURY
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {juryMembersData.map((jury, idx) => (
              <motion.div
                key={jury.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : idx * 0.08 }}
                className="group rounded-2xl bg-white border border-[#43C5D8]/30 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
              >
                {/* Portrait */}
                <div className="relative h-60 w-full bg-[#EAF6F8] overflow-hidden">
                  <img
                    src={jury.photo}
                    alt={jury.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#10294B]/85 backdrop-blur-sm text-white text-[10px] font-mono font-bold">
                    {jury.experience}
                  </div>
                </div>

                {/* Details */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="text-lg font-serif font-bold text-[#10294B] group-hover:text-[#176B9B] transition-colors">
                      {jury.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#176B9B] mt-0.5">
                      {jury.designation} • {jury.department}
                    </p>
                    <p className="text-xs text-[#35465B] mt-1">{jury.institution}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-100">
                    <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                      Area of Expertise
                    </span>
                    <p className="text-xs font-medium text-[#10294B] mt-0.5">{jury.expertise}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. COLLABORATION PARTNER — DEPARTMENT OF BIOTECHNOLOGY */}
      <section className="py-12 bg-gradient-to-b from-[#EAF6F8]/70 to-[#F9FCFD] border-y border-[#43C5D8]/20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-[#176B9B]">
              {collaborationPartnerData.subtitle}
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#10294B] mt-2">
              COLLABORATION PARTNER
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Side: Department Name, Description & Key Highlights */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <span className="inline-block text-[11px] font-mono font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-white text-[#176B9B] border border-[#43C5D8]/35 mb-3">
                  Academic Partner
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#10294B] leading-tight">
                  {collaborationPartnerData.departmentName}
                </h3>
                <p className="text-sm font-mono font-bold text-[#176B9B] mt-1">
                  {collaborationPartnerData.institutionName}
                </p>
              </div>

              <div className="space-y-3 text-sm text-[#35465B] leading-relaxed">
                {collaborationPartnerData.descriptions.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              {/* Compact Visual Highlights */}
              <div className="grid grid-cols-2 gap-2.5 pt-2">
                {collaborationPartnerData.highlights.map((hl) => (
                  <div
                    key={hl}
                    className="px-3 py-2.5 rounded-xl bg-white border border-[#43C5D8]/30 shadow-sm flex items-center gap-2"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#43C5D8] shrink-0" />
                    <span className="text-xs font-semibold text-[#10294B]">{hl}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side: Interactive Department Photo Slideshow */}
            <div className="lg:col-span-7">
              <div
                className="relative rounded-2xl overflow-hidden bg-[#10294B] border border-[#43C5D8]/35 shadow-xl aspect-[16/10]"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                {slides.map((slide, idx) => (
                  <div
                    key={slide.id}
                    className={`absolute inset-0 transition-opacity duration-700 ${idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                      }`}
                  >
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#10294B]/90 via-[#10294B]/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-white">
                      <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-widest text-[#43C5D8] mb-1">
                        {slide.title}
                      </span>
                      <p className="text-xs sm:text-sm text-white/90 leading-snug max-w-xl">
                        {slide.caption}
                      </p>
                    </div>
                  </div>
                ))}

                {/* Previous / Next Arrows */}
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous slide"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#10294B] shadow-md flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#10294B] shadow-md flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Slide Indicators */}
                <div className="absolute bottom-3 right-5 z-20 flex items-center gap-1.5">
                  {slides.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setCurrentSlide(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all ${idx === currentSlide ? 'w-6 bg-[#43C5D8]' : 'w-2 bg-white/50 hover:bg-white/80'
                        }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. EVENT LEAD SECTION — EDITORIAL LEADERSHIP PROFILES */}
      <section className="py-10 relative z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-block text-[11px] font-mono font-bold tracking-widest uppercase text-[#176B9B] px-3 py-1 rounded-full bg-[#EAF6F8] border border-[#43C5D8]/35 mb-2">
              STUDENT LEADERSHIP
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-[#10294B] tracking-tight">
              Meet Our Event Leaders
            </h2>
            <p className="text-sm sm:text-base text-[#35465B] mt-2">
              The student team driving REVANTA towards innovation and excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {studentLeads.map((lead, idx) => (
              <div
                key={lead.name}
                className="group rounded-2xl bg-gradient-to-br from-white via-[#F9FCFD] to-[#EAF6F8]/60 border border-[#43C5D8]/35 hover:border-[#176B9B]/60 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col sm:flex-row items-stretch"
              >
                {/* Prominent Framed Portrait */}
                <div className="w-36 mx-auto sm:mx-0 mt-4 sm:mt-0 rounded-xl sm:rounded-none sm:w-44 h-auto shrink-0 bg-[#EAF6F8] overflow-hidden relative">
                  {lead.photo ? (
                    <img
                      src={lead.photo}
                      alt={lead.name}
                      className="block w-full h-auto sm:h-full object-contain sm:object-cover object-center sm:object-top"
                    />
                  ) : (
                    <div
                      className={`w-full h-full flex items-center justify-center font-serif font-bold text-3xl text-white ${idx === 0
                        ? 'bg-gradient-to-br from-[#10294B] to-[#176B9B]'
                        : 'bg-gradient-to-br from-[#7665C5] to-[#A83D91]'
                        }`}
                    >
                      {getInitials(lead.name)}
                    </div>
                  )}
                </div>

                {/* Editorial Profile Details */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-center min-w-0">
                  <span
                    className={`inline-block self-start text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-md mb-2 ${idx === 0
                      ? 'bg-[#10294B] text-[#43C5D8]'
                      : 'bg-[#7665C5]/15 text-[#7665C5] border border-[#7665C5]/30'
                      }`}
                  >
                    {idx === 0 ? 'EVENT LEAD' : 'EVENT CO-LEAD'}
                  </span>

                  <h3 className="text-xl sm:text-2xl font-serif font-extrabold text-[#10294B] leading-tight mb-3">
                    {lead.name}
                  </h3>

                  <div className="space-y-2 pt-3 border-t border-slate-200/70">
                    <a
                      href={`tel:${lead.phone}`}
                      className="flex items-center gap-2.5 text-xs sm:text-sm font-mono font-semibold text-[#176B9B] hover:text-[#10294B] transition-colors"
                    >
                      <span className="w-7 h-7 rounded-lg bg-[#EAF6F8] border border-[#43C5D8]/30 flex items-center justify-center shrink-0">
                        <Phone className="w-3.5 h-3.5 text-[#176B9B]" />
                      </span>
                      <span>{lead.phone}</span>
                    </a>

                    <a
                      href={`mailto:${lead.email}`}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-[#35465B] hover:text-[#176B9B] transition-colors min-w-0"
                    >
                      <span className="w-7 h-7 rounded-lg bg-[#EAF6F8] border border-[#43C5D8]/30 flex items-center justify-center shrink-0">
                        <Mail className="w-3.5 h-3.5 text-[#176B9B]" />
                      </span>
                      <span className="truncate">{lead.email}</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. IEEE SOCIETIES HORIZONTAL LOGO MARQUEE */}
      <section className="py-12 bg-[#EAF6F8]/70 border-y border-[#43C5D8]/20 overflow-hidden relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-8">
          <span className="text-xs font-mono font-bold tracking-widest uppercase text-[#176B9B]">
            IEEE Student Branch Chapters & Affinity Groups
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#10294B] mt-2">
            Collaborating IEEE Societies
          </h2>
        </div>

        <div className="relative w-full py-2 overflow-hidden">
          {/* Left & Right edge fades */}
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
                    <img
                      src={soc.src}
                      alt={soc.alt}
                      className="w-full h-full object-contain"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. POSTER-INSPIRED CURVED FOOTER */}
      <footer className="relative bg-[#10294B] text-white pt-16 pb-10 mt-8">
        {/* Flowing Cyan/Blue Curved Upper Border */}
        <div className="absolute top-0 left-0 right-0 -translate-y-[98%] overflow-hidden leading-none pointer-events-none">
          <svg
            viewBox="0 0 1440 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-10 sm:h-14"
            preserveAspectRatio="none"
          >
            <path
              d="M0 35 C360 80, 1080 -10, 1440 35 L1440 70 L0 70 Z"
              fill="#43C5D8"
              opacity="0.35"
            />
            <path
              d="M0 45 C400 10, 1040 80, 1440 25 L1440 70 L0 70 Z"
              fill="#10294B"
            />
          </svg>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <span className="text-xl font-serif font-bold tracking-wide text-white block">
              IEEE SB JEC
            </span>
            <span className="text-xs font-mono text-[#43C5D8]">
              REVANTA 2027 • RETHINK. REENGINEER. RELAUNCH.
            </span>
          </div>

          {/* Official Social Media Links */}
          <div className="flex items-center gap-3">
            <a
              href={symposiumData.contact.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#43C5D8] text-white hover:text-[#10294B] flex items-center justify-center transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={symposiumData.contact.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#43C5D8] text-white hover:text-[#10294B] flex items-center justify-center transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={symposiumData.contact.socialLinks.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X / Twitter"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#43C5D8] text-white hover:text-[#10294B] flex items-center justify-center transition-colors"
            >
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
