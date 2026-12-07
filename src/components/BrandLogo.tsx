import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 'md',
}) => {
  const dimensions =
    size === 'sm'
      ? 'w-11 h-11'
      : size === 'lg'
        ? 'w-16 h-16'
        : 'w-14 h-14';

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full shrink-0 ${dimensions} ${className}`}
      aria-label="Anayaa Homes Pvt Ltd"
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full drop-shadow-sm"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="50"
          cy="50"
          r="47"
          fill="rgba(11, 27, 53, 0.55)"
          stroke="#D49E2A"
          strokeWidth="2.2"
        />
        <circle
          cx="50"
          cy="50"
          r="42"
          stroke="#E5B94C"
          strokeWidth="0.9"
          strokeOpacity="0.7"
        />
        {/* Architectural Roofline */}
        <path
          d="M28 43L50 25L72 43"
          stroke="#E5B94C"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M39 34V27H44V30"
          stroke="#E5B94C"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Brand Script / Serif Centerpiece */}
        <text
          x="50"
          y="58"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="16"
          fontWeight="600"
          fontStyle="italic"
          fontFamily="Cormorant Garamond, Georgia, serif"
          letterSpacing="0.5"
        >
          Anayaa
        </text>
        <text
          x="50"
          y="71"
          textAnchor="middle"
          fill="#E5B94C"
          fontSize="6.8"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
          letterSpacing="1.8"
        >
          HOMES
        </text>
      </svg>
    </div>
  );
};
