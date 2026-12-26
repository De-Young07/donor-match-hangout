import React from 'react';

interface EmblemProps {
  className?: string;
  size?: number;
}

/**
 * Vectorized DonorMatch Two-Person Heart + ECG Pulse inside Blood Drop
 * Matches flier.jpeg and high-res official DonorMatch brand mark cleanly on any background.
 */
export const DonorMatchDropIcon: React.FC<EmblemProps> = ({ className = '', size = 40 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 136"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="dmCrimsonDrop" x1="20" y1="8" x2="100" y2="128" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#EF233C" />
        <stop offset="55%" stopColor="#B80C22" />
        <stop offset="100%" stopColor="#6A0410" />
      </linearGradient>
      <linearGradient id="dmGoldRim" x1="12" y1="4" x2="108" y2="132" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FDE68A" />
        <stop offset="50%" stopColor="#F6D365" />
        <stop offset="100%" stopColor="#C59B27" />
      </linearGradient>
    </defs>
    {/* Outer teardrop */}
    <path
      d="M60 6C60 6 14 57 14 88C14 113.4 34.6 130 60 130C85.4 130 106 113.4 106 88C106 57 60 6 60 6Z"
      fill="url(#dmCrimsonDrop)"
      stroke="url(#dmGoldRim)"
      strokeWidth="4.5"
    />
    {/* Two figures forming inner heart */}
    <circle cx="43" cy="58" r="7.5" fill="#FFFDF9" />
    <circle cx="77" cy="58" r="7.5" fill="#FDE68A" />
    <path
      d="M29 82C29 70.5 39.5 66 51 72.5L60 79L69 72.5C80.5 66 91 70.5 91 82C91 96.5 75.5 108 60 117C44.5 108 29 96.5 29 82Z"
      fill="#FFFDF9"
    />
    {/* Inner ECG lifeline pulse */}
    <path
      d="M39 89H49L53.5 80L59.5 99L65.5 76L70 89H81"
      stroke="#B80C22"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Full DonorMatch.ng Lockup for dark gala surfaces
 */
export const DonorMatchWordmark: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <div className="inline-flex items-center gap-2.5 select-none">
    <DonorMatchDropIcon size={compact ? 34 : 42} />
    <div className="flex flex-col leading-none">
      <span className={`${compact ? 'text-lg' : 'text-xl sm:text-2xl'} font-bold tracking-tight text-ivory`}>
        DonorMatch<span className="text-gold-300">.ng</span>
      </span>
      {!compact && (
        <span className="text-[10px] sm:text-[11px] font-medium tracking-wider uppercase text-gold-200 opacity-90 mt-0.5">
          Right Donor. Right Place. Right Time.
        </span>
      )}
    </div>
  </div>
);

/**
 * Brush-script "Ceremony" + underline swash SVG inspired directly by flier.jpeg
 */
export const CeremonyScriptSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 380 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Ceremony"
  >
    <text
      x="190"
      y="60"
      textAnchor="middle"
      fill="#FFFDF9"
      fontFamily="Georgia, 'Playfair Display', 'Times New Roman', serif"
      fontStyle="italic"
      fontWeight="600"
      fontSize="54"
      letterSpacing="1"
    >
      Ceremony
    </text>
    <path
      d="M72 78C138 67 245 64 316 74"
      stroke="#F6D365"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M118 85C172 79 228 78 274 83"
      stroke="#FFFDF9"
      strokeOpacity="0.65"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * 3D-Lit Faceted Gold Star Trophy SVG embossed with DonorMatch heart-drop emblem (matching flier.jpeg)
 */
export const GoldStarTrophySvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 280 320"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="trophyGlow" cx="50%" cy="42%" r="52%">
        <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.46" />
        <stop offset="55%" stopColor="#E5B842" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#2B0307" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="goldBright" x1="40" y1="20" x2="220" y2="230" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF6CC" />
        <stop offset="35%" stopColor="#F6D365" />
        <stop offset="75%" stopColor="#D4A12A" />
        <stop offset="100%" stopColor="#8F650D" />
      </linearGradient>
      <linearGradient id="goldShadow" x1="140" y1="30" x2="230" y2="210" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#E5B842" />
        <stop offset="60%" stopColor="#B38318" />
        <stop offset="100%" stopColor="#6E4B07" />
      </linearGradient>
      <linearGradient id="pedestalCrimson" x1="75" y1="265" x2="205" y2="305" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#8E0B1B" />
        <stop offset="50%" stopColor="#5C0610" />
        <stop offset="100%" stopColor="#2B0307" />
      </linearGradient>
    </defs>

    {/* Ambient halo */}
    <circle cx="140" cy="132" r="130" fill="url(#trophyGlow)" />

    {/* Trophy stem */}
    <path d="M116 184L100 250H180L164 184H116Z" fill="url(#goldShadow)" />
    <path d="M126 184L115 250H142L140 184H126Z" fill="url(#goldBright)" />

    {/* Gold tiered base */}
    <rect x="84" y="246" width="112" height="12" rx="6" fill="url(#goldBright)" />
    <rect x="74" y="257" width="132" height="13" rx="6" fill="url(#goldShadow)" />
    {/* Ruby pedestal */}
    <rect x="66" y="269" width="148" height="28" rx="8" fill="url(#pedestalCrimson)" stroke="#F6D365" strokeOpacity="0.55" strokeWidth="1.5" />
    <rect x="92" y="278" width="96" height="10" rx="3" fill="url(#goldBright)" opacity="0.9" />

    {/* Outer 5-point faceted gold star */}
    <polygon
      points="140,18 169,86 243,92 186,140 204,212 140,173 76,212 94,140 37,92 111,86"
      fill="url(#goldBright)"
      stroke="#FFF6CC"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Inner facet lines for 3D depth */}
    <polygon
      points="140,34 163,90 224,95 177,135 192,195 140,162 88,195 103,135 56,95 117,90"
      fill="url(#goldShadow)"
      opacity="0.42"
    />

    {/* Embossed DonorMatch crimson heart-in-drop center medallion */}
    <path
      d="M140 76C140 76 111 108 111 128C111 144 124 155 140 155C156 155 169 144 169 128C169 108 140 76 140 76Z"
      fill="#8E0B1B"
      stroke="#FFF6CC"
      strokeWidth="2.5"
    />
    <circle cx="130" cy="111" r="4.5" fill="#FFFDF9" />
    <circle cx="150" cy="111" r="4.5" fill="#FDE68A" />
    <path
      d="M121 126C121 119 127 116 134 120L140 124L146 120C153 116 159 119 159 126C159 135 149 142 140 148C131 142 121 135 121 126Z"
      fill="#FFFDF9"
    />

    {/* Sparkle rays */}
    <g stroke="#FFF6CC" strokeWidth="2.5" strokeLinecap="round">
      <line x1="226" y1="38" x2="236" y2="28" />
      <line x1="242" y1="52" x2="255" y2="49" />
      <line x1="215" y1="25" x2="218" y2="12" />
    </g>
  </svg>
);
