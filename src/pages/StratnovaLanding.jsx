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
  Compass,
  Lightbulb,
  Target,
  TrendingUp,
  Building2,
  UserCheck,
  Linkedin
} from 'lucide-react';
import asemicShortLogo from '../assets/asemic_short_logo.png';
import stratnovaLogo from '../assets/events/stratnova.png';
import cherylImg from '../assets/stratnova/cheryl.png';
import tamilImg from '../assets/stratnova/tamil.png';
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
  { src: wieLogo, alt: 'IEEE Women in Engineering' },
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
  { name: 'Home', href: '#sn-hero' },
  { name: 'Focus', href: '#sn-pillars' },
  { name: 'Jury', href: '#sn-jury' },
  { name: 'Coordinators', href: '#sn-coordinators' },
  { name: 'Contact', href: '#sn-contact' }
];

const strategyPillars = [
  {
    num: '01',
    title: 'Strategic Thinking & Planning',
    icon: Compass,
    desc: 'Analyze complex challenges, map constraints, and structure high-impact strategic roadmaps.'
  },
  {
    num: '02',
    title: 'Innovative Ideas & Creativity',
    icon: Lightbulb,
    desc: 'Generate original, actionable solutions that stand out in competitive and real-world arenas.'
  },
  {
    num: '03',
    title: 'Problem-Solving & Decisions',
    icon: Target,
    desc: 'Make sharp, data-informed decisions under pressure while balancing trade-offs.'
  },
  {
    num: '04',
    title: 'Presentation & Execution',
    icon: TrendingUp,
    desc: 'Pitch your strategy persuasively and demonstrate clear execution readiness to the jury.'
  }
];

const coordinators = [
  {
    name: 'Cheryl Prosper R',
    role: 'Student Event Lead',
    phone: '9487254920',
    email: 'prospercheryl19@gmail.com',
    photo: cherylImg
  },
  {
    name: 'Tamilsree A',
    role: 'Student Event Co-Lead',
    phone: '95662 72076',
    email: 'atamilsree@gmail.com',
    photo: tamilImg
  }
];

export default function StratnovaLanding({ event }) {
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const jury = event?.juryMembers?.[0];

  useEffect(() => {
    document.title = 'STRATNOVA — Think. Strategize. Dominate.';
    if (!document.getElementById('stratnova-fonts')) {
      const link = document.createElement('link');
      link.id = 'stratnova-fonts';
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
      className="min-h-screen bg-[#EAF4FF] text-[#101E5A] antialiased overflow-x-clip"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* 1. FIXED NAVIGATION BAR */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#DDAF32]/55 py-2.5'
            : 'bg-white/90 backdrop-blur-sm border-b border-[#BFDBFE] py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link to="/" aria-label="Go to Home page" className="flex items-center gap-3 shrink-0">
            <img src={asemicShortLogo} alt="ASEMIC 2K27" className="h-9 sm:h-10 w-auto object-contain" />
            <div className="hidden sm:block leading-tight border-l border-[#BFDBFE] pl-3">
              <span
                className="block text-sm font-extrabold tracking-[0.14em] text-[#101E5A]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                STRATNOVA
              </span>
              <span className="block text-[10px] tracking-[0.12em] uppercase text-[#1D358C] font-semibold">
                IEEE SIGHT &amp; WIE × S&amp;H
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.name}
                type="button"
                onClick={() => scrollTo(link.href)}
                className="px-3.5 py-2 rounded-lg text-sm font-medium text-[#101E5A]/80 hover:text-[#1D358C] hover:bg-[#DCEEFF] transition-colors cursor-pointer"
              >
                {link.name}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#101E5A] text-[#FFD76A] text-xs sm:text-sm font-semibold border border-[#DDAF32]/75">
              <Compass className="w-3.5 h-3.5 text-[#93C5FD]" />
              <span>Offline Arena</span>
            </span>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2 rounded-lg border border-[#BFDBFE] text-[#101E5A] hover:bg-[#DCEEFF]"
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
              className="lg:hidden bg-white border-t border-[#BFDBFE] px-4 py-3 space-y-1"
            >
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  type="button"
                  onClick={() => scrollTo(link.href)}
                  className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-[#101E5A] hover:bg-[#DCEEFF]"
                >
                  {link.name}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. HERO SECTION — SKY BLUE + ROYAL COBALT NAVY + GOLD POSTER THEME */}
      <section
        id="sn-hero"
        className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 overflow-hidden border-b border-[#C59B38]/45"
        style={{
          background:
            'radial-gradient(circle at 18% 24%, rgba(59,130,246,0.18) 0%, transparent 45%), radial-gradient(circle at 86% 80%, rgba(29,53,140,0.16) 0%, transparent 46%), linear-gradient(180deg, #F3F9FF 0%, #D4E9FF 100%)'
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Top Partner Logos Bar — Endless Left-to-Right Scroll */}
          <style>{`
            @keyframes snMarqueeLTR {
              0% { transform: translateX(-50%); }
              100% { transform: translateX(0); }
            }
          `}</style>
          <div className="mb-7 rounded-2xl bg-white/95 border border-[#C59B38]/55 shadow-sm py-2.5 overflow-hidden relative">
            <div className="absolute top-0 bottom-0 left-0 w-10 sm:w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
            <div className="absolute top-0 bottom-0 right-0 w-10 sm:w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
            <div
              className="flex w-max items-center"
              style={{ animation: 'snMarqueeLTR 24s linear infinite' }}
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
                  <span className="px-2.5 py-1 rounded-lg bg-[#101E5A] text-[#FFD76A] border border-[#DDAF32]/70 text-[11px] font-bold tracking-wider uppercase shrink-0">
                    Dept. of S&amp;H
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
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#101E5A] border border-[#DDAF32]/80 shadow-xs">
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#FFD76A]">
                ASEMIC 2K27 Proudly Presents
              </span>
            </div>

            {/* Event Logo */}
            <div className="mt-5 flex justify-center">
              <img
                src={stratnovaLogo}
                alt="STRATNOVA"
                className="h-28 sm:h-36 md:h-44 w-auto max-w-[90vw] object-contain drop-shadow-md"
              />
            </div>

            <p
              className="mt-3 text-base sm:text-xl font-extrabold tracking-[0.16em] uppercase text-[#101E5A]"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Think. <span className="text-[#9A6512]">Strategize.</span> Dominate.
            </p>

            <p className="mt-3 text-sm sm:text-base text-[#1E336E] max-w-2xl mx-auto leading-relaxed">
              An arena of strategic thinking, innovative ideas, and smart decision-making organized by{' '}
              <strong>IEEE SIGHT AG &amp; WIE AG</strong> in association with the{' '}
              <strong>Department of Science and Humanities</strong>.
            </p>

            {/* Date / Time / Venue Strip (Poster Style) */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto">
              <div className="rounded-xl bg-white/95 border-2 border-[#C59B38]/70 px-4 py-3 flex items-center justify-center gap-3 shadow-xs">
                <Calendar className="w-5 h-5 text-[#1D358C] shrink-0" />
                <div className="text-left">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#9A6512]">Date</span>
                  <span className="text-sm font-bold text-[#101E5A]">20th January 2027</span>
                </div>
              </div>

              <div className="rounded-xl bg-white/95 border-2 border-[#C59B38]/70 px-4 py-3 flex items-center justify-center gap-3 shadow-xs">
                <Clock className="w-5 h-5 text-[#1D358C] shrink-0" />
                <div className="text-left">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#9A6512]">Time</span>
                  <span className="text-sm font-bold text-[#101E5A]">9:00 AM – 3:00 PM</span>
                </div>
              </div>

              <div className="rounded-xl bg-white/95 border-2 border-[#C59B38]/70 px-4 py-3 flex items-center justify-center gap-3 shadow-xs">
                <MapPin className="w-5 h-5 text-[#1D358C] shrink-0" />
                <div className="text-left">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#9A6512]">Venue</span>
                  <span className="text-sm font-bold text-[#101E5A]">Jeppiaar EduCity</span>
                </div>
              </div>
            </div>

            {/* Registration Fees */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
              <div className="rounded-xl bg-[#101E5A] text-white border border-[#DDAF32]/75 px-5 py-3 flex items-center justify-between shadow-sm">
                <span className="text-xs font-bold uppercase tracking-wider text-[#93C5FD]">IEEE Member</span>
                <span className="text-base font-extrabold text-[#FFD76A]">₹100</span>
              </div>
              <div className="rounded-xl bg-[#101E5A] text-white border border-[#DDAF32]/75 px-5 py-3 flex items-center justify-between shadow-sm">
                <span className="text-xs font-bold uppercase tracking-wider text-[#93C5FD]">Non-IEEE Member</span>
                <span className="text-base font-extrabold text-[#FFD76A]">₹150</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <span className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#101E5A] text-[#FFD76A] font-semibold text-sm border-2 border-[#DDAF32] shadow-md">
                <Compass className="w-4 h-4 text-[#93C5FD]" />
                <span>Registration Opens Soon</span>
              </span>

              <button
                type="button"
                onClick={() => scrollTo('#sn-pillars')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-[#DCEEFF] text-[#101E5A] font-semibold text-sm border-2 border-[#C59B38]/75 shadow-xs transition-colors cursor-pointer"
              >
                <span>Explore Focus Areas</span>
                <ChevronDown className="w-4 h-4 text-[#1D358C]" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. FOUR STRATEGIC FOCUS PILLARS */}
      <section id="sn-pillars" className="py-12 sm:py-16 bg-white border-b border-[#C59B38]/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-block px-5 py-1 rounded-full bg-[#101E5A] text-[#FFD76A] border border-[#DDAF32]/75 text-[11px] font-bold tracking-[0.22em] uppercase">
              Event Overview
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#101E5A] mt-3"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Core Strategic Pillars
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {strategyPillars.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.num}
                  className="relative overflow-hidden rounded-2xl bg-[#F3F9FF] border-2 border-[#C59B38]/65 p-5 shadow-sm flex flex-col justify-between"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#101E5A] via-[#DDAF32] to-[#1D358C]" />
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3 pt-1">
                      <span className="text-xs font-extrabold tracking-widest text-[#9A6512]">{item.num}</span>
                      <div className="w-9 h-9 rounded-lg bg-[#101E5A] border border-[#DDAF32]/75 flex items-center justify-center text-[#FFD76A]">
                        <IconComp className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-[#101E5A] mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#1E336E] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CONFIRMED INDUSTRY JURY */}
      <section id="sn-jury" className="py-12 bg-[#EAF4FF] border-b border-[#C59B38]/40">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#9A6512]">
              Evaluation Panel
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#101E5A] mt-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Meet the Industry Expert
            </h2>
          </div>

          {jury && (
            <div className="relative overflow-hidden rounded-2xl bg-white border-2 border-[#DDAF32] shadow-md flex flex-col sm:flex-row items-center">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#101E5A] via-[#DDAF32] to-[#1D358C]" />
              <div className="w-full sm:w-56 bg-[#F3F9FF] shrink-0 overflow-hidden sm:self-stretch flex items-center justify-center">
                {jury.photo ? (
                  <img
                    src={jury.photo}
                    alt={jury.name}
                    className="w-full h-72 sm:h-full object-cover object-top block"
                  />
                ) : (
                  <UserCheck className="w-12 h-12 text-[#1D358C]" />
                )}
              </div>
              <div className="p-6 sm:p-7 flex-1 text-center sm:text-left space-y-2.5">
                <span className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] px-2.5 py-0.5 rounded-full bg-[#EFF6FF] text-[#101E5A] border border-[#C59B38]/60">
                  Industry Expert
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#101E5A]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {jury.name}
                </h3>
                <p className="text-sm font-semibold text-[#1D358C]">
                  {jury.designation} • {jury.organization}
                </p>
                {jury.expertise && (
                  <p className="text-xs sm:text-sm text-[#1E336E] leading-relaxed">{jury.expertise}</p>
                )}
                {jury.linkedin && (
                  <div className="pt-1.5">
                    <a
                      href={jury.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0A66C2] hover:bg-[#004182] text-white text-xs font-semibold transition-colors"
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                      <span>LinkedIn Profile</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5. EVENT COORDINATORS */}
      <section id="sn-coordinators" className="py-10 bg-white border-b border-[#C59B38]/40">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-6">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#9A6512]">
              Event Leadership
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-[#101E5A] mt-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Event Coordinators
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {coordinators.map((c) => (
              <div
                key={c.name}
                className="rounded-2xl bg-[#101E5A] text-white border-2 border-[#DDAF32]/75 p-4 flex items-center gap-3.5 shadow-sm"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-white/10 border border-[#FFD76A]/75 overflow-hidden shrink-0">
                  <img
                    src={c.photo}
                    alt={c.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-[#FFD76A]">{c.role}</span>
                  <h3 className="text-base font-bold text-white truncate mt-0.5">{c.name}</h3>
                  <a href={`tel:${c.phone.replace(/\s+/g, '')}`} className="inline-flex items-center gap-1.5 text-xs text-blue-100 hover:text-[#FFD76A] mt-1">
                    <Phone className="w-3.5 h-3.5 text-[#FFD76A] shrink-0" />
                    <span>{c.phone}</span>
                  </a>
                  <a href={`mailto:${c.email}`} className="flex items-center gap-1.5 text-xs text-blue-200 hover:text-[#FFD76A] truncate mt-0.5">
                    <Mail className="w-3.5 h-3.5 text-[#FFD76A] shrink-0" />
                    <span className="truncate">{c.email}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. IEEE SOCIETIES ENDLESS HORIZONTAL MARQUEE (CIRCULAR LOGOS) */}
      <section className="py-8 bg-gradient-to-r from-[#D4E9FF] via-[#F3F9FF] to-[#D4E9FF] border-b border-[#C59B38]/40 overflow-hidden">
        <div className="relative w-full py-2 overflow-hidden">
          <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[#D4E9FF] to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[#D4E9FF] to-transparent z-10 pointer-events-none" />

          <div className="flex w-max animate-marquee pause-marquee">
            {[0, 1].map((dupIdx) => (
              <div key={dupIdx} className="flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8 shrink-0">
                {societyLogos.map((soc, idx) => (
                  <div
                    key={`${dupIdx}-${soc.alt}-${idx}`}
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white border-2 border-[#DDAF32]/65 shadow-sm flex items-center justify-center p-3 shrink-0"
                  >
                    <img src={soc.src} alt={soc.alt} className="w-full h-full object-contain" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer id="sn-contact" className="bg-[#101E5A] text-white py-9 border-t-2 border-[#DDAF32]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <img src={asemicShortLogo} alt="ASEMIC 2K27" className="h-9 w-auto object-contain" />
            <div>
              <p className="text-sm font-bold tracking-wide">STRATNOVA • ASEMIC 2K27</p>
              <p className="text-xs text-blue-200 flex items-center justify-center sm:justify-start gap-1 mt-0.5">
                <Building2 className="w-3.5 h-3.5 text-[#FFD76A]" />
                <span>IEEE SIGHT &amp; WIE × Dept. of Science &amp; Humanities, JEC</span>
              </p>
            </div>
          </div>

          <Link
            to="/"
            className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-[#DDAF32]/70 text-xs font-semibold text-[#FFD76A] transition-colors"
          >
            Back to ASEMIC 2K27
          </Link>
        </div>
      </footer>
    </div>
  );
}
