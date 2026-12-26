import React from 'react';
import Hero from '../components/home/Hero';
import SponsorsMarquee from '../components/home/SponsorsMarquee';
import EventsGrid from '../components/home/EventsGrid';
import Guests from '../components/home/Guests';
import MainExcom from '../components/home/MainExcom';
import ContactSection from '../components/home/ContactSection';

export default function Home() {
  return (
    <main
      className="min-h-screen relative bg-[#050706] text-[#F5F1E7]"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(4,107,69,0.14), transparent 65%), radial-gradient(ellipse 60% 45% at 85% 40%, rgba(221,175,50,0.08), transparent 65%), radial-gradient(ellipse 70% 50% at 15% 75%, rgba(2,61,43,0.18), transparent 65%)'
      }}
    >
      {/* 1. HOME: Cinematic Hero with Countdown & Details */}
      <Hero />

      {/* 2. SPONSORS: Industry & Technology Partners */}
      <SponsorsMarquee />

      {/* 3. EVENTS: All Technical Events Grid with Quick Preview Modals */}
      <EventsGrid />

      {/* 4. GUEST OF HONOR: Keynote Speakers & Plenary Assembly */}
      <Guests />

      {/* 4.5 MAIN EXCOM MEMBERS */}
      <MainExcom />

      {/* 5. CONTACT: Secretariat, Convenors & Inquiries */}
      <ContactSection />
    </main>
  );
}
