interface LotusMarkProps {
  className?: string;
  color?: string;
  accent?: string;
}

export function LotusMark({
  className = "w-7 h-7",
  color = "#C6A15B",
  accent = "#E1C68D",
}: LotusMarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        d="M24 8C19.6 15.8 19.6 24.4 24 32.5C28.4 24.4 28.4 15.8 24 8Z"
        stroke={accent}
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M24 32.5C16.2 29.8 10.6 23.6 8.5 16.2C15.4 17.2 20.8 22.8 24 32.5Z"
        stroke={color}
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M24 32.5C31.8 29.8 37.4 23.6 39.5 16.2C32.6 17.2 27.2 22.8 24 32.5Z"
        stroke={color}
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 36.5H35.5"
        stroke={accent}
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <rect
        x="22.1"
        y="39.1"
        width="3.8"
        height="3.8"
        transform="rotate(45 24 41)"
        fill={color}
      />
    </svg>
  );
}
