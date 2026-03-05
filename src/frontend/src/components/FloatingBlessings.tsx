import { useCallback, useEffect, useRef, useState } from "react";

/* ──────────────────────────────────────────────────────────────
   Each chibi character is rendered as an inline SVG — no emojis.
   ────────────────────────────────────────────────────────────── */

interface CharacterDef {
  id: string;
  label: string;
  render: (uid: string) => React.ReactNode;
}

/* Shared SVG helpers */
const EYE_ID = (uid: string, side: "l" | "r") => `eye-${side}-${uid}`;

function BlinkingEyes({
  uid,
  cx,
  cy,
  r = 1.8,
  gap = 5,
}: {
  uid: string;
  cx: number;
  cy: number;
  r?: number;
  gap?: number;
}) {
  return (
    <>
      {/* left */}
      <ellipse
        id={EYE_ID(uid, "l")}
        cx={cx - gap / 2}
        cy={cy}
        rx={r}
        ry={r}
        fill="#1a0a00"
      >
        <animate
          attributeName="ry"
          values={`${r};${r};0;${r};${r}`}
          dur="3.5s"
          repeatCount="indefinite"
          begin="0.3s"
        />
      </ellipse>
      {/* right */}
      <ellipse
        id={EYE_ID(uid, "r")}
        cx={cx + gap / 2}
        cy={cy}
        rx={r}
        ry={r}
        fill="#1a0a00"
      >
        <animate
          attributeName="ry"
          values={`${r};${r};0;${r};${r}`}
          dur="3.5s"
          repeatCount="indefinite"
          begin="0.3s"
        />
      </ellipse>
    </>
  );
}

/* Wave arm uses an animateTransform on a group */
function WaveArm({
  children,
  pivotX,
  pivotY,
}: {
  children: React.ReactNode;
  pivotX: number;
  pivotY: number;
}) {
  return (
    <g>
      <animateTransform
        attributeName="transform"
        type="rotate"
        values={`0 ${pivotX} ${pivotY};-20 ${pivotX} ${pivotY};0 ${pivotX} ${pivotY};20 ${pivotX} ${pivotY};0 ${pivotX} ${pivotY}`}
        dur="1.8s"
        repeatCount="indefinite"
      />
      {children}
    </g>
  );
}

/* Wind sway — applied to the outermost <svg> container via CSS animation class */

/* ── Character definitions ── */

function JesusSVG({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Halo */}
      <circle
        cx="30"
        cy="12"
        r="11"
        fill="none"
        stroke="#FFD700"
        strokeWidth="2.5"
        opacity="0.9"
      >
        <animate
          attributeName="opacity"
          values="0.7;1;0.7"
          dur="2s"
          repeatCount="indefinite"
        />
      </circle>
      {/* Hair */}
      <ellipse cx="30" cy="18" rx="11" ry="12" fill="#8B4513" />
      {/* Face */}
      <ellipse cx="30" cy="22" rx="9" ry="10" fill="#FFDAB9" />
      {/* Eyes */}
      <BlinkingEyes uid={uid} cx={30} cy={21} gap={7} r={1.8} />
      {/* Smile */}
      <path
        d="M26 26 Q30 29 34 26"
        fill="none"
        stroke="#8B4513"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Beard */}
      <ellipse cx="30" cy="31" rx="6" ry="4" fill="#8B4513" />
      {/* Robe body */}
      <path
        d="M18 35 Q15 60 14 78 L46 78 Q45 60 42 35 Z"
        fill="#FFFFF0"
        stroke="#C8A96E"
        strokeWidth="1"
      />
      {/* Robe belt */}
      <rect x="20" y="47" width="20" height="3" rx="1" fill="#C8A96E" />
      {/* Left arm */}
      <line
        x1="18"
        y1="38"
        x2="10"
        y2="52"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Right arm — waving */}
      <WaveArm pivotX={42} pivotY={38}>
        <line
          x1="42"
          y1="38"
          x2="52"
          y2="48"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function CrossSVG({ uid: _uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Wooden cross */}
      <rect x="26" y="8" width="8" height="55" rx="2" fill="#8B5E3C" />
      <rect x="14" y="22" width="32" height="8" rx="2" fill="#8B5E3C" />
      {/* Wood grain */}
      <line
        x1="28"
        y1="10"
        x2="29"
        y2="60"
        stroke="#6B4020"
        strokeWidth="0.8"
        opacity="0.5"
      />
      <line
        x1="31"
        y1="10"
        x2="32"
        y2="60"
        stroke="#6B4020"
        strokeWidth="0.8"
        opacity="0.5"
      />
      {/* Gold glow ring */}
      <circle
        cx="30"
        cy="30"
        r="22"
        fill="none"
        stroke="#FFD700"
        strokeWidth="1"
        opacity="0.5"
      >
        <animate
          attributeName="opacity"
          values="0.3;0.7;0.3"
          dur="2.5s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="r"
          values="20;24;20"
          dur="2.5s"
          repeatCount="indefinite"
        />
      </circle>
    </svg>
  );
}

function BabyJesusSVG({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Manger base */}
      <path d="M8 60 L20 45 L40 45 L52 60 Z" fill="#8B6914" />
      <rect x="16" y="55" width="28" height="5" rx="1" fill="#A0810A" />
      {/* Hay */}
      <line
        x1="18"
        y1="46"
        x2="16"
        y2="53"
        stroke="#DAA520"
        strokeWidth="1.5"
      />
      <line
        x1="22"
        y1="45"
        x2="21"
        y2="53"
        stroke="#DAA520"
        strokeWidth="1.5"
      />
      <line
        x1="30"
        y1="44"
        x2="30"
        y2="53"
        stroke="#DAA520"
        strokeWidth="1.5"
      />
      <line
        x1="38"
        y1="45"
        x2="39"
        y2="53"
        stroke="#DAA520"
        strokeWidth="1.5"
      />
      <line
        x1="42"
        y1="46"
        x2="43"
        y2="53"
        stroke="#DAA520"
        strokeWidth="1.5"
      />
      {/* Swaddling cloth */}
      <ellipse
        cx="30"
        cy="50"
        rx="12"
        ry="6"
        fill="#FFFFF0"
        stroke="#C8A96E"
        strokeWidth="1"
      />
      {/* Baby head */}
      <circle cx="30" cy="40" r="9" fill="#FFDAB9" />
      {/* Halo */}
      <circle
        cx="30"
        cy="40"
        r="12"
        fill="none"
        stroke="#FFD700"
        strokeWidth="2"
      >
        <animate
          attributeName="opacity"
          values="0.5;1;0.5"
          dur="2s"
          repeatCount="indefinite"
        />
      </circle>
      {/* Eyes */}
      <BlinkingEyes uid={uid} cx={30} cy={39} gap={6} r={1.5} />
      {/* Smile */}
      <path
        d="M27 43 Q30 46 33 43"
        fill="none"
        stroke="#D2691E"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Baby hair wisps */}
      <path
        d="M24 32 Q30 28 36 32"
        fill="none"
        stroke="#8B4513"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MarySSVG({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Blue veil */}
      <ellipse cx="30" cy="20" rx="14" ry="16" fill="#1E3A6E" />
      {/* Face */}
      <ellipse cx="30" cy="24" rx="9" ry="10" fill="#FFDAB9" />
      {/* Eyes */}
      <BlinkingEyes uid={uid} cx={30} cy={23} gap={6} r={1.6} />
      {/* Gentle smile */}
      <path
        d="M27 28 Q30 30 33 28"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* White head covering */}
      <path
        d="M18 20 Q30 14 42 20 L40 30 Q30 26 20 30 Z"
        fill="#FAF0E6"
        opacity="0.9"
      />
      {/* Blue robe */}
      <path d="M16 34 Q12 58 10 78 L50 78 Q48 58 44 34 Z" fill="#1E3A6E" />
      {/* White inner robe */}
      <path d="M22 34 L24 78 L36 78 L38 34 Z" fill="#FAF0E6" opacity="0.8" />
      {/* Left arm */}
      <line
        x1="16"
        y1="38"
        x2="9"
        y2="52"
        stroke="#1E3A6E"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Right waving arm */}
      <WaveArm pivotX={44} pivotY={38}>
        <line
          x1="44"
          y1="38"
          x2="53"
          y2="50"
          stroke="#1E3A6E"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="53" cy="50" r="4" fill="#FFDAB9" />
      </WaveArm>
      {/* Star/halo above veil */}
      <circle
        cx="30"
        cy="10"
        r="5"
        fill="none"
        stroke="#FFD700"
        strokeWidth="1.5"
      >
        <animate
          attributeName="opacity"
          values="0.4;1;0.4"
          dur="2.2s"
          repeatCount="indefinite"
        />
      </circle>
    </svg>
  );
}

function LambSVG({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 70 60" width="60" height="55">
      {/* Fluffy body — overlapping circles */}
      <circle cx="30" cy="38" r="15" fill="white" />
      <circle cx="20" cy="34" r="9" fill="white" />
      <circle cx="40" cy="34" r="9" fill="white" />
      <circle cx="30" cy="28" r="9" fill="white" />
      <circle cx="14" cy="40" r="7" fill="white" />
      <circle cx="46" cy="40" r="7" fill="white" />
      {/* Legs */}
      <rect x="20" y="50" width="5" height="10" rx="2" fill="#F5F5F5" />
      <rect x="30" y="50" width="5" height="10" rx="2" fill="#F5F5F5" />
      <rect x="38" y="50" width="5" height="10" rx="2" fill="#F5F5F5" />
      {/* Hooves */}
      <ellipse cx="22" cy="60" rx="3" ry="2" fill="#888" />
      <ellipse cx="32" cy="60" rx="3" ry="2" fill="#888" />
      <ellipse cx="40" cy="60" rx="3" ry="2" fill="#888" />
      {/* Head */}
      <ellipse cx="55" cy="33" rx="10" ry="8" fill="#F8F8F8" />
      {/* Ear */}
      <ellipse cx="60" cy="27" rx="4" ry="5" fill="#F8F8F8" />
      <ellipse cx="60" cy="27" rx="2" ry="3" fill="#FFB6C1" />
      {/* Eyes */}
      <BlinkingEyes uid={uid} cx={55} cy={32} gap={5} r={1.5} />
      {/* Nose */}
      <circle cx="58" cy="36" r="1.5" fill="#FFB6C1" />
      {/* Tiny bow */}
      <path d="M46 35 L52 35" stroke="#FFD700" strokeWidth="1.5" />
      <circle cx="49" cy="35" r="2" fill="#FFD700" />
    </svg>
  );
}

function CandleSVG({ uid: _uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 80" width="36" height="72">
      {/* Candle body */}
      <rect
        x="14"
        y="35"
        width="12"
        height="38"
        rx="3"
        fill="#FFFFF0"
        stroke="#C8A96E"
        strokeWidth="1"
      />
      {/* Wax drip */}
      <path
        d="M14 45 Q12 50 13 55"
        fill="none"
        stroke="#FFFFF0"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Wick */}
      <line x1="20" y1="35" x2="20" y2="29" stroke="#333" strokeWidth="1.5" />
      {/* Flame outer */}
      <ellipse cx="20" cy="22" rx="5" ry="8" fill="#FF8C00" opacity="0.8">
        <animate
          attributeName="ry"
          values="8;9;7;8"
          dur="0.8s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="rx"
          values="5;4;5;6;5"
          dur="0.8s"
          repeatCount="indefinite"
        />
      </ellipse>
      {/* Flame inner */}
      <ellipse cx="20" cy="24" rx="3" ry="5" fill="#FFD700">
        <animate
          attributeName="ry"
          values="5;6;4;5"
          dur="0.7s"
          repeatCount="indefinite"
        />
      </ellipse>
      {/* Flame core */}
      <ellipse cx="20" cy="26" rx="1.5" ry="3" fill="white" opacity="0.9" />
      {/* Glow */}
      <circle
        cx="20"
        cy="22"
        r="10"
        fill="none"
        stroke="#FFD700"
        strokeWidth="1"
        opacity="0.4"
      >
        <animate
          attributeName="opacity"
          values="0.2;0.6;0.2"
          dur="1.5s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="r"
          values="9;13;9"
          dur="1.5s"
          repeatCount="indefinite"
        />
      </circle>
    </svg>
  );
}

function BreadSVG({ uid: _uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 70 60" width="62" height="54">
      {/* Loaf body */}
      <ellipse cx="35" cy="45" rx="28" ry="14" fill="#C8860A" />
      {/* Top rounded crust */}
      <ellipse cx="35" cy="38" rx="26" ry="16" fill="#D4941B" />
      {/* Scored lines */}
      <path
        d="M20 30 Q35 25 50 30"
        fill="none"
        stroke="#A06000"
        strokeWidth="1.5"
      />
      <path
        d="M25 35 Q35 30 45 35"
        fill="none"
        stroke="#A06000"
        strokeWidth="1"
      />
      {/* Highlight */}
      <ellipse cx="28" cy="32" rx="8" ry="5" fill="#F0C040" opacity="0.5" />
      {/* Steam wisps */}
      <path
        d="M25 22 Q23 16 25 10"
        fill="none"
        stroke="#DDD"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.6"
      >
        <animate
          attributeName="opacity"
          values="0;0.6;0"
          dur="1.8s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="d"
          values="M25 22 Q23 16 25 10;M25 22 Q27 16 25 10;M25 22 Q23 16 25 10"
          dur="1.8s"
          repeatCount="indefinite"
        />
      </path>
      <path
        d="M35 20 Q33 14 35 8"
        fill="none"
        stroke="#DDD"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.6"
      >
        <animate
          attributeName="opacity"
          values="0;0.6;0"
          dur="2s"
          repeatCount="indefinite"
          begin="0.5s"
        />
      </path>
    </svg>
  );
}

function BibleSVG({ uid: _uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 70" width="54" height="64">
      {/* Book cover — open */}
      <path
        d="M8 15 Q8 60 8 65 L30 62 L52 65 Q52 60 52 15 L30 18 Z"
        fill="#4A2C0A"
      />
      <path d="M8 15 Q8 60 8 65 L30 62 L30 18 Z" fill="#6B3D0E" />
      <path d="M30 18 L30 62 L52 65 Q52 60 52 15 Z" fill="#5A3210" />
      {/* Pages */}
      <path d="M10 18 L30 16 L30 60 L10 62 Z" fill="#FAF6EE" />
      <path d="M30 16 L50 18 L50 62 L30 60 Z" fill="#F5F0E8" />
      {/* Text lines on left page */}
      <line
        x1="13"
        y1="24"
        x2="27"
        y2="23"
        stroke="#C8A96E"
        strokeWidth="0.8"
      />
      <line
        x1="13"
        y1="28"
        x2="27"
        y2="27"
        stroke="#C8A96E"
        strokeWidth="0.8"
      />
      <line
        x1="13"
        y1="32"
        x2="27"
        y2="31"
        stroke="#C8A96E"
        strokeWidth="0.8"
      />
      <line
        x1="13"
        y1="36"
        x2="27"
        y2="35"
        stroke="#C8A96E"
        strokeWidth="0.8"
      />
      {/* Cross on right page */}
      <line x1="40" y1="22" x2="40" y2="50" stroke="#C8A96E" strokeWidth="2" />
      <line x1="33" y1="30" x2="47" y2="30" stroke="#C8A96E" strokeWidth="2" />
      {/* Gold clasp */}
      <circle
        cx="30"
        cy="40"
        r="3"
        fill="#FFD700"
        stroke="#C8A96E"
        strokeWidth="0.5"
      />
      {/* Spine */}
      <line
        x1="30"
        y1="16"
        x2="30"
        y2="62"
        stroke="#3A1C04"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function HeavenGatesSVG({ uid: _uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 80 80" width="72" height="72">
      {/* Clouds */}
      <ellipse cx="20" cy="25" rx="14" ry="8" fill="white" opacity="0.9" />
      <ellipse cx="30" cy="20" rx="14" ry="9" fill="white" />
      <ellipse cx="50" cy="20" rx="14" ry="9" fill="white" />
      <ellipse cx="62" cy="25" rx="14" ry="8" fill="white" opacity="0.9" />
      <ellipse cx="40" cy="15" rx="16" ry="10" fill="white" />
      {/* Gate pillars */}
      <rect
        x="22"
        y="30"
        width="7"
        height="45"
        rx="2"
        fill="#FFD700"
        stroke="#C8A96E"
        strokeWidth="1"
      />
      <rect
        x="51"
        y="30"
        width="7"
        height="45"
        rx="2"
        fill="#FFD700"
        stroke="#C8A96E"
        strokeWidth="1"
      />
      {/* Arch */}
      <path
        d="M22 32 Q40 14 58 32"
        fill="none"
        stroke="#FFD700"
        strokeWidth="3"
      />
      {/* Gate bars */}
      <line x1="29" y1="30" x2="29" y2="75" stroke="#FFD700" strokeWidth="2" />
      <line x1="35" y1="30" x2="35" y2="75" stroke="#FFD700" strokeWidth="2" />
      <line x1="40" y1="28" x2="40" y2="75" stroke="#FFD700" strokeWidth="2" />
      <line x1="45" y1="30" x2="45" y2="75" stroke="#FFD700" strokeWidth="2" />
      <line x1="51" y1="30" x2="51" y2="75" stroke="#FFD700" strokeWidth="2" />
      {/* Horizontal bars */}
      <line
        x1="22"
        y1="45"
        x2="58"
        y2="45"
        stroke="#FFD700"
        strokeWidth="1.5"
      />
      <line
        x1="22"
        y1="60"
        x2="58"
        y2="60"
        stroke="#FFD700"
        strokeWidth="1.5"
      />
      {/* Gold glow */}
      <circle
        cx="40"
        cy="30"
        r="25"
        fill="none"
        stroke="#FFD700"
        strokeWidth="1"
        opacity="0.4"
      >
        <animate
          attributeName="opacity"
          values="0.2;0.6;0.2"
          dur="2s"
          repeatCount="indefinite"
        />
      </circle>
    </svg>
  );
}

/* 12 Disciples — distinct but simple chibi figures */
function DiscipleSVG({
  uid,
  color,
  name,
}: { uid: string; color: string; name: string }) {
  const _ = name; // suppress unused warning
  return (
    <svg aria-hidden="true" viewBox="0 0 50 75" width="44" height="68">
      {/* Head */}
      <circle cx="25" cy="18" r="10" fill="#FFDAB9" />
      {/* Hair */}
      <ellipse cx="25" cy="12" rx="10" ry="8" fill="#6B3010" />
      {/* Eyes */}
      <BlinkingEyes uid={uid} cx={25} cy={17} gap={6} r={1.5} />
      {/* Smile */}
      <path
        d="M22 21 Q25 23 28 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      {/* Robe */}
      <path
        d="M14 28 Q11 52 10 74 L40 74 Q39 52 36 28 Z"
        fill={color}
        stroke="#00000020"
        strokeWidth="0.5"
      />
      {/* Belt */}
      <rect x="16" y="42" width="18" height="2.5" rx="1" fill="#8B6914" />
      {/* Left arm */}
      <line
        x1="14"
        y1="32"
        x2="6"
        y2="46"
        stroke="#FFDAB9"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Right waving arm */}
      <WaveArm pivotX={36} pivotY={32}>
        <line
          x1="36"
          y1="32"
          x2="45"
          y2="43"
          stroke="#FFDAB9"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

const DISCIPLE_DEFS: { name: string; color: string }[] = [
  { name: "Peter", color: "#4A7FA5" },
  { name: "Andrew", color: "#6A9E5A" },
  { name: "James", color: "#8B5E3C" },
  { name: "John", color: "#7B4F9E" },
  { name: "Philip", color: "#C8780A" },
  { name: "Bartholomew", color: "#2E6E5A" },
  { name: "Matthew", color: "#5A5A9E" },
  { name: "Thomas", color: "#9E5A2E" },
  { name: "James A", color: "#5A8E2E" },
  { name: "Thaddaeus", color: "#9E3A5A" },
  { name: "Simon", color: "#2E7A9E" },
  { name: "Judas", color: "#6E6E6E" },
];

const CHARACTERS: CharacterDef[] = [
  { id: "jesus", label: "Jesus", render: (uid) => <JesusSVG uid={uid} /> },
  { id: "cross", label: "Holy Cross", render: (uid) => <CrossSVG uid={uid} /> },
  {
    id: "baby_jesus",
    label: "Baby Jesus",
    render: (uid) => <BabyJesusSVG uid={uid} />,
  },
  { id: "mary", label: "Mother Mary", render: (uid) => <MarySSVG uid={uid} /> },
  { id: "lamb", label: "Holy Lamb", render: (uid) => <LambSVG uid={uid} /> },
  { id: "candle", label: "Candle", render: (uid) => <CandleSVG uid={uid} /> },
  {
    id: "bread",
    label: "Bread of Life",
    render: (uid) => <BreadSVG uid={uid} />,
  },
  {
    id: "bible_book",
    label: "Holy Bible",
    render: (uid) => <BibleSVG uid={uid} />,
  },
  {
    id: "heaven_gates",
    label: "Heaven's Gates",
    render: (uid) => <HeavenGatesSVG uid={uid} />,
  },
  ...DISCIPLE_DEFS.map((d) => ({
    id: `disciple_${d.name.toLowerCase().replace(/\s/g, "_")}`,
    label: d.name,
    render: (uid: string) => (
      <DiscipleSVG uid={uid} color={d.color} name={d.name} />
    ),
  })),
];

/* ──────────────────────────────────────────────────────────────
   Active popup state
   ────────────────────────────────────────────────────────────── */
interface ActivePopup {
  uid: string;
  character: CharacterDef;
  x: number;
  y: number;
  driftX: number; // -1 or +1
  driftAngle: number; // degrees for wind sway offset
  spawnedAt: number;
  removing: boolean;
  popped: boolean;
}

const MAX_VISIBLE = 3;
const POPUP_LIFETIME = 8000; // 8 seconds

function randomX() {
  return 8 + Math.random() * 82; // 8%–90%
}

function randomY() {
  return 15 + Math.random() * 65; // 15%–80%
}

function pickCharacter(): CharacterDef {
  return CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
}

/* ──────────────────────────────────────────────────────────────
   Main component
   ────────────────────────────────────────────────────────────── */
export default function FloatingBlessings() {
  const [popups, setPopups] = useState<ActivePopup[]>([]);
  const spawnTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const removalTimersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(
    new Map(),
  );

  const spawnPopup = useCallback(() => {
    setPopups((prev) => {
      if (prev.filter((p) => !p.removing && !p.popped).length >= MAX_VISIBLE)
        return prev;
      const newPopup: ActivePopup = {
        uid: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        character: pickCharacter(),
        x: randomX(),
        y: randomY(),
        driftX: Math.random() < 0.5 ? -1 : 1,
        driftAngle: (Math.random() - 0.5) * 30,
        spawnedAt: Date.now(),
        removing: false,
        popped: false,
      };
      return [...prev, newPopup];
    });
  }, []);

  const scheduleRemoval = useCallback((uid: string) => {
    if (removalTimersRef.current.has(uid)) return;
    const t = setTimeout(() => {
      setPopups((prev) =>
        prev.map((p) => (p.uid === uid ? { ...p, removing: true } : p)),
      );
      const cleanup = setTimeout(() => {
        setPopups((prev) => prev.filter((p) => p.uid !== uid));
        removalTimersRef.current.delete(uid);
      }, 700);
      removalTimersRef.current.set(uid, cleanup);
    }, POPUP_LIFETIME - 700);
    removalTimersRef.current.set(uid, t);
  }, []);

  // schedule removal for newly spawned popups
  useEffect(() => {
    for (const popup of popups) {
      if (!popup.removing && !popup.popped) {
        scheduleRemoval(popup.uid);
      }
    }
  }, [popups, scheduleRemoval]);

  // spawn loop
  useEffect(() => {
    function scheduleNext() {
      const delay = 2500 + Math.random() * 2000;
      spawnTimerRef.current = setTimeout(() => {
        spawnPopup();
        scheduleNext();
      }, delay);
    }
    const initial = setTimeout(() => {
      spawnPopup();
      scheduleNext();
    }, 1200);
    return () => {
      clearTimeout(initial);
      if (spawnTimerRef.current) clearTimeout(spawnTimerRef.current);
      for (const t of removalTimersRef.current.values()) clearTimeout(t);
      removalTimersRef.current.clear();
    };
  }, [spawnPopup]);

  function handlePop(uid: string) {
    // cancel scheduled removal
    const existing = removalTimersRef.current.get(uid);
    if (existing) {
      clearTimeout(existing);
      removalTimersRef.current.delete(uid);
    }
    setPopups((prev) =>
      prev.map((p) =>
        p.uid === uid ? { ...p, popped: true, removing: false } : p,
      ),
    );
    // remove after pop animation
    const t = setTimeout(() => {
      setPopups((prev) => prev.filter((p) => p.uid !== uid));
    }, 500);
    removalTimersRef.current.set(uid, t);
  }

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 9999,
        overflow: "hidden",
      }}
    >
      {popups.map((popup) => (
        <FloatingChar key={popup.uid} popup={popup} onPop={handlePop} />
      ))}
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────
   Individual floating character
   ────────────────────────────────────────────────────────────── */
interface FloatingCharProps {
  popup: ActivePopup;
  onPop: (uid: string) => void;
}

function FloatingChar({ popup, onPop }: FloatingCharProps) {
  const { character, x, y, removing, popped } = popup;

  let animClass = "chibi-float-in";
  if (popped) animClass = "chibi-pop-burst";
  else if (removing) animClass = "chibi-fade-out";

  return (
    <button
      type="button"
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        transform: "translate(-50%, -50%)",
        pointerEvents: "auto",
        cursor: "pointer",
        userSelect: "none",
        WebkitUserSelect: "none",
        background: "none",
        border: "none",
        padding: 0,
        margin: 0,
        outline: "none",
      }}
      onClick={() => !removing && !popped && onPop(popup.uid)}
      title={`${character.label} — tap to send a blessing!`}
    >
      {/* Wind sway container */}
      <div
        className="chibi-wind-sway"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 4,
          filter:
            "drop-shadow(0 0 8px rgba(255,215,0,0.6)) drop-shadow(0 2px 4px rgba(0,0,0,0.15))",
        }}
      >
        <div className={animClass}>{character.render(popup.uid)}</div>
        <div
          style={{
            fontSize: 9,
            fontFamily: '"Playfair Display", Georgia, serif',
            color: "rgba(74,44,10,0.85)",
            background: "rgba(255,249,230,0.92)",
            padding: "1px 7px",
            borderRadius: 8,
            border: "1px solid rgba(200,169,110,0.5)",
            whiteSpace: "nowrap",
            letterSpacing: "0.04em",
            fontWeight: 600,
          }}
        >
          {character.label}
        </div>
      </div>
    </button>
  );
}
