import React, { useState, useEffect } from 'react';

export default function CountdownTimer({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isCompleted: false
  });

  useEffect(() => {
    function calculateTime() {
      const difference = +new Date(targetDate) - +new Date();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
          isCompleted: false
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isCompleted: true });
      }
    }

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  const units = [
    { label: 'DAYS', value: timeLeft.days },
    { label: 'HOURS', value: timeLeft.hours },
    { label: 'MINUTES', value: timeLeft.minutes },
    { label: 'SECONDS', value: timeLeft.seconds }
  ];

  return (
    <div className="inline-flex items-center gap-2 sm:gap-4 p-2 sm:p-3 rounded-2xl bg-navy-950/80 border border-white/10 backdrop-blur-md shadow-2xl">
      {units.map((unit, idx) => (
        <React.Fragment key={unit.label}>
          <div className="flex flex-col items-center min-w-[58px] sm:min-w-[76px] py-1.5 px-2 rounded-xl bg-navy-850/90 border border-white/5">
            <span className="text-xl sm:text-3xl font-bold font-mono tracking-tight text-white">
              {String(unit.value).padStart(2, '0')}
            </span>
            <span className="text-[9px] sm:text-[10px] font-semibold tracking-widest text-slate-400 mt-0.5">
              {unit.label}
            </span>
          </div>
          {idx < units.length - 1 && (
            <span className="text-ieee-light text-lg sm:text-xl font-bold select-none opacity-60">:</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
