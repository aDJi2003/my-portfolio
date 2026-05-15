export const PhantomMask = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 200 120" className={className} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="maskGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FF0000" stopOpacity="0.15" />
        <stop offset="100%" stopColor="#FF0000" stopOpacity="0.05" />
      </linearGradient>
    </defs>
    <path d="M20,65 Q30,30 60,25 Q80,22 100,35 Q120,22 140,25 Q170,30 180,65 Q175,75 160,78 Q140,82 120,70 Q110,63 100,65 Q90,63 80,70 Q60,82 40,78 Q25,75 20,65 Z"
      fill="url(#maskGrad)" stroke="#FF0000" strokeWidth="1.5" strokeOpacity="0.3" />
    <path d="M55,52 Q70,40 85,52 Q70,58 55,52 Z" fill="none" stroke="#FF0000" strokeWidth="1.5" strokeOpacity="0.4" />
    <path d="M115,52 Q130,40 145,52 Q130,58 115,52 Z" fill="none" stroke="#FF0000" strokeWidth="1.5" strokeOpacity="0.4" />
  </svg>
);