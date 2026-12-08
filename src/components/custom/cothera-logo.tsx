// @polsia:user-owned — Temporary replaceable Cothéra ring mark + wordmark SVG component.
import { cn } from '@/lib/utils';

interface CotheraLogoProps {
  className?: string;
  markSize?: number;
  showWordmark?: boolean;
}

export function CotheraLogo({ className, markSize = 32, showWordmark = true }: CotheraLogoProps) {
  return (
    <span className={cn('ct-brand', className)} dir="ltr">
      <svg
        width={markSize}
        height={markSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="ct-brand-mark"
        aria-hidden="true"
      >
        <path
          d="M 28.4 9.8 A 13 13 0 1 0 32.7 18.2"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="20" cy="20" r="3.4" fill="var(--ct-limestone)" />
        <circle cx="20" cy="20" r="1.5" fill="var(--ct-purple)" />
      </svg>
      {showWordmark ? <span className="ct-wordmark">Cothéra</span> : null}
    </span>
  );
}
