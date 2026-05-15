export const RedSlash = ({ className = "" }: { className?: string }) => (
  <div className={`absolute pointer-events-none ${className}`}>
    <svg viewBox="0 0 200 60" className="w-full h-full" preserveAspectRatio="none">
      <polygon points="0,60 30,0 200,0 170,60" fill="#FF0000" />
    </svg>
  </div>
);