import React, { useState, useEffect } from 'react';
import { Menu, X, Award } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { symposiumData } from '../../data/symposium';
import asemicShortLogo from '../../assets/asemic_short_logo.png';
import jecLogoWhite from '../../assets/home/jec_logo_white.png';
import ieeeLogo from '../../assets/revanta/02_ieee_logo.png';
import sacLogoWhite from '../../assets/home/sac_logo_white.png';
import ieeeSbJecWhite from '../../assets/home/ieee_sb_jec_white.png';
import educityLogo from '../../assets/revanta/07_educity_logo.png';

const homeNavbarLogos = [
  { src: jecLogoWhite, alt: 'Jeppiaar Engineering College' },
  { src: ieeeLogo, alt: 'IEEE' },
  { src: asemicShortLogo, alt: 'ASEMIC 2K27' },
  { src: sacLogoWhite, alt: 'IEEE SAC' },
  { src: ieeeSbJecWhite, alt: 'IEEE SB JEC' },
  { src: educityLogo, alt: 'Jeppiaar Educity' }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Main navigation MUST contain exactly: Home | Sponsors | Events | Guest of Honor | Contact
  const navLinks = [
    { name: 'Home', href: '/#hero' },
    { name: 'Sponsors', href: '/#sponsors' },
    { name: 'Events', href: '/#events' },
    { name: 'Guest of Honor', href: '/#guests' },
    { name: 'Contact', href: '/#contact' },
  ];

  const handleNavClick = (href) => {
    setIsOpen(false);
    if (href.startsWith('/#')) {
      const targetId = href.replace('/#', '');
      if (location.pathname === '/') {
        const elem = document.getElementById(targetId);
        if (elem) {
          elem.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        navigate(href);
      }
    }
  };

  const isHome = location.pathname === '/';

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isHome
        ? scrolled
          ? 'bg-[#050706]/90 backdrop-blur-md py-3.5 shadow-2xl border-b border-[#DDAF32]/20'
          : 'bg-[#050706]/75 backdrop-blur-sm py-5 border-b border-[#DDAF32]/15'
        : scrolled
          ? 'glass-nav py-3.5 shadow-2xl'
          : 'bg-navy-950/95 py-5 border-b border-white/10'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Top-left Brand: Full-width 6-logo bar on Home (no white bg), short logo on inner pages */}
          <Link
            to="/"
            className={`flex items-center group ${isHome ? 'flex-1 min-w-0' : 'shrink-0'}`}
          >
            {isHome ? (
              <div className="w-full flex flex-nowrap items-center justify-between gap-2 sm:gap-4 lg:gap-6">
                {homeNavbarLogos.map((logo) => (
                  <img
                    key={logo.alt}
                    src={logo.src}
                    alt={logo.alt}
                    className="h-7 sm:h-9 lg:h-10 w-auto min-w-0 max-w-[15%] object-contain"
                  />
                ))}
              </div>
            ) : (
              <img
                src={asemicShortLogo}
                alt="ASEMIC 2K27"
                className="h-9 sm:h-11 w-auto object-contain group-hover:scale-105 transition-transform"
              />
            )}
          </Link>

          {/* Desktop Navigation: Exactly 5 items */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  if (location.pathname === '/' && link.href.startsWith('/#')) {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }
                }}
                className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white rounded-lg transition-all hover:bg-white/5 relative group tracking-wide"
              >
                {link.name}
                <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-ieee-light scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-full"></span>
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-in Drawer */}
      {isOpen && (
        <div className="lg:hidden glass-nav border-t border-white/10 px-5 pt-4 pb-6 mt-3 space-y-2 animate-in slide-in-from-top-4 duration-200 shadow-2xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                if (location.pathname === '/' && link.href.startsWith('/#')) {
                  e.preventDefault();
                }
                handleNavClick(link.href);
              }}
              className="block px-4 py-3 rounded-xl text-base font-medium text-slate-200 hover:text-white hover:bg-ieee-blue/20 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400 px-2 font-mono">
            <span>IEEE Student Branch</span>
            <span className="text-ieee-light">MADRAS SECTION</span>
          </div>
        </div>
      )}
    </header>
  );
}
