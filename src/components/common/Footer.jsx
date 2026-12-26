import React from 'react';
import { Award, Mail, Phone, MapPin, ArrowUp, ShieldCheck } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { symposiumData } from '../../data/symposium';

export default function Footer() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { name: 'Home', href: '/#hero' },
    { name: 'Sponsors', href: '/#sponsors' },
    { name: 'Events', href: '/#events' },
    { name: 'Guest of Honor', href: '/#guests' },
    { name: 'Contact', href: '/#contact' },
  ];

  return (
    <footer className={`${isHome ? 'bg-[#050706] border-[#DDAF32]/20' : 'bg-navy-950 border-white/10'} text-slate-400 pt-20 pb-12 border-t text-sm`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-ieee-blue flex items-center justify-center text-white font-bold shadow-lg shadow-ieee-blue/20">
                <Award className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="block text-white font-serif font-bold text-lg leading-tight tracking-tight">
                  {symposiumData.name}
                </span>
                <span className="text-[11px] text-ieee-light font-mono font-medium tracking-wider">
                  IEEE STUDENT BRANCH CHAPTER
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              Premier international-grade technical symposium convening distinguished IEEE chapters, engineering scholars, and research innovators.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-[11px] font-mono text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-ieee-light" />
              <span>Affiliated: IEEE Madras Section</span>
            </div>
          </div>

          {/* Quick Navigation: Exactly 5 items */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-widest uppercase font-mono mb-4 text-slate-200">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {navItems.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="hover:text-white transition-colors duration-200 block py-0.5 text-slate-300"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Secretariat Contact Details */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-widest uppercase font-mono mb-4 text-slate-200">
              Secretariat Desk
            </h4>
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-ieee-light shrink-0 mt-0.5" />
                <span className="leading-relaxed">{symposiumData.contact.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-ieee-light shrink-0" />
                <a href={`mailto:${symposiumData.contact.email}`} className="hover:text-white transition-colors">
                  {symposiumData.contact.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-ieee-light shrink-0" />
                <span>{symposiumData.contact.phones[0]}</span>
              </div>
            </div>
          </div>

          {/* Institutional Compliance Card */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-widest uppercase font-mono mb-4 text-slate-200">
              Academic Protocol
            </h4>
            <div className="p-5 rounded-2xl bg-navy-900/80 border border-white/10 space-y-2.5 text-xs">
              <p className="text-slate-200 font-medium leading-relaxed">
                Adhering to IEEE standards of academic integrity and technical evaluation excellence.
              </p>
              <p className="text-slate-400 text-[11px] leading-normal font-light">
                Individual event participation is certified under official IEEE Student Branch seals upon conclusion of jury scrutiny.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 IEEE Student Branch. All rights reserved. Designed to International Technology Conference specifications.</p>
          
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors border border-white/5 text-xs font-mono"
            aria-label="Scroll to top of page"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5 text-ieee-light" />
          </button>
        </div>

      </div>
    </footer>
  );
}
