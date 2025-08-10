export default function MiniIcon({ name, className = "h-4 w-4" }: { name: string; className?: string }) {
  const stroke = "currentColor";
  switch (name) {
    case "clipboard":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
          <path d="M9 4h6M9 4a2 2 0 0 0-2 2v0M15 4a2 2 0 0 1 2 2v0" stroke={stroke} strokeWidth="1.5"/>
          <rect x="5" y="6" width="14" height="14" rx="2" stroke={stroke} strokeWidth="1.5"/>
          <path d="M8 11h8M8 15h5" stroke={stroke} strokeWidth="1.5"/>
        </svg>
      );
    case "stethoscope":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
          <path d="M6 3v4a4 4 0 1 0 8 0V3" stroke={stroke} strokeWidth="1.5"/>
          <path d="M14 13a5 5 0 0 0 5 5h1a2 2 0 1 0 0-4h-1" stroke={stroke} strokeWidth="1.5"/>
          <circle cx="19" cy="14" r="1.5" stroke={stroke} strokeWidth="1.5"/>
        </svg>
      );
    case "calendar":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
          <rect x="3" y="5" width="18" height="16" rx="2" stroke={stroke} strokeWidth="1.5"/>
          <path d="M7 3v4M17 3v4M3 10h18" stroke={stroke} strokeWidth="1.5"/>
        </svg>
      );
    case "sparkle":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
          <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z" stroke={stroke} strokeWidth="1.5"/>
        </svg>
      );
    default:
      return null;
  }
}


