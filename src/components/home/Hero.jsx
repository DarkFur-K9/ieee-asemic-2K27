import React, { useEffect } from 'react';

export default function Hero() {
  useEffect(() => {
    // Lock scrolling until the 3.3s hero entrance animation finishes
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const unlockTimer = setTimeout(() => {
      document.body.style.overflow = prevBodyOverflow || '';
      document.documentElement.style.overflow = prevHtmlOverflow || '';
    }, 3400);

    const handleMessage = (e) => {
      if (e.data?.type === 'scrollTo' && e.data?.target) {
        const elem = document.getElementById(e.data.target);
        if (elem) {
          document.body.style.overflow = prevBodyOverflow || '';
          document.documentElement.style.overflow = prevHtmlOverflow || '';
          elem.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };
    window.addEventListener('message', handleMessage);
    return () => {
      clearTimeout(unlockTimer);
      window.removeEventListener('message', handleMessage);
      document.body.style.overflow = prevBodyOverflow || '';
      document.documentElement.style.overflow = prevHtmlOverflow || '';
    };
  }, []);

  return (
    <section id="hero" className="relative w-full h-[100svh] min-h-[640px] pt-[68px] sm:pt-[80px] bg-black overflow-hidden">
      <iframe
        src="/asemic-hero.html"
        title="ASEMIC 2K27 Hero"
        className="w-full h-full border-0 block"
      />
    </section>
  );
}
