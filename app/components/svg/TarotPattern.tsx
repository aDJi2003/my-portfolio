export const TarotPattern = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 120 180" className={className} xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="2" width="116" height="176" rx="8" fill="none" stroke="#FF0000" strokeWidth="1" strokeOpacity="0.15" />
    <rect x="10" y="10" width="100" height="160" rx="4" fill="none" stroke="#FF0000" strokeWidth="0.5" strokeOpacity="0.1" />
    {[0, 45, 90, 135].map((r) => (
      <line key={r} x1="60" y1="60" x2="60" y2="30" stroke="#FF0000" strokeWidth="1" strokeOpacity="0.12"
        transform={`rotate(${r} 60 90)`} />
    ))}
    <circle cx="60" cy="90" r="15" fill="none" stroke="#FF0000" strokeWidth="0.8" strokeOpacity="0.12" />
    <circle cx="60" cy="90" r="5" fill="#FF0000" fillOpacity="0.08" />
    {[[20, 25], [100, 25], [20, 155], [100, 155]].map(([cx, cy], i) => (
      <polygon key={i} points={`${cx},${cy-6} ${cx+5},${cy} ${cx},${cy+6} ${cx-5},${cy}`}
        fill="#FF0000" fillOpacity="0.08" />
    ))}
  </svg>
);