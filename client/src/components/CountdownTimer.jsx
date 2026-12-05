import { useEffect, useState } from 'react';
import { Clock, Sparkles } from 'lucide-react';

function getTimeRemaining(targetDate) {
  const total = new Date(targetDate).getTime() - Date.now();
  if (Number.isNaN(total) || total <= 0) {
    return { total: 0, days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  return {
    total,
    days: Math.floor(total / (1000 * 60 * 60 * 24)),
    hours: Math.floor((total / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((total / 1000 / 60) % 60),
    seconds: Math.floor((total / 1000) % 60),
    expired: false,
  };
}

export default function CountdownTimer({ targetDate, compact = false, onUnlock }) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeRemaining(targetDate));

  useEffect(() => {
    setTimeLeft(getTimeRemaining(targetDate));
    const timer = setInterval(() => {
      const next = getTimeRemaining(targetDate);
      setTimeLeft(next);
      if (next.expired) {
        clearInterval(timer);
        if (onUnlock) onUnlock();
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate, onUnlock]);

  if (timeLeft.expired) {
    return (
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#165B33]/10 text-[#165B33] border border-[#165B33]/30 font-bold text-xs sm:text-sm">
        <Sparkles className="w-4 h-4 text-[#F8B229]" />
        <span>Reveal Day Has Arrived!</span>
      </div>
    );
  }

  if (compact) {
    return (
      <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C62828] bg-[#C62828]/10 px-3 py-1 rounded-full">
        <Clock className="w-3.5 h-3.5" />
        <span>
          {timeLeft.days}d {String(timeLeft.hours).padStart(2, '0')}h{' '}
          {String(timeLeft.minutes).padStart(2, '0')}m {String(timeLeft.seconds).padStart(2, '0')}s
        </span>
      </div>
    );
  }

  const boxes = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Mins', value: timeLeft.minutes },
    { label: 'Secs', value: timeLeft.seconds },
  ];

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-3">
      {boxes.map((box) => (
        <div
          key={box.label}
          className="bg-white border-2 border-[#F8B229]/50 rounded-2xl py-2.5 px-2 text-center shadow-sm"
        >
          <div className="font-display font-bold text-xl sm:text-2xl text-[#C62828]">
            {String(box.value).padStart(2, '0')}
          </div>
          <div className="text-[11px] uppercase tracking-wider font-bold text-[#0B3D2E]/70">
            {box.label}
          </div>
        </div>
      ))}
    </div>
  );
}
