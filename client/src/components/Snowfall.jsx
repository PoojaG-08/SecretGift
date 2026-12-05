import { useMemo } from 'react';

export default function Snowfall({ count = 24 }) {
  const flakes = useMemo(
    () =>
      Array.from({ length: count }, (_, idx) => ({
        id: idx,
        left: `${(idx * 4.3 + (idx % 5) * 3.1) % 100}%`,
        duration: `${9 + (idx % 7) * 2.1}s`,
        delay: `-${(idx % 9) * 1.4}s`,
        size: `${10 + (idx % 4) * 4}px`,
        opacity: 0.35 + (idx % 4) * 0.15,
        char: idx % 3 === 0 ? '❄' : idx % 3 === 1 ? '❅' : '•',
      })),
    [count]
  );

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-30" aria-hidden="true">
      {flakes.map((f) => (
        <span
          key={f.id}
          className="snowflake text-white drop-shadow-[0_1px_2px_rgba(11,61,46,0.25)]"
          style={{
            left: f.left,
            animationDuration: f.duration,
            animationDelay: f.delay,
            fontSize: f.size,
            opacity: f.opacity,
          }}
        >
          {f.char}
        </span>
      ))}
    </div>
  );
}
