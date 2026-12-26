import React, { useEffect } from 'react';

export default function Hero() {
  useEffect(() => {
    const handleMessage = (e) => {
      if (e.data?.type === 'scrollTo' && e.data?.target) {
        const elem = document.getElementById(e.data.target);
        if (elem) {
          elem.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <section id="hero" className="relative w-full h-screen min-h-[640px] bg-[#050706] overflow-hidden">
      <iframe
        src="/asemic-hero.html"
        title="ASEMIC 2K27 Hero"
        className="w-full h-full border-0 block"
      />
    </section>
  );
}
