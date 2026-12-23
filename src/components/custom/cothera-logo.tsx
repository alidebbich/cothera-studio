// @polsia:user-owned — Cothéra Studio official 5-crate Cothon harbour emblem + wordmark.
'use client';

interface CotheraEmblemProps {
  size?: number;
  inverted?: boolean;
  className?: string;
}

/** Five harbour crates orbiting the central golden island in a C-arc opening east. */
export function CotheraEmblem({
  size = 28,
  inverted = false,
  className = 'ct-brand-mark',
}: CotheraEmblemProps) {
  const crateFill = inverted ? '#061127' : '#EDE6D8';
  const islandFill = inverted ? '#C29235' : '#C8985E';

  return (
    <svg
      width={size}
      height={size}
      viewBox="8 8 84 84"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="52.35"
        y="12.75"
        width="20.5"
        height="20.5"
        rx="3"
        transform="rotate(25 62.6 23)"
        fill={crateFill}
        className="ct-crate-mark ct-crate-mark-1"
      />
      <rect
        x="23.95"
        y="14.45"
        width="20.5"
        height="20.5"
        rx="3"
        transform="rotate(-32 34.2 24.7)"
        fill={crateFill}
        className="ct-crate-mark ct-crate-mark-2"
      />
      <rect
        x="9.95"
        y="39.75"
        width="20.5"
        height="20.5"
        rx="3"
        fill={crateFill}
        className="ct-crate-mark ct-crate-mark-3"
      />
      <rect
        x="23.95"
        y="65.05"
        width="20.5"
        height="20.5"
        rx="3"
        transform="rotate(32 34.2 75.3)"
        fill={crateFill}
        className="ct-crate-mark ct-crate-mark-4"
      />
      <rect
        x="52.35"
        y="66.75"
        width="20.5"
        height="20.5"
        rx="3"
        transform="rotate(-25 62.6 77)"
        fill={crateFill}
        className="ct-crate-mark ct-crate-mark-5"
      />
      <circle cx="50" cy="50" r="12.2" fill={islandFill} className="ct-crate-mark-island" />
    </svg>
  );
}

export function CotheraLogo({
  markSize = 28,
  showWordmark = true,
  showStudio = false,
  inverted = false,
}: {
  markSize?: number;
  showWordmark?: boolean;
  showStudio?: boolean;
  inverted?: boolean;
}) {
  return (
    <span className="ct-brand">
      <CotheraEmblem size={markSize} inverted={inverted} />
      {showWordmark ? (
        <span className="ct-brand-text" dir="ltr">
          <span className="ct-wordmark">Cothéra</span>
          {showStudio ? <span className="ct-wordmark-studio">STUDIO</span> : null}
        </span>
      ) : null}
    </span>
  );
}
