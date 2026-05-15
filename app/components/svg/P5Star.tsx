export const P5Star = ({ className = "", size = 40 }: { className?: string; size?: number }) => (
  <svg viewBox="0 0 40 40" width={size} height={size} className={className} xmlns="http://www.w3.org/2000/svg">
    <polygon points="20,2 24,15 38,15 27,23 31,38 20,29 9,38 13,23 2,15 16,15" fill="currentColor" />
  </svg>
);