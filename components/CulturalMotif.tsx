export function CulturalDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`section-ornament py-2 ${className}`} aria-hidden>
      <span className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-accent-gold/70" />
      <span className="relative flex items-center justify-center">
        {/* Small diya / flame motif */}
        <svg
          width="28"
          height="28"
          viewBox="0 0 40 40"
          fill="none"
          className="animate-diya-glow text-accent-gold"
        >
          <ellipse cx="20" cy="30" rx="12" ry="5" fill="currentColor" opacity="0.25" />
          <path
            d="M8 28c0-2 4-4 12-4s12 2 12 4c0 3-4.5 5-12 5S8 31 8 28z"
            fill="currentColor"
            opacity="0.9"
          />
          <path
            d="M20 10c2.5 3.5 5 6.5 5 10a5 5 0 11-10 0c0-3.5 2.5-6.5 5-10z"
            fill="#E91E63"
            opacity="0.85"
          />
          <path
            d="M20 14c1.2 1.8 2.4 3.5 2.4 5.2a2.4 2.4 0 11-4.8 0c0-1.7 1.2-3.4 2.4-5.2z"
            fill="#D4AF37"
          />
        </svg>
      </span>
      <span className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-accent-gold/70" />
    </div>
  );
}

export function MithilaBand({ className = '' }: { className?: string }) {
  return (
    <div
      className={`h-[3px] w-full mithila-band opacity-80 ${className}`}
      aria-hidden
    />
  );
}
