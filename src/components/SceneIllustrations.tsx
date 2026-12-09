import React from 'react';
import type { ScenarioThemeId } from '../types/simulator';

interface SceneIllustrationProps {
  themeId: ScenarioThemeId;
  variant?: 'card' | 'ambient';
  className?: string;
}

/**
 * 1. 1637 Amsterdam Merchant — Dutch stepped-gable canal houses, a three-masted
 * VOC merchant galleon with billowed sails, and blooming Semper Augustus tulips.
 */
const DutchGoldenAgeSvg: React.FC<{ compact?: boolean }> = ({ compact }) => (
  <svg
    viewBox={compact ? '0 0 800 84' : '0 0 800 132'}
    preserveAspectRatio="xMidYMid slice"
    className="h-full w-full block"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="dutchBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#091326" />
        <stop offset="52%" stopColor="#0E1D38" />
        <stop offset="100%" stopColor="#0A1222" />
      </linearGradient>
      <radialGradient id="dutchGlow" cx="50%" cy="35%" r="55%">
        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.22" />
        <stop offset="60%" stopColor="#F59E0B" stopOpacity="0.08" />
        <stop offset="100%" stopColor="#091326" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="dutchRule" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.7" />
        <stop offset="50%" stopColor="#F59E0B" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#E11D48" stopOpacity="0.75" />
      </linearGradient>
    </defs>

    <rect width="800" height={compact ? 84 : 132} fill="url(#dutchBg)" />
    <rect width="800" height={compact ? 84 : 132} fill="url(#dutchGlow)" />
    <line x1="18" y1="9" x2="782" y2="9" stroke="url(#dutchRule)" strokeWidth="1" />

    {/* Shimmering Amsterdam canal water horizon */}
    <g stroke="#38BDF8" strokeOpacity="0.24" strokeWidth="1">
      <line x1="0" y1={compact ? 72 : 114} x2="800" y2={compact ? 72 : 114} />
      <line x1="80" y1={compact ? 77 : 122} x2="220" y2={compact ? 77 : 122} strokeOpacity="0.18" />
      <line x1="330" y1={compact ? 78 : 123} x2="510" y2={compact ? 78 : 123} strokeOpacity="0.2" />
      <line x1="590" y1={compact ? 77 : 122} x2="740" y2={compact ? 77 : 122} strokeOpacity="0.18" />
    </g>

    {/* Left: Dutch Stepped-Gable Canal Houses */}
    <g
      transform={compact ? 'translate(0, -38)' : 'translate(0, 0)'}
      fill="#11213B"
      stroke="#38BDF8"
      strokeOpacity="0.45"
      strokeWidth="1.15"
    >
      {/* House 1 (Stepped gable) */}
      <path d="M36 114 V58 H44 V48 H52 V38 H66 V48 H74 V58 H82 V114 Z" />
      {/* House 2 (Bell gable) */}
      <path d="M84 114 V52 Q105 32 126 52 V114 Z" />
      {/* House 3 (Tall stepped merchant house) */}
      <path d="M128 114 V44 H138 V34 H148 V24 H164 V34 H174 V44 H184 V114 Z" />
      {/* House 4 (Neck gable) */}
      <path d="M186 114 V56 H196 V42 H218 V56 H228 V114 Z" />

      {/* Glowing Amber Canal-House Windows */}
      <g fill="#FBBF24" fillOpacity="0.65" stroke="none">
        <rect x="46" y="66" width="7" height="10" rx="1" />
        <rect x="64" y="66" width="7" height="10" rx="1" />
        <rect x="96" y="60" width="8" height="11" rx="1" />
        <rect x="110" y="60" width="8" height="11" rx="1" />
        <rect x="142" y="52" width="8" height="11" rx="1" />
        <rect x="160" y="52" width="8" height="11" rx="1" />
        <rect x="142" y="72" width="8" height="11" rx="1" />
        <rect x="160" y="72" width="8" height="11" rx="1" />
        <rect x="198" y="66" width="7" height="10" rx="1" />
        <rect x="210" y="66" width="7" height="10" rx="1" />
      </g>
    </g>

    {/* Center: Three-Masted VOC Merchant Galleon */}
    <g transform={compact ? 'translate(410, 48) scale(0.72)' : 'translate(415, 72)'}>
      {/* Hull */}
      <path
        d="M-66 18 L-52 38 H56 L72 14 L52 10 H-50 Z"
        fill="#1E293B"
        stroke="#F59E0B"
        strokeOpacity="0.7"
        strokeWidth="1.3"
      />
      <line x1="-54" y1="26" x2="58" y2="26" stroke="#F59E0B" strokeOpacity="0.45" strokeWidth="1" />
      {/* Three Masts */}
      <line x1="-34" y1="14" x2="-34" y2="-34" stroke="#CBD5E1" strokeWidth="1.5" />
      <line x1="4" y1="14" x2="4" y2="-46" stroke="#E2E8F0" strokeWidth="1.8" />
      <line x1="40" y1="14" x2="40" y2="-30" stroke="#CBD5E1" strokeWidth="1.4" />
      {/* Billowing Sails */}
      <path d="M-48 -24 Q-30 -18 -20 -24 Q-24 -6 -20 6 Q-34 2 -48 6 Q-42 -8 -48 -24 Z" fill="#38BDF8" fillOpacity="0.22" stroke="#7DD3FC" strokeWidth="1.1" />
      <path d="M-14 -36 Q8 -28 24 -36 Q18 -14 24 4 Q4 -2 -14 4 Q-6 -14 -14 -36 Z" fill="#E0F2FE" fillOpacity="0.28" stroke="#BAE6FD" strokeWidth="1.2" />
      <path d="M28 -22 Q44 -16 54 -22 Q50 -6 54 6 Q42 2 28 6 Q34 -8 28 -22 Z" fill="#38BDF8" fillOpacity="0.2" stroke="#7DD3FC" strokeWidth="1.1" />
      {/* Dutch Tricolor Mast Pennant */}
      <polygon points="4,-46 22,-42 4,-38" fill="#E11D48" stroke="#FBBF24" strokeOpacity="0.6" strokeWidth="0.7" />
    </g>

    {/* Right: Blooming Semper Augustus Tulip Silhouettes */}
    <g transform={compact ? 'translate(0, -24)' : 'translate(0, 0)'}>
      {/* Tulip 1 (Crimson & Gold Striped Hero) */}
      <g transform="translate(650, 72)">
        <path d="M0 44 Q-4 22 0 4" fill="none" stroke="#34D399" strokeOpacity="0.75" strokeWidth="2.2" />
        <path d="M0 34 Q-20 22 -24 6 Q-10 14 0 26 Z" fill="#10B981" fillOpacity="0.35" stroke="#34D399" strokeWidth="1" />
        <path d="M0 32 Q18 20 22 6 Q10 14 0 24 Z" fill="#10B981" fillOpacity="0.3" stroke="#34D399" strokeWidth="1" />
        {/* Tulip Blossom Petals */}
        <path
          d="M0 6 C-18 4 -22 -16 -12 -32 C-6 -22 -3 -20 0 -36 C3 -20 6 -22 12 -32 C22 -16 18 4 0 6 Z"
          fill="#E11D48"
          fillOpacity="0.78"
          stroke="#FDE68A"
          strokeWidth="1.3"
        />
        <path d="M-5 -24 Q0 -10 -2 4 M5 -24 Q0 -10 2 4" stroke="#FEF3C7" strokeOpacity="0.75" strokeWidth="1.1" fill="none" />
      </g>
      {/* Tulip 2 (Amber Gold) */}
      <g transform="translate(596, 84) scale(0.75)">
        <path d="M0 40 Q3 20 0 4" fill="none" stroke="#34D399" strokeOpacity="0.65" strokeWidth="2" />
        <path
          d="M0 6 C-16 4 -20 -14 -10 -28 C-5 -20 -2 -18 0 -32 C2 -18 5 -20 10 -28 C20 -14 16 4 0 6 Z"
          fill="#F59E0B"
          fillOpacity="0.72"
          stroke="#FEF3C7"
          strokeWidth="1.2"
        />
      </g>
      {/* Tulip 3 (Delft Sky Accent) */}
      <g transform="translate(712, 82) scale(0.8)">
        <path d="M0 40 Q-3 20 0 4" fill="none" stroke="#34D399" strokeOpacity="0.65" strokeWidth="2" />
        <path
          d="M0 6 C-16 4 -20 -14 -10 -28 C-5 -20 -2 -18 0 -32 C2 -18 5 -20 10 -28 C20 -14 16 4 0 6 Z"
          fill="#F43F5E"
          fillOpacity="0.6"
          stroke="#7DD3FC"
          strokeWidth="1.2"
        />
      </g>
    </g>
  </svg>
);

/**
 * 2. Corporate CFO — Modern glass skyscraper skyline, port shipping container
 * gantry crane, and emerald financial candlestick FX chart.
 */
const CorporateCfoSvg: React.FC<{ compact?: boolean }> = ({ compact }) => (
  <svg
    viewBox={compact ? '0 0 800 84' : '0 0 800 132'}
    preserveAspectRatio="xMidYMid slice"
    className="h-full w-full block"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="cfoBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#09131B" />
        <stop offset="55%" stopColor="#0D1824" />
        <stop offset="100%" stopColor="#0A0E17" />
      </linearGradient>
      <linearGradient id="cfoGlow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#10B981" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="cfoLine" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.25" />
        <stop offset="50%" stopColor="#10B981" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#34D399" stopOpacity="0.4" />
      </linearGradient>
    </defs>

    <rect width="800" height={compact ? 84 : 132} fill="url(#cfoBg)" />

    {/* Subtle architectural terminal grid */}
    <g stroke="#1E293B" strokeOpacity="0.45" strokeWidth="1">
      <line x1="0" y1="28" x2="800" y2="28" />
      <line x1="0" y1="56" x2="800" y2="56" />
      {!compact && <line x1="0" y1="84" x2="800" y2="84" />}
      {!compact && <line x1="0" y1="112" x2="800" y2="112" />}
      <line x1="160" y1="0" x2="160" y2="132" />
      <line x1="320" y1="0" x2="320" y2="132" />
      <line x1="480" y1="0" x2="480" y2="132" />
      <line x1="640" y1="0" x2="640" y2="132" />
    </g>

    {/* Left: Modern Glass Skyscraper Skyline & Shipping Container Port Crane */}
    <g transform={compact ? 'translate(0, -40)' : 'translate(0, 0)'}>
      {/* Glass Towers */}
      <g fill="#111C2C" stroke="#1F3247" strokeWidth="1.1">
        <rect x="26" y="42" width="32" height="90" rx="1" />
        <rect x="64" y="20" width="40" height="112" rx="1" />
        <rect x="110" y="50" width="30" height="82" rx="1" />
      </g>
      <g stroke="#10B981" strokeOpacity="0.32" strokeWidth="1.2">
        <line x1="72" y1="32" x2="96" y2="32" />
        <line x1="72" y1="42" x2="96" y2="42" />
        <line x1="72" y1="52" x2="96" y2="52" />
        <line x1="72" y1="62" x2="96" y2="62" />
        <line x1="34" y1="54" x2="50" y2="54" />
        <line x1="34" y1="64" x2="50" y2="64" />
      </g>

      {/* Shipping Port Container Gantry Crane */}
      <g stroke="#38BDF8" strokeOpacity="0.62" strokeWidth="1.5" fill="none">
        {/* Gantry Legs */}
        <path d="M188 132 L202 44 H222 L236 132" />
        <line x1="194" y1="90" x2="230" y2="90" strokeOpacity="0.45" />
        {/* Crane Boom Arm */}
        <line x1="168" y1="52" x2="314" y2="42" strokeWidth="2.1" />
        <line x1="212" y1="28" x2="314" y2="42" strokeOpacity="0.5" />
        <line x1="212" y1="28" x2="168" y2="52" strokeOpacity="0.5" />
        <line x1="212" y1="28" x2="212" y2="44" />
        {/* Hoist Cables & Suspended Export Container */}
        <line x1="274" y1="45" x2="274" y2="74" stroke="#10B981" strokeWidth="1.2" />
        <line x1="296" y1="44" x2="296" y2="74" stroke="#10B981" strokeWidth="1.2" />
        <rect
          x="266"
          y="74"
          width="38"
          height="18"
          rx="1.5"
          fill="#10B981"
          fillOpacity="0.32"
          stroke="#34D399"
          strokeWidth="1.2"
        />
        {/* Stacked Port Containers */}
        <rect x="172" y="114" width="32" height="16" rx="1" fill="#0F2937" stroke="#38BDF8" strokeOpacity="0.45" />
        <rect x="208" y="114" width="32" height="16" rx="1" fill="#0F292A" stroke="#10B981" strokeOpacity="0.45" />
        <rect x="190" y="96" width="32" height="16" rx="1" fill="#172536" stroke="#38BDF8" strokeOpacity="0.45" />
      </g>
    </g>

    {/* Right: Glowing Candlestick & FX Trend Chart */}
    <g transform={compact ? 'translate(0, -28)' : 'translate(0, 0)'}>
      <path
        d="M350 116 L415 96 L470 104 L535 72 L598 80 L662 44 L735 54 L785 26 L785 132 L350 132 Z"
        fill="url(#cfoGlow)"
      />
      <path
        d="M350 116 L415 96 L470 104 L535 72 L598 80 L662 44 L735 54 L785 26"
        fill="none"
        stroke="url(#cfoLine)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <g strokeWidth="1.5">
        <line x1="420" y1="74" x2="420" y2="112" stroke="#10B981" strokeOpacity="0.65" />
        <rect x="415" y="82" width="10" height="20" rx="1.5" fill="#10B981" fillOpacity="0.55" />
        <line x1="472" y1="82" x2="472" y2="116" stroke="#EF4444" strokeOpacity="0.6" />
        <rect x="467" y="90" width="10" height="16" rx="1.5" fill="#EF4444" fillOpacity="0.45" />
        <line x1="534" y1="54" x2="534" y2="96" stroke="#10B981" strokeOpacity="0.75" />
        <rect x="529" y="62" width="10" height="22" rx="1.5" fill="#10B981" fillOpacity="0.65" />
        <line x1="598" y1="62" x2="598" y2="100" stroke="#38BDF8" strokeOpacity="0.6" />
        <rect x="593" y="70" width="10" height="18" rx="1.5" fill="#38BDF8" fillOpacity="0.45" />
        <line x1="662" y1="28" x2="662" y2="74" stroke="#10B981" strokeOpacity="0.9" />
        <rect x="657" y="38" width="10" height="24" rx="1.5" fill="#10B981" fillOpacity="0.8" />
        <line x1="726" y1="36" x2="726" y2="78" stroke="#10B981" strokeOpacity="0.65" />
        <rect x="721" y="44" width="10" height="20" rx="1.5" fill="#10B981" fillOpacity="0.55" />
      </g>

      <circle cx="534" cy="72" r="3.2" fill="#34D399" />
      <circle cx="662" cy="44" r="3.8" fill="#10B981" />
      <circle cx="662" cy="44" r="8" fill="#10B981" fillOpacity="0.2" />
    </g>
  </svg>
);

/**
 * 3. Central Bank MPC — Neoclassical central bank marble columns, sovereign
 * dome pediment, and luminous gold interest-rate yield curve (zero scales).
 */
const CentralBankMpcSvg: React.FC<{ compact?: boolean }> = ({ compact }) => (
  <svg
    viewBox={compact ? '0 0 800 84' : '0 0 800 132'}
    preserveAspectRatio="xMidYMid slice"
    className="h-full w-full block"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="mpcBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#16111B" />
        <stop offset="50%" stopColor="#1E1724" />
        <stop offset="100%" stopColor="#121016" />
      </linearGradient>
      <radialGradient id="mpcGoldAura" cx="35%" cy="35%" r="55%">
        <stop offset="0%" stopColor="#C5A059" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#C5A059" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="mpcGoldStroke" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#C5A059" stopOpacity="0.18" />
        <stop offset="50%" stopColor="#E5C98B" stopOpacity="0.88" />
        <stop offset="100%" stopColor="#C5A059" stopOpacity="0.18" />
      </linearGradient>
      <linearGradient id="mpcYieldArea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#C5A059" stopOpacity="0.3" />
        <stop offset="100%" stopColor="#C5A059" stopOpacity="0" />
      </linearGradient>
    </defs>

    <rect width="800" height={compact ? 84 : 132} fill="url(#mpcBg)" />
    <rect width="800" height={compact ? 84 : 132} fill="url(#mpcGoldAura)" />

    {/* Formal Double Architectural Rules */}
    <line x1="20" y1="9" x2="780" y2="9" stroke="url(#mpcGoldStroke)" strokeWidth="1" />
    <line
      x1="20"
      y1={compact ? 75 : 123}
      x2="780"
      y2={compact ? 75 : 123}
      stroke="url(#mpcGoldStroke)"
      strokeWidth="1"
    />

    {/* Left & Center: Neoclassical Central Bank Sovereign Dome & Marble Colonnade */}
    <g
      transform={compact ? 'translate(0, -34)' : 'translate(0, 0)'}
      stroke="#C5A059"
      strokeOpacity="0.5"
      strokeWidth="1.2"
      fill="none"
    >
      {/* Ribbed Sovereign Dome */}
      <path d="M168 48 Q232 4 296 48 Z" fill="#231B2B" fillOpacity="0.85" />
      <path d="M210 48 Q232 16 254 48" strokeOpacity="0.35" />
      <line x1="232" y1="12" x2="232" y2="48" strokeOpacity="0.4" />
      <circle cx="232" cy="14" r="3" fill="#E5C98B" stroke="none" />

      {/* Classical Pediment & Cornice */}
      <polygon points="86,58 232,34 378,58" fill="#1C1523" />
      <rect x="82" y="58" width="300" height="6" fill="#C5A059" fillOpacity="0.22" />

      {/* Six Fluted Marble Columns */}
      {[106, 156, 206, 258, 308, 358].map((x) => (
        <g key={x}>
          <rect x={x - 10} y="64" width="20" height="54" fill="#1F1826" />
          <line x1={x - 4} y1="67" x2={x - 4} y2="115" strokeOpacity="0.28" />
          <line x1={x + 4} y1="67" x2={x + 4} y2="115" strokeOpacity="0.28" />
          <rect x={x - 13} y="62" width="26" height="3.5" fill="#C5A059" fillOpacity="0.35" />
          <rect x={x - 13} y="116" width="26" height="3.5" fill="#C5A059" fillOpacity="0.35" />
        </g>
      ))}
    </g>

    {/* Right: Sovereign Interest Rate Yield Curve */}
    <g transform={compact ? 'translate(0, -24)' : 'translate(0, 0)'}>
      {/* Yield Curve Grid */}
      <g stroke="#C5A059" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="3 3">
        <line x1="448" y1="36" x2="758" y2="36" />
        <line x1="448" y1="64" x2="758" y2="64" />
        <line x1="448" y1="92" x2="758" y2="92" />
      </g>
      {/* Target Anchor Reference Line */}
      <line x1="448" y1="78" x2="758" y2="78" stroke="#10B981" strokeOpacity="0.45" strokeWidth="1.1" strokeDasharray="4 4" />
      {/* Yield Area */}
      <path
        d="M456 96 C512 90 546 46 610 42 C666 38 708 58 752 52 L752 114 L456 114 Z"
        fill="url(#mpcYieldArea)"
      />
      {/* Yield Curve Path */}
      <path
        d="M456 96 C512 90 546 46 610 42 C666 38 708 58 752 52"
        fill="none"
        stroke="#E5C98B"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Policy Maturities Nodes (O/N, 2Y, 5Y, 10Y) */}
      {[
        { x: 456, y: 96 },
        { x: 536, y: 66 },
        { x: 610, y: 42 },
        { x: 682, y: 49 },
        { x: 752, y: 52 },
      ].map((pt, i) => (
        <g key={i}>
          <circle cx={pt.x} cy={pt.y} r="3.5" fill="#E5C98B" />
          {i === 2 && <circle cx={pt.x} cy={pt.y} r="8" fill="#C5A059" fillOpacity="0.25" />}
        </g>
      ))}
    </g>
  </svg>
);

/**
 * 4. Medieval Royal Treasury — Stone castle keep battlements, royal wax-sealed
 * parchment decree scroll, and embossed crown gold coins (zero scales).
 */
const MedievalTreasurySvg: React.FC<{ compact?: boolean }> = ({ compact }) => (
  <svg
    viewBox={compact ? '0 0 800 84' : '0 0 800 132'}
    preserveAspectRatio="xMidYMid slice"
    className="h-full w-full block"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="medBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#17110D" />
        <stop offset="50%" stopColor="#231A13" />
        <stop offset="100%" stopColor="#140F0C" />
      </linearGradient>
      <radialGradient id="medTorchGlow" cx="50%" cy="40%" r="55%">
        <stop offset="0%" stopColor="#D97706" stopOpacity="0.22" />
        <stop offset="60%" stopColor="#991B1B" stopOpacity="0.1" />
        <stop offset="100%" stopColor="#14100D" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="medGoldRule" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#991B1B" stopOpacity="0.45" />
        <stop offset="50%" stopColor="#F59E0B" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#991B1B" stopOpacity="0.45" />
      </linearGradient>
    </defs>

    <rect width="800" height={compact ? 84 : 132} fill="url(#medBg)" />
    <rect width="800" height={compact ? 84 : 132} fill="url(#medTorchGlow)" />

    <line x1="18" y1="9" x2="782" y2="9" stroke="url(#medGoldRule)" strokeWidth="1" />
    <line
      x1="18"
      y1={compact ? 75 : 123}
      x2="782"
      y2={compact ? 75 : 123}
      stroke="url(#medGoldRule)"
      strokeWidth="1"
    />

    {/* Left: Stone Castle Keep & Battlements */}
    <g
      transform={compact ? 'translate(0, -38)' : 'translate(0, 0)'}
      fill="#1A1410"
      stroke="#B45309"
      strokeOpacity="0.52"
      strokeWidth="1.2"
    >
      <path d="M44 132 V50 H54 V40 H64 V50 H74 V40 H84 V50 H94 V132 Z" />
      <path d="M94 132 V72 H106 V64 H118 V72 H130 V64 H142 V72 H154 V64 H166 V72 H178 V132 Z" />
      <path d="M178 132 V36 H190 V24 H202 V36 H214 V24 H226 V36 H238 V24 H250 V36 H262 V132 Z" />
      <path
        d="M204 132 V94 A16 16 0 0 1 236 94 V132 Z"
        fill="#120D0A"
        stroke="#D97706"
        strokeOpacity="0.65"
      />
      <g fill="#F59E0B" fillOpacity="0.65" stroke="none">
        <rect x="66" y="64" width="5" height="14" rx="2.5" />
        <rect x="196" y="54" width="5" height="14" rx="2.5" />
        <rect x="218" y="54" width="5" height="14" rx="2.5" />
        <rect x="240" y="54" width="5" height="14" rx="2.5" />
      </g>
      <line x1="220" y1="24" x2="220" y2="8" stroke="#D97706" strokeWidth="1.3" />
      <polygon points="220,9 246,14 220,19" fill="#991B1B" stroke="#F59E0B" strokeOpacity="0.5" />
    </g>

    {/* Center: Royal Wax-Sealed Parchment Scroll */}
    <g transform={compact ? 'translate(425, 42) scale(0.72)' : 'translate(428, 68)'}>
      {/* Unrolled Parchment Body */}
      <rect
        x="-56"
        y="-28"
        width="112"
        height="56"
        rx="4"
        fill="#2C2118"
        stroke="#D97706"
        strokeOpacity="0.72"
        strokeWidth="1.4"
      />
      {/* Rolled Scroll Spindles Top & Bottom */}
      <rect x="-64" y="-33" width="128" height="9" rx="4.5" fill="#3B2B1E" stroke="#F59E0B" strokeOpacity="0.75" strokeWidth="1.2" />
      <rect x="-64" y="24" width="128" height="9" rx="4.5" fill="#3B2B1E" stroke="#F59E0B" strokeOpacity="0.75" strokeWidth="1.2" />
      {/* Royal Ledger Calligraphy Lines */}
      <g stroke="#FBBF24" strokeOpacity="0.45" strokeWidth="1.3" strokeLinecap="round">
        <line x1="-42" y1="-13" x2="22" y2="-13" />
        <line x1="-42" y1="-4" x2="12" y2="-4" />
        <line x1="-42" y1="5" x2="4" y2="5" />
        <line x1="-42" y1="14" x2="-4" y2="14" />
      </g>
      {/* Crimson Wax Seal Stamp & Ribbons */}
      <polygon points="22,12 16,28 24,24 30,28 28,12" fill="#991B1B" />
      <circle cx="25" cy="4" r="14" fill="#991B1B" stroke="#F59E0B" strokeWidth="1.4" />
      <circle cx="25" cy="4" r="10" fill="none" stroke="#FDE68A" strokeOpacity="0.6" strokeWidth="0.9" strokeDasharray="2 2" />
      <polygon points="20,7 19,1 22.5,4 25,-2 27.5,4 31,1 30,7" fill="#FDE68A" />
    </g>

    {/* Right: Minted Gold & Silver Florins + Embossed Crown Medallion */}
    <g transform={compact ? 'translate(0, -24)' : 'translate(0, 0)'}>
      <g stroke="#F59E0B" strokeOpacity="0.65" strokeWidth="1.2">
        <ellipse cx="578" cy="100" rx="24" ry="7" fill="#475569" fillOpacity="0.45" stroke="#CBD5E1" strokeOpacity="0.55" />
        <ellipse cx="578" cy="92" rx="24" ry="7" fill="#64748B" fillOpacity="0.5" stroke="#E2E8F0" strokeOpacity="0.65" />
        <ellipse cx="578" cy="84" rx="24" ry="7" fill="#94A3B8" fillOpacity="0.55" stroke="#F8FAFC" strokeOpacity="0.7" />

        <ellipse cx="640" cy="102" rx="26" ry="7.5" fill="#78350F" fillOpacity="0.75" />
        <ellipse cx="640" cy="94" rx="26" ry="7.5" fill="#92400E" fillOpacity="0.8" />
        <ellipse cx="640" cy="86" rx="26" ry="7.5" fill="#B45309" fillOpacity="0.85" />
        <ellipse cx="640" cy="78" rx="26" ry="7.5" fill="#D97706" fillOpacity="0.9" />
      </g>

      <g transform="translate(716, 68)">
        <circle r="27" fill="#23170F" stroke="#F59E0B" strokeWidth="1.8" />
        <circle r="21" fill="none" stroke="#D97706" strokeOpacity="0.55" strokeDasharray="2.5 2.5" />
        <polygon points="-9,6 -11,-5 -4,0 0,-10 4,0 11,-5 9,6" fill="#FBBF24" fillOpacity="0.88" />
        <line x1="-9" y1="10" x2="9" y2="10" stroke="#FBBF24" strokeWidth="1.4" />
      </g>
    </g>
  </svg>
);

/**
 * 5. Anatolian SME & Merchant Owner — Traditional Turkish bazaar arched
 * storefront, steaming Turkish coffee/tea roastery emblem, and rising growth bars (zero scales).
 */
const TurkishSmeSvg: React.FC<{ compact?: boolean }> = ({ compact }) => (
  <svg
    viewBox={compact ? '0 0 800 84' : '0 0 800 132'}
    preserveAspectRatio="xMidYMid slice"
    className="h-full w-full block"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="smeBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#171412" />
        <stop offset="50%" stopColor="#211D19" />
        <stop offset="100%" stopColor="#121110" />
      </linearGradient>
      <radialGradient id="smeWarmGlow" cx="28%" cy="48%" r="48%">
        <stop offset="0%" stopColor="#EA580C" stopOpacity="0.24" />
        <stop offset="55%" stopColor="#D97706" stopOpacity="0.08" />
        <stop offset="100%" stopColor="#121110" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="smeTealGlow" cx="78%" cy="40%" r="42%">
        <stop offset="0%" stopColor="#0D9488" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#0D9488" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="smeLine" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#EA580C" stopOpacity="0.7" />
        <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0.95" />
      </linearGradient>
    </defs>

    <rect width="800" height={compact ? 84 : 132} fill="url(#smeBg)" />
    <rect width="800" height={compact ? 84 : 132} fill="url(#smeWarmGlow)" />
    <rect width="800" height={compact ? 84 : 132} fill="url(#smeTealGlow)" />

    <line x1="18" y1="9" x2="782" y2="9" stroke="url(#smeLine)" strokeWidth="1.1" />

    {/* Left: Traditional Turkish Bazaar Arched Storefront */}
    <g transform={compact ? 'translate(0, -34)' : 'translate(0, 0)'}>
      <rect
        x="36"
        y="34"
        width="252"
        height="98"
        rx="2"
        fill="#191613"
        stroke="#D97706"
        strokeOpacity="0.4"
        strokeWidth="1.2"
      />
      <rect
        x="48"
        y="40"
        width="228"
        height="14"
        rx="2"
        fill="#0D9488"
        fillOpacity="0.28"
        stroke="#2DD4BF"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      <g stroke="#EA580C" strokeOpacity="0.55" strokeWidth="1">
        <path d="M32 68 L44 54 H280 L292 68 Z" fill="#2A1D15" />
        {[58, 92, 126, 160, 194, 228, 262].map((x) => (
          <line key={x} x1={x} y1="54" x2={x - 3} y2="68" stroke="#EA580C" strokeOpacity="0.5" />
        ))}
        <path
          d="M32 68 Q45 75 58 68 Q71 75 84 68 Q97 75 110 68 Q123 75 136 68 Q149 75 162 68 Q175 75 188 68 Q201 75 214 68 Q227 75 240 68 Q253 75 266 68 Q279 75 292 68"
          fill="none"
          stroke="#F59E0B"
          strokeOpacity="0.7"
          strokeWidth="1.2"
        />
      </g>
      <path d="M56 132 V94 A22 22 0 0 1 100 94 V132 Z" fill="#261C14" stroke="#D97706" strokeOpacity="0.5" />
      <path d="M120 132 V86 A28 28 0 0 1 176 86 V132 Z" fill="#2A1F16" stroke="#2DD4BF" strokeOpacity="0.5" />
      <path d="M196 132 V94 A22 22 0 0 1 240 94 V132 Z" fill="#261C14" stroke="#D97706" strokeOpacity="0.5" />
      <g fill="#F59E0B">
        <circle cx="78" cy="88" r="3" fillOpacity="0.85" />
        <circle cx="148" cy="80" r="3.8" fillOpacity="0.9" />
        <circle cx="218" cy="88" r="3" fillOpacity="0.85" />
      </g>
    </g>

    {/* Center: Steaming Artisanal Coffee & Tea Roastery Medallion */}
    <g transform={compact ? 'translate(415, 42) scale(0.72)' : 'translate(418, 68)'}>
      <circle r="35" fill="#181512" stroke="#0D9488" strokeOpacity="0.65" strokeWidth="1.4" />
      <circle
        r="28"
        fill="none"
        stroke="#EA580C"
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      {/* Aromatic Rising Steam Waves */}
      <path d="M-8 -10 Q-12 -18 -6 -24" fill="none" stroke="#5EEAD4" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M0 -11 Q-4 -20 2 -27" fill="none" stroke="#FBBF24" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8 -10 Q4 -18 10 -24" fill="none" stroke="#5EEAD4" strokeWidth="1.6" strokeLinecap="round" />
      {/* Copper Roastery Cup & Saucer */}
      <path
        d="M-13 -4 H13 L10 12 Q0 16 -10 12 Z"
        fill="#EA580C"
        fillOpacity="0.55"
        stroke="#FB923C"
        strokeWidth="1.5"
      />
      {/* Cup Handle */}
      <path
        d="M12 -1 Q20 -1 19 5 Q18 10 11 9"
        fill="none"
        stroke="#FB923C"
        strokeWidth="1.6"
      />
      {/* Saucer Base */}
      <ellipse cx="0" cy="17" rx="17" ry="3.2" fill="#0D9488" fillOpacity="0.5" stroke="#5EEAD4" strokeWidth="1.1" />
    </g>

    {/* Right: Rising SME Growth Bars & Revenue Sparkline */}
    <g transform={compact ? 'translate(0, -26)' : 'translate(0, 0)'}>
      <g fillOpacity="0.55" strokeWidth="1">
        <rect x="520" y="92" width="22" height="40" rx="2" fill="#D97706" stroke="#F59E0B" />
        <rect x="556" y="78" width="22" height="54" rx="2" fill="#EA580C" stroke="#FB923C" />
        <rect x="592" y="84" width="22" height="48" rx="2" fill="#D97706" stroke="#F59E0B" />
        <rect x="628" y="60" width="22" height="72" rx="2" fill="#0D9488" stroke="#2DD4BF" />
        <rect x="664" y="48" width="22" height="84" rx="2" fill="#0D9488" stroke="#5EEAD4" />
        <rect x="700" y="34" width="22" height="98" rx="2" fill="#14B8A6" stroke="#99F6E4" />
      </g>
      <path
        d="M510 100 L567 74 L603 80 L639 54 L675 44 L711 26 L755 18"
        fill="none"
        stroke="url(#smeLine)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="639" cy="54" r="3.2" fill="#F59E0B" />
      <circle cx="711" cy="26" r="4" fill="#2DD4BF" />
      <circle cx="711" cy="26" r="8" fill="#0D9488" fillOpacity="0.28" />
    </g>
  </svg>
);

/**
 * 6. 1929 Great Depression — Art Deco 1929 newspaper front page ("CRASH"),
 * factory smokestacks, and plummeting stock ticker tape.
 */
const GreatDepressionSvg: React.FC<{ compact?: boolean }> = ({ compact }) => (
  <svg
    viewBox={compact ? '0 0 800 84' : '0 0 800 132'}
    preserveAspectRatio="xMidYMid slice"
    className="h-full w-full block"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="depBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#121213" />
        <stop offset="50%" stopColor="#1C1B1A" />
        <stop offset="100%" stopColor="#111111" />
      </linearGradient>
      <radialGradient id="depBrassGlow" cx="50%" cy="35%" r="55%">
        <stop offset="0%" stopColor="#B89758" stopOpacity="0.2" />
        <stop offset="60%" stopColor="#9E2A2B" stopOpacity="0.08" />
        <stop offset="100%" stopColor="#111111" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="depRule" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#9E2A2B" stopOpacity="0.55" />
        <stop offset="50%" stopColor="#D4B475" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#9E2A2B" stopOpacity="0.55" />
      </linearGradient>
    </defs>

    <rect width="800" height={compact ? 84 : 132} fill="url(#depBg)" />
    <rect width="800" height={compact ? 84 : 132} fill="url(#depBrassGlow)" />

    <line x1="16" y1="8" x2="784" y2="8" stroke="url(#depRule)" strokeWidth="1.2" />
    <line x1="16" y1="12" x2="784" y2="12" stroke="#B89758" strokeOpacity="0.3" strokeWidth="0.7" />
    <line
      x1="16"
      y1={compact ? 76 : 124}
      x2="784"
      y2={compact ? 76 : 124}
      stroke="url(#depRule)"
      strokeWidth="1.2"
    />

    {/* Left: 1929 Industrial Factory Smokestacks & Art Deco Tower */}
    <g
      transform={compact ? 'translate(0, -38)' : 'translate(0, 0)'}
      fill="#161618"
      stroke="#B89758"
      strokeOpacity="0.4"
      strokeWidth="1.1"
    >
      <rect x="44" y="34" width="12" height="98" />
      <rect x="72" y="46" width="12" height="86" />
      <rect x="100" y="58" width="10" height="74" />
      <path
        d="M50 32 Q62 20 82 22 Q98 24 114 16"
        fill="none"
        stroke="#B89758"
        strokeOpacity="0.28"
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <path d="M36 132 V86 H142 V132 Z" />
      <path d="M156 132 V62 H168 V44 H180 V30 H202 V44 H214 V62 H226 V132 Z" />
      <g stroke="#D4B475" strokeOpacity="0.32" strokeWidth="1">
        <line x1="184" y1="44" x2="184" y2="118" />
        <line x1="191" y1="36" x2="191" y2="118" />
        <line x1="198" y1="44" x2="198" y2="118" />
      </g>
    </g>

    {/* Center: 1929 Newspaper Front Page ("CRASH") */}
    <g transform={compact ? 'translate(405, 42) scale(0.74)' : 'translate(405, 68)'}>
      <rect
        x="-112"
        y="-36"
        width="224"
        height="72"
        rx="2"
        fill="#191817"
        stroke="#B89758"
        strokeOpacity="0.6"
        strokeWidth="1.3"
      />
      <rect
        x="-106"
        y="-30"
        width="212"
        height="60"
        fill="none"
        stroke="#B89758"
        strokeOpacity="0.25"
        strokeWidth="0.9"
      />
      <rect x="-98" y="-24" width="196" height="16" fill="#9E2A2B" fillOpacity="0.86" />
      <text
        x="0"
        y="-12.5"
        textAnchor="middle"
        fill="#F5E9D3"
        fontSize="9.5"
        fontWeight="700"
        letterSpacing="2.4"
      >
        EXTRA • OCT 29, 1929
      </text>
      <text
        x="0"
        y="7"
        textAnchor="middle"
        fill="#E7CFA0"
        fontSize="14"
        fontWeight="700"
        letterSpacing="3"
      >
        CRASH
      </text>
      <g stroke="#B89758" strokeOpacity="0.32" strokeWidth="1.2">
        <line x1="-90" y1="16" x2="-12" y2="16" />
        <line x1="-90" y1="22" x2="-24" y2="22" />
        <line x1="12" y1="16" x2="90" y2="16" />
        <line x1="12" y1="22" x2="76" y2="22" />
      </g>
    </g>

    {/* Right: Plummeting Stock Ticker Tape */}
    <g transform={compact ? 'translate(0, -24)' : 'translate(0, 0)'}>
      <path
        d="M542 46 Q620 34 690 56 T788 52 L788 74 Q700 80 626 58 T542 68 Z"
        fill="#221E1A"
        stroke="#B89758"
        strokeOpacity="0.55"
        strokeWidth="1.1"
      />
      <text
        x="558"
        y="60"
        fill="#D4B475"
        fontSize="9"
        fontWeight="700"
        letterSpacing="1.1"
      >
        DJIA -12.8% · GOLD
      </text>
      <path
        d="M548 34 L594 38 L628 32 L664 78 L704 68 L742 104 L778 96"
        fill="none"
        stroke="#9E2A2B"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="664" cy="78" r="3.4" fill="#DC2626" />
      <circle cx="742" cy="104" r="4" fill="#EF4444" />
      <circle cx="742" cy="104" r="8" fill="#9E2A2B" fillOpacity="0.3" />
    </g>

    <g stroke="#B89758" strokeOpacity="0.55" strokeWidth="1.1" fill="none">
      <path d="M24 20 H34 M24 20 V30" />
      <path d="M776 20 H766 M776 20 V30" />
      {!compact && <path d="M24 112 H34 M24 112 V102" />}
      {!compact && <path d="M776 112 H766 M776 112 V102" />}
    </g>
  </svg>
);

export const SceneIllustration: React.FC<SceneIllustrationProps> = ({
  themeId,
  variant = 'card',
  className = '',
}) => {
  const isCompact = variant === 'ambient';
  return (
    <div
      className={`relative w-full overflow-hidden select-none ${
        isCompact ? 'h-14 sm:h-16' : 'h-24 sm:h-28'
      } ${className}`}
    >
      {themeId === 'dutch-golden-age' ? (
        <DutchGoldenAgeSvg compact={isCompact} />
      ) : themeId === 'central-bank-mpc' ? (
        <CentralBankMpcSvg compact={isCompact} />
      ) : themeId === 'medieval-treasury' ? (
        <MedievalTreasurySvg compact={isCompact} />
      ) : themeId === 'turkish-sme' ? (
        <TurkishSmeSvg compact={isCompact} />
      ) : themeId === 'great-depression-1929' ? (
        <GreatDepressionSvg compact={isCompact} />
      ) : (
        <CorporateCfoSvg compact={isCompact} />
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-black/45 to-transparent" />
    </div>
  );
};
