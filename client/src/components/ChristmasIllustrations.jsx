import React from 'react';

export function SantaIllustration({ className = 'w-24 h-24' }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Body */}
      <ellipse cx="60" cy="96" rx="34" ry="20" fill="#C62828" />
      <rect x="28" y="88" width="64" height="8" rx="4" fill="#0B3D2E" />
      <rect x="53" y="86" width="14" height="12" rx="3" fill="#F8B229" />
      <rect x="56" y="89" width="8" height="6" rx="1.5" fill="#0B3D2E" />
      {/* Face */}
      <circle cx="60" cy="54" r="24" fill="#FFD9C0" />
      {/* Rosy Cheeks */}
      <circle cx="46" cy="57" r="4.5" fill="#FF8A80" opacity="0.65" />
      <circle cx="74" cy="57" r="4.5" fill="#FF8A80" opacity="0.65" />
      {/* Eyes */}
      <circle cx="51" cy="50" r="2.8" fill="#0B3D2E" />
      <circle cx="69" cy="50" r="2.8" fill="#0B3D2E" />
      <circle cx="52" cy="49" r="1" fill="#FFFFFF" />
      <circle cx="70" cy="49" r="1" fill="#FFFFFF" />
      {/* Nose */}
      <circle cx="60" cy="55" r="4" fill="#EF5350" />
      {/* Fluffy Beard */}
      <path
        d="M35 58C35 76 46 88 60 88C74 88 85 76 85 58C80 62 72 60 68 58C64 62 56 62 52 58C48 60 40 62 35 58Z"
        fill="#FFFFFF"
      />
      {/* Mustache */}
      <path d="M47 61C51 57 57 59 60 62C63 59 69 57 73 61C69 65 63 64 60 62C57 64 51 65 47 61Z" fill="#FFF8E7" />
      {/* Santa Hat */}
      <path d="M35 42C36 22 50 12 67 14C78 15 86 24 89 34L85 42H35Z" fill="#C62828" />
      <rect x="32" y="38" width="56" height="10" rx="5" fill="#FFFFFF" />
      <circle cx="91" cy="35" r="6.5" fill="#FFFFFF" />
      {/* Little Gift */}
      <rect x="82" y="76" width="22" height="20" rx="4" fill="#165B33" />
      <rect x="91" y="76" width="4" height="20" fill="#F8B229" />
      <rect x="82" y="84" width="22" height="4" fill="#F8B229" />
    </svg>
  );
}

export function ReindeerIllustration({ className = 'w-24 h-24' }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Antlers */}
      <path d="M42 36C36 24 28 20 24 14M34 26L24 26M39 30L42 18" stroke="#8D5B4C" strokeWidth="5" strokeLinecap="round" />
      <path d="M78 36C84 24 92 20 96 14M86 26L96 26M81 30L78 18" stroke="#8D5B4C" strokeWidth="5" strokeLinecap="round" />
      {/* Ears */}
      <ellipse cx="33" cy="46" rx="9" ry="5.5" transform="rotate(-20 33 46)" fill="#A66E4E" />
      <ellipse cx="87" cy="46" rx="9" ry="5.5" transform="rotate(20 87 46)" fill="#A66E4E" />
      {/* Body */}
      <ellipse cx="60" cy="95" rx="28" ry="20" fill="#A66E4E" />
      {/* Scarf */}
      <rect x="38" y="76" width="44" height="11" rx="5.5" fill="#165B33" />
      <rect x="66" y="82" width="11" height="20" rx="4" fill="#165B33" />
      <rect x="66" y="94" width="11" height="4" fill="#F8B229" />
      {/* Head */}
      <circle cx="60" cy="56" r="24" fill="#B67B5B" />
      {/* Snout */}
      <ellipse cx="60" cy="64" rx="15" ry="11" fill="#E8C2A0" />
      {/* Glowing Red Nose */}
      <circle cx="60" cy="60" r="6" fill="#C62828" />
      <circle cx="58" cy="58" r="1.8" fill="#FFFFFF" opacity="0.8" />
      {/* Eyes */}
      <circle cx="49" cy="49" r="3" fill="#0B3D2E" />
      <circle cx="71" cy="49" r="3" fill="#0B3D2E" />
      <circle cx="50" cy="48" r="1" fill="#FFFFFF" />
      <circle cx="72" cy="48" r="1" fill="#FFFFFF" />
      {/* Smile */}
      <path d="M54 68C57 71 63 71 66 68" stroke="#0B3D2E" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function SnowmanIllustration({ className = 'w-24 h-24' }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Twig Arms */}
      <path d="M34 78L16 66M22 70L18 59" stroke="#6D4C41" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M86 78L104 66M98 70L102 59" stroke="#6D4C41" strokeWidth="3.5" strokeLinecap="round" />
      {/* Bottom Ball */}
      <circle cx="60" cy="88" r="26" fill="#FFFFFF" stroke="#E5E0D0" strokeWidth="2" />
      <circle cx="60" cy="84" r="2.8" fill="#0B3D2E" />
      <circle cx="60" cy="94" r="2.8" fill="#0B3D2E" />
      {/* Head */}
      <circle cx="60" cy="52" r="20" fill="#FFFFFF" stroke="#E5E0D0" strokeWidth="2" />
      {/* Scarf */}
      <rect x="42" y="66" width="36" height="9" rx="4.5" fill="#C62828" />
      <rect x="65" y="72" width="9" height="17" rx="3.5" fill="#C62828" />
      <rect x="65" y="81" width="9" height="3" fill="#F8B229" />
      {/* Eyes & Cheeks */}
      <circle cx="52" cy="48" r="2.6" fill="#0B3D2E" />
      <circle cx="68" cy="48" r="2.6" fill="#0B3D2E" />
      <circle cx="47" cy="54" r="3.5" fill="#FFAB91" opacity="0.7" />
      <circle cx="73" cy="54" r="3.5" fill="#FFAB91" opacity="0.7" />
      {/* Carrot Nose */}
      <path d="M60 51L75 55L60 58Z" fill="#F8B229" />
      {/* Smile */}
      <path d="M53 59C57 62 63 62 67 59" stroke="#0B3D2E" strokeWidth="2.2" strokeLinecap="round" />
      {/* Top Hat */}
      <rect x="39" y="31" width="42" height="6" rx="3" fill="#0B3D2E" />
      <rect x="46" y="12" width="28" height="20" rx="4" fill="#0B3D2E" />
      <rect x="46" y="26" width="28" height="5" fill="#C62828" />
      <circle cx="72" cy="28" r="3" fill="#F8B229" />
    </svg>
  );
}

export function ElfIllustration({ className = 'w-24 h-24' }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Body */}
      <ellipse cx="60" cy="96" rx="28" ry="18" fill="#165B33" />
      <path d="M44 79L52 88L60 80L68 88L76 79Z" fill="#C62828" />
      {/* Pointy Ears */}
      <path d="M36 53L23 48L34 61Z" fill="#FFD9C0" />
      <path d="M84 53L97 48L86 61Z" fill="#FFD9C0" />
      {/* Head */}
      <circle cx="60" cy="56" r="22" fill="#FFD9C0" />
      {/* Rosy Cheeks & Eyes */}
      <circle cx="48" cy="59" r="3.8" fill="#FF8A80" opacity="0.6" />
      <circle cx="72" cy="59" r="3.8" fill="#FF8A80" opacity="0.6" />
      <circle cx="52" cy="53" r="2.6" fill="#0B3D2E" />
      <circle cx="68" cy="53" r="2.6" fill="#0B3D2E" />
      <path d="M54 63C57 66 63 66 66 63" stroke="#C62828" strokeWidth="2.4" strokeLinecap="round" />
      {/* Elf Hat */}
      <path d="M36 44C40 20 62 10 85 18L76 44H36Z" fill="#165B33" />
      <path d="M34 40C40 36 47 45 53 40C59 36 66 45 72 40C78 36 84 44 86 40V46H34V40Z" fill="#C62828" />
      <circle cx="87" cy="19" r="5" fill="#F8B229" />
    </svg>
  );
}

export function PenguinIllustration({ className = 'w-24 h-24' }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Feet */}
      <ellipse cx="47" cy="106" rx="9" ry="5" fill="#F8B229" />
      <ellipse cx="73" cy="106" rx="9" ry="5" fill="#F8B229" />
      {/* Body */}
      <ellipse cx="60" cy="72" rx="30" ry="34" fill="#0B3D2E" />
      {/* Belly */}
      <ellipse cx="60" cy="77" rx="21" ry="25" fill="#FFFFFF" />
      {/* Wings */}
      <ellipse cx="29" cy="74" rx="7" ry="16" transform="rotate(18 29 74)" fill="#0B3D2E" />
      <ellipse cx="91" cy="74" rx="7" ry="16" transform="rotate(-18 91 74)" fill="#0B3D2E" />
      {/* Scarf */}
      <rect x="37" y="61" width="46" height="9" rx="4.5" fill="#F8B229" />
      <rect x="67" y="67" width="9" height="16" rx="3.5" fill="#F8B229" />
      {/* Eyes & Cheeks */}
      <circle cx="50" cy="48" r="3" fill="#0B3D2E" />
      <circle cx="70" cy="48" r="3" fill="#0B3D2E" />
      <circle cx="51" cy="47" r="1" fill="#FFFFFF" />
      <circle cx="71" cy="47" r="1" fill="#FFFFFF" />
      <circle cx="44" cy="54" r="3.5" fill="#FF8A80" opacity="0.65" />
      <circle cx="76" cy="54" r="3.5" fill="#FF8A80" opacity="0.65" />
      {/* Beak */}
      <path d="M54 52H66L60 59Z" fill="#F8B229" />
      {/* Santa Beanie */}
      <path d="M37 39C38 22 50 15 62 15C74 15 83 24 84 39H37Z" fill="#C62828" />
      <rect x="35" y="35" width="50" height="8" rx="4" fill="#FFFFFF" />
      <circle cx="60" cy="13" r="5.5" fill="#FFFFFF" />
    </svg>
  );
}

export function ChristmasTreeIllustration({ className = 'w-28 h-28' }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="52" y="92" width="16" height="18" rx="3" fill="#795548" />
      <path d="M60 22L88 55H32L60 22Z" fill="#165B33" />
      <path d="M60 40L95 76H25L60 40Z" fill="#165B33" />
      <path d="M60 58L102 96H18L60 58Z" fill="#0B3D2E" />
      {/* Star */}
      <path
        d="M60 8L63.5 16H72L65 21L67.5 29L60 24L52.5 29L55 21L48 16H56.5L60 8Z"
        fill="#F8B229"
      />
      {/* Ornaments */}
      <circle cx="54" cy="46" r="4" fill="#C62828" />
      <circle cx="69" cy="52" r="3.5" fill="#F8B229" />
      <circle cx="46" cy="70" r="4" fill="#F8B229" />
      <circle cx="73" cy="68" r="4" fill="#C62828" />
      <circle cx="60" cy="84" r="4.2" fill="#C62828" />
      <circle cx="38" cy="88" r="3.5" fill="#FFF8E7" />
      <circle cx="82" cy="87" r="3.5" fill="#F8B229" />
    </svg>
  );
}

export function GiftBoxIllustration({ className = 'w-20 h-20', locked = false }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Box */}
      <rect x="24" y="48" width="72" height="58" rx="10" fill="#C62828" />
      <rect x="18" y="36" width="84" height="18" rx="6" fill="#D32F2F" />
      {/* Ribbons */}
      <rect x="53" y="36" width="14" height="70" fill="#F8B229" />
      <rect x="24" y="68" width="72" height="12" fill="#F8B229" />
      {/* Bow */}
      <path d="M60 36C45 20 33 26 42 36H60Z" fill="#F8B229" />
      <path d="M60 36C75 20 87 26 78 36H60Z" fill="#F8B229" />
      <circle cx="60" cy="36" r="5" fill="#FFD54F" />
      {locked && (
        <g>
          <circle cx="60" cy="74" r="18" fill="#0B3D2E" stroke="#FFF8E7" strokeWidth="3" />
          <path d="M53 72V67C53 63.1 56.1 60 60 60C63.9 60 67 63.1 67 67V72" stroke="#F8B229" strokeWidth="3" strokeLinecap="round" />
          <rect x="50" y="71" width="20" height="15" rx="4" fill="#F8B229" />
          <circle cx="60" cy="78" r="2.2" fill="#0B3D2E" />
        </g>
      )}
    </svg>
  );
}

export function CandyCaneIllustration({ className = 'w-14 h-14' }) {
  return (
    <svg viewBox="0 0 80 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M46 88V36C46 24 38 16 28 16C18 16 14 24 14 32"
        stroke="#FFFFFF"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M46 88V36C46 24 38 16 28 16C18 16 14 24 14 32"
        stroke="#C62828"
        strokeWidth="12"
        strokeLinecap="round"
        strokeDasharray="8 10"
      />
    </svg>
  );
}

export function StockingIllustration({ className = 'w-16 h-16' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M36 24H68V60C68 74 56 86 40 86C28 86 22 78 24 68C26 58 36 56 36 48V24Z"
        fill="#C62828"
      />
      <rect x="31" y="14" width="42" height="15" rx="6" fill="#FFFFFF" />
      <circle cx="48" cy="46" r="4" fill="#F8B229" />
      <circle cx="56" cy="58" r="3" fill="#FFF8E7" />
    </svg>
  );
}

export const AVATAR_MAP = {
  santa: { label: 'Santa Claus', Component: SantaIllustration, bg: 'bg-red-50' },
  reindeer: { label: 'Reindeer', Component: ReindeerIllustration, bg: 'bg-amber-50' },
  snowman: { label: 'Snowman', Component: SnowmanIllustration, bg: 'bg-sky-50' },
  elf: { label: 'Christmas Elf', Component: ElfIllustration, bg: 'bg-emerald-50' },
  penguin: { label: 'Festive Penguin', Component: PenguinIllustration, bg: 'bg-yellow-50' },
};

export function CharacterAvatar({ character = 'santa', size = 'md', className = '' }) {
  const entry = AVATAR_MAP[character] || AVATAR_MAP.santa;
  const Comp = entry.Component;
  const sizeClasses = {
    sm: 'w-9 h-9 p-1',
    md: 'w-12 h-12 p-1.5',
    lg: 'w-16 h-16 p-2',
    xl: 'w-24 h-24 p-2.5',
  }[size] || 'w-12 h-12 p-1.5';

  return (
    <div
      className={`rounded-full ${entry.bg} border-2 border-[#F8B229]/60 flex items-center justify-center shrink-0 shadow-sm ${sizeClasses} ${className}`}
      title={entry.label}
    >
      <Comp className="w-full h-full" />
    </div>
  );
}

export function HeroChristmasScene() {
  return (
    <div className="relative bg-gradient-to-b from-[#0B3D2E] via-[#165B33] to-[#0B3D2E] rounded-[2rem] p-6 sm:p-8 shadow-festive border-4 border-[#F8B229]/70 overflow-hidden">
      {/* Twinkling Sparkles */}
      <span className="sparkle-item absolute top-5 left-7 text-[#F8B229] text-xl">✦</span>
      <span className="sparkle-item absolute top-10 right-10 text-[#FFD54F] text-lg" style={{ animationDelay: '0.6s' }}>✧</span>
      <span className="sparkle-item absolute bottom-16 left-12 text-[#FFF8E7] text-base" style={{ animationDelay: '1.2s' }}>✦</span>
      <span className="sparkle-item absolute top-1/3 left-1/2 text-[#F8B229] text-sm" style={{ animationDelay: '1.7s' }}>✦</span>

      {/* Top Garlands / Stockings / Candy Canes */}
      <div className="flex items-center justify-between mb-3 px-2">
        <CandyCaneIllustration className="w-10 h-12 -rotate-12 animate-wiggle" />
        <div className="flex items-center gap-2 bg-[#FFF8E7]/15 backdrop-blur-sm px-4 py-1.5 rounded-full border border-[#F8B229]/40">
          <span className="text-[#F8B229] text-xs font-bold tracking-wider uppercase">
            North Pole Express
          </span>
        </div>
        <StockingIllustration className="w-12 h-12 rotate-12 animate-wiggle" />
      </div>

      {/* Main Character Gathering */}
      <div className="grid grid-cols-3 items-end gap-2 pt-2 pb-4">
        <div className="flex flex-col items-center animate-floatSlow" style={{ animationDelay: '0.3s' }}>
          <ReindeerIllustration className="w-20 h-20 sm:w-24 sm:h-24" />
          <SnowmanIllustration className="w-16 h-16 sm:w-20 sm:h-20 -mt-3" />
        </div>
        <div className="flex flex-col items-center">
          <ChristmasTreeIllustration className="w-28 h-28 sm:w-32 sm:h-32" />
          <SantaIllustration className="w-24 h-24 sm:w-28 sm:h-28 -mt-10 animate-floatSlow" />
        </div>
        <div className="flex flex-col items-center animate-floatSlow" style={{ animationDelay: '0.8s' }}>
          <ElfIllustration className="w-20 h-20 sm:w-24 sm:h-24" />
          <PenguinIllustration className="w-16 h-16 sm:w-20 sm:h-20 -mt-3" />
        </div>
      </div>

      {/* Snowy Hill & Gifts */}
      <div className="relative bg-[#FFF8E7] rounded-2xl px-4 py-3 flex items-center justify-between gap-3 border-2 border-[#F8B229]/50 shadow-inner">
        <GiftBoxIllustration className="w-12 h-12 shrink-0" />
        <div className="text-center">
          <p className="font-display font-bold text-[#C62828] text-sm sm:text-base">
            100% Secret &amp; Fair Matching
          </p>
          <p className="text-xs text-[#0B3D2E]/80 font-semibold">
            Every gift stays a magical surprise until Reveal Day!
          </p>
        </div>
        <GiftBoxIllustration className="w-12 h-12 shrink-0" locked />
      </div>
    </div>
  );
}
