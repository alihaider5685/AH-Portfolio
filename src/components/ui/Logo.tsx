export default function Logo({
  size = 40,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id="ah-logo-grad"
          x1="6"
          y1="6"
          x2="42"
          y2="42"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#2DD4BF" />
          <stop offset="1" stopColor="#22D3EE" />
        </linearGradient>
      </defs>

      {/* Dark rounded frame */}
      <rect
        x="1"
        y="1"
        width="46"
        height="46"
        rx="14"
        fill="#0B1020"
        stroke="url(#ah-logo-grad)"
        strokeOpacity="0.6"
        strokeWidth="1.5"
      />

      {/* A */}
      <path
        d="M9 35 L18 12 L27 35 M12.5 27 H23.5"
        stroke="url(#ah-logo-grad)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* H */}
      <path
        d="M31 12 V35 M40 12 V35 M31 23.5 H40"
        stroke="url(#ah-logo-grad)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}