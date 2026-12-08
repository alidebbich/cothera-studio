// @polsia:user-owned — Cothéra architectural wordmark + Cothon harbour ring symbol.
'use client';

export function CotheraLogo({
  markSize = 26,
  showWordmark = true,
  inverted = false,
}: {
  markSize?: number;
  showWordmark?: boolean;
  inverted?: boolean;
}) {
  const ringStroke = inverted ? '#EDE6D8' : '#C8985E';
  const islandFill = '#E2B46D';

  return (
    <span className="ct-brand">
      <svg
        width={markSize}
        height={markSize}
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="ct-brand-mark"
      >
        <path
          d="M20.2 31.5A13.5 13.5 0 1 0 15.8 31.5"
          stroke={ringStroke}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <circle cx="18" cy="18" r="3.4" fill={islandFill} />
        <path
          d="M18 32.5V24.5"
          stroke={ringStroke}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />
      </svg>
      {showWordmark ? (
        <span className="ct-wordmark" dir="ltr">
          Cothéra
        </span>
      ) : null}
    </span>
  );
}
