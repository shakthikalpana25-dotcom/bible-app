import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Users } from "lucide-react";
import { useMemo, useState } from "react";

/* ────────────────────────────────────────────────────────────────
   Shared SVG helpers (same style as FloatingBlessings.tsx)
   ──────────────────────────────────────────────────────────────── */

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
      <ellipse cx={cx - gap / 2} cy={cy} rx={r} ry={r} fill="#1a0a00">
        <animate
          attributeName="ry"
          values={`${r};${r};0;${r};${r}`}
          dur="3.5s"
          repeatCount="indefinite"
          begin={`${uid.charCodeAt(0) * 0.11}s`}
        />
      </ellipse>
      <ellipse cx={cx + gap / 2} cy={cy} rx={r} ry={r} fill="#1a0a00">
        <animate
          attributeName="ry"
          values={`${r};${r};0;${r};${r}`}
          dur="3.5s"
          repeatCount="indefinite"
          begin={`${uid.charCodeAt(0) * 0.11}s`}
        />
      </ellipse>
    </>
  );
}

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
        dur="2s"
        repeatCount="indefinite"
      />
      {children}
    </g>
  );
}

/* ── Individual character SVGs ── */

function JesusChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <circle
        cx="30"
        cy="12"
        r="11"
        fill="none"
        stroke="#FFD700"
        strokeWidth="2.5"
      >
        <animate
          attributeName="opacity"
          values="0.7;1;0.7"
          dur="2s"
          repeatCount="indefinite"
        />
      </circle>
      <ellipse cx="30" cy="18" rx="11" ry="12" fill="#8B4513" />
      <ellipse cx="30" cy="22" rx="9" ry="10" fill="#FFDAB9" />
      <BlinkingEyes uid={uid} cx={30} cy={21} gap={7} r={1.8} />
      <path
        d="M26 26 Q30 29 34 26"
        fill="none"
        stroke="#8B4513"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <ellipse cx="30" cy="31" rx="6" ry="4" fill="#8B4513" />
      <path
        d="M18 35 Q15 60 14 78 L46 78 Q45 60 42 35 Z"
        fill="#FFFFF0"
        stroke="#C8A96E"
        strokeWidth="1"
      />
      <rect x="20" y="47" width="20" height="3" rx="1" fill="#C8A96E" />
      <line
        x1="18"
        y1="38"
        x2="10"
        y2="52"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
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

function AdamChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#FFDAB9" />
      <ellipse cx="30" cy="10" rx="9" ry="7" fill="#7B4B1A" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 20 Q30 22 33 20"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 55 12 75 L48 75 Q47 55 44 28 Z"
        fill="#8B6914"
        stroke="#6B4F10"
        strokeWidth="0.8"
      />
      <rect x="18" y="43" width="24" height="3" rx="1" fill="#5A3D08" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="45"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function EveChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="16" rx="9.5" ry="10" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="12" ry="8" fill="#C87850" />
      <path d="M18 9 Q30 16 42 9 L43 18 Q30 22 17 18 Z" fill="#C87850" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.6} />
      <path
        d="M27 20 Q30 22 33 20"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M17 27 Q14 52 13 74 L47 74 Q46 52 43 27 Z"
        fill="#5A8E3A"
        stroke="#3A6A1A"
        strokeWidth="0.8"
      />
      <line
        x1="17"
        y1="31"
        x2="8"
        y2="47"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={43} pivotY={31}>
        <line
          x1="43"
          y1="31"
          x2="53"
          y2="44"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function NoahChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#FFDAB9" />
      <ellipse cx="30" cy="10" rx="10" ry="8" fill="#5A3010" />
      <ellipse cx="30" cy="30" rx="8" ry="5" fill="#5A3010" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#7B5E3C"
        stroke="#5A4020"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#A06000" />
      {/* Ark shape hint */}
      <path
        d="M9 70 Q15 60 30 58 Q45 60 51 70"
        fill="#8B5E3C"
        stroke="#5A3010"
        strokeWidth="1"
      />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="44"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function AbrahamChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Staff */}
      <line
        x1="52"
        y1="15"
        x2="50"
        y2="78"
        stroke="#8B5E3C"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#E8C49A" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#C8A050" />
      <ellipse cx="30" cy="30" rx="7" ry="4.5" fill="#A08040" />
      <BlinkingEyes uid={uid} cx={30} cy={15} gap={6} r={1.7} />
      <path
        d="M27 20 Q30 22 33 20"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M17 28 Q14 53 13 75 L47 75 Q46 53 43 28 Z"
        fill="#C8A050"
        stroke="#A08030"
        strokeWidth="0.8"
      />
      <line
        x1="17"
        y1="32"
        x2="8"
        y2="48"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={43} pivotY={32}>
        <line
          x1="43"
          y1="32"
          x2="50"
          y2="44"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function SarahChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="16" rx="9.5" ry="10" fill="#E8C49A" />
      <ellipse cx="30" cy="9" rx="11" ry="8" fill="#F0E8D0" />
      <path
        d="M19 11 Q30 5 41 11 L43 20 Q30 24 17 20 Z"
        fill="#E8D8B0"
        opacity="0.9"
      />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.6} />
      <path
        d="M27 20 Q30 22 33 20"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M17 27 Q14 52 13 74 L47 74 Q46 52 43 27 Z"
        fill="#D4B89A"
        stroke="#A89070"
        strokeWidth="0.8"
      />
      <line
        x1="17"
        y1="31"
        x2="8"
        y2="47"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={43} pivotY={31}>
        <line
          x1="43"
          y1="31"
          x2="52"
          y2="43"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="52" cy="43" r="3.5" fill="#E8C49A" />
      </WaveArm>
    </svg>
  );
}

function IsaacChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#FFDAB9" />
      <ellipse cx="30" cy="10" rx="9" ry="7" fill="#8B6030" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#C8A878"
        stroke="#A08050"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#8B6030" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="44"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function JacobChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#FFDAB9" />
      <ellipse cx="30" cy="10" rx="9.5" ry="7.5" fill="#3A2000" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Striped robe of many colors */}
      <path d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z" fill="#7B3A9E" />
      <path d="M21 28 L20 74 L25 74 L26 28 Z" fill="#E05050" opacity="0.8" />
      <path d="M28 28 L27 74 L33 74 L34 28 Z" fill="#50A050" opacity="0.8" />
      <path d="M36 28 L35 74 L40 74 L41 28 Z" fill="#D4A020" opacity="0.8" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="44"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function JosephChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#FFDAB9" />
      <ellipse cx="30" cy="10" rx="9" ry="7" fill="#3A2A00" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Coat of many colors */}
      <path d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z" fill="#4A90D9" />
      <path d="M16 28 L14 74 L22 74 L22 28 Z" fill="#E05050" opacity="0.75" />
      <path d="M38 28 L38 74 L46 74 L44 28 Z" fill="#5CA050" opacity="0.75" />
      <path d="M25 28 L25 74 L35 74 L35 28 Z" fill="#D4A020" opacity="0.55" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="44"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function MosesChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Staff with flames at tip */}
      <line
        x1="50"
        y1="10"
        x2="48"
        y2="78"
        stroke="#8B5E3C"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <ellipse cx="50" cy="10" rx="3" ry="5" fill="#FF6000" opacity="0.8">
        <animate
          attributeName="opacity"
          values="0.8;1;0.6;0.8"
          dur="0.9s"
          repeatCount="indefinite"
        />
      </ellipse>
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#E8C49A" />
      <ellipse cx="30" cy="9" rx="10" ry="7" fill="#A08040" />
      <path
        d="M20 10 Q30 6 40 10 L42 18 Q30 22 18 18 Z"
        fill="#F0E8C0"
        opacity="0.85"
      />
      <ellipse cx="30" cy="30" rx="7" ry="4.5" fill="#8B6030" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#F0E8D0"
        stroke="#C8A06E"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#C8A050" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="50"
          y2="44"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function MiriamChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="16" rx="9.5" ry="10" fill="#E8C49A" />
      <ellipse cx="30" cy="9" rx="12" ry="8" fill="#C86030" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.6} />
      <path
        d="M27 20 Q30 22 33 20"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M17 27 Q14 52 13 74 L47 74 Q46 52 43 27 Z"
        fill="#E85A70"
        stroke="#C83050"
        strokeWidth="0.8"
      />
      {/* Tambourine */}
      <circle
        cx="53"
        cy="45"
        r="7"
        fill="none"
        stroke="#DAA520"
        strokeWidth="2"
      />
      <circle cx="53" cy="45" r="4" fill="#DAA520" opacity="0.4" />
      <line
        x1="17"
        y1="31"
        x2="8"
        y2="47"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={43} pivotY={31}>
        <line
          x1="43"
          y1="31"
          x2="53"
          y2="41"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function JoshuaChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Sword */}
      <line
        x1="52"
        y1="10"
        x2="50"
        y2="58"
        stroke="#C0C0C0"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M48 14 L52 10 L56 14"
        fill="none"
        stroke="#DAA520"
        strokeWidth="1.5"
      />
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#3A2000" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#7B5A3C"
        stroke="#5A3C20"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#A08040" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="52"
          y2="44"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function DeborahChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="16" rx="9.5" ry="10" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="12" ry="8" fill="#8B3A10" />
      <path
        d="M18 10 Q30 5 42 10 L44 18 Q30 23 16 18 Z"
        fill="#F0E8D0"
        opacity="0.9"
      />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.6} />
      <path
        d="M27 20 Q30 22 33 20"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M17 27 Q14 52 13 74 L47 74 Q46 52 43 27 Z"
        fill="#C87A20"
        stroke="#A05A10"
        strokeWidth="0.8"
      />
      <line
        x1="17"
        y1="31"
        x2="8"
        y2="47"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={43} pivotY={31}>
        <line
          x1="43"
          y1="31"
          x2="52"
          y2="43"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="52" cy="43" r="3.5" fill="#FFDAB9" />
      </WaveArm>
    </svg>
  );
}

function GideonChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Torch */}
      <line
        x1="50"
        y1="20"
        x2="48"
        y2="58"
        stroke="#8B5E3C"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <ellipse cx="50" cy="16" rx="4" ry="6" fill="#FF8000" opacity="0.9">
        <animate
          attributeName="opacity"
          values="0.9;1;0.7;0.9"
          dur="0.7s"
          repeatCount="indefinite"
        />
      </ellipse>
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="9.5" ry="7" fill="#5A3010" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#6B8E3C"
        stroke="#4A6A20"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#8B6030" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="50"
          y2="44"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function SamsonChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="16" rx="11" ry="12" fill="#FFDAB9" />
      {/* Long flowing hair */}
      <ellipse cx="30" cy="10" rx="12" ry="9" fill="#3A1A00" />
      <path
        d="M18 12 L12 45"
        stroke="#3A1A00"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M22 13 L16 48"
        stroke="#3A1A00"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M42 12 L48 45"
        stroke="#3A1A00"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M38 13 L44 48"
        stroke="#3A1A00"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={7} r={1.8} />
      <path
        d="M26 21 Q30 24 34 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M15 29 Q12 56 11 76 L49 76 Q48 56 45 29 Z"
        fill="#8B6030"
        stroke="#6B4010"
        strokeWidth="0.8"
      />
      <rect x="16" y="46" width="28" height="4" rx="1.5" fill="#DAA520" />
      <line
        x1="15"
        y1="33"
        x2="5"
        y2="50"
        stroke="#FFDAB9"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <WaveArm pivotX={45} pivotY={33}>
        <line
          x1="45"
          y1="33"
          x2="55"
          y2="48"
          stroke="#FFDAB9"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function RuthChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="16" rx="9.5" ry="10" fill="#E8C49A" />
      <ellipse cx="30" cy="9" rx="11" ry="8" fill="#8B4513" />
      <path
        d="M19 10 Q30 5 41 10 L42 19 Q30 23 18 19 Z"
        fill="#F5E8D0"
        opacity="0.9"
      />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.6} />
      <path
        d="M27 20 Q30 22 33 20"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Wheat sheaf */}
      <path
        d="M52 50 L48 30"
        stroke="#DAA520"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <ellipse cx="48" cy="28" rx="4" ry="5" fill="#C8A020" opacity="0.8" />
      <path
        d="M17 27 Q14 52 13 74 L47 74 Q46 52 43 27 Z"
        fill="#C89060"
        stroke="#A07040"
        strokeWidth="0.8"
      />
      <line
        x1="17"
        y1="31"
        x2="8"
        y2="47"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={43} pivotY={31}>
        <line
          x1="43"
          y1="31"
          x2="52"
          y2="43"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function SamuelChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Oil lamp */}
      <ellipse cx="52" cy="44" rx="6" ry="4" fill="#DAA520" opacity="0.8" />
      <path
        d="M52 40 Q53 34 52 30"
        stroke="#FF8000"
        strokeWidth="1.5"
        strokeLinecap="round"
      >
        <animate
          attributeName="opacity"
          values="1;0.6;1"
          dur="0.8s"
          repeatCount="indefinite"
        />
      </path>
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="9.5" ry="7.5" fill="#7B4B1A" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#F5EED5"
        stroke="#C8A878"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#C8A050" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="51"
          y2="44"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function SaulChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Crown */}
      <path
        d="M20 10 L22 6 L25 10 L28 5 L30 10 L32 5 L35 10 L38 6 L40 10 L42 12 L18 12 Z"
        fill="#DAA520"
        stroke="#B8860B"
        strokeWidth="0.5"
      />
      <ellipse cx="30" cy="18" rx="10" ry="11" fill="#FFDAB9" />
      <ellipse cx="30" cy="13" rx="9" ry="6" fill="#5A3010" />
      <BlinkingEyes uid={uid} cx={30} cy={18} gap={6} r={1.7} />
      <path
        d="M27 23 Q30 25 33 23"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 30 Q13 56 12 76 L48 76 Q47 56 44 30 Z"
        fill="#4A2080"
        stroke="#2A0060"
        strokeWidth="0.8"
      />
      <rect x="17" y="46" width="26" height="3" rx="1" fill="#DAA520" />
      <line
        x1="16"
        y1="34"
        x2="7"
        y2="50"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={34}>
        <line
          x1="44"
          y1="34"
          x2="53"
          y2="46"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function DavidChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Harp */}
      <path
        d="M48 25 Q55 20 52 45 L48 45 Z"
        fill="none"
        stroke="#DAA520"
        strokeWidth="2"
      />
      <line
        x1="48"
        y1="25"
        x2="48"
        y2="45"
        stroke="#8B5E3C"
        strokeWidth="1.5"
      />
      <line
        x1="49"
        y1="27"
        x2="49"
        y2="45"
        stroke="#DAA520"
        strokeWidth="0.8"
      />
      <line
        x1="51"
        y1="27"
        x2="50"
        y2="45"
        stroke="#DAA520"
        strokeWidth="0.8"
      />
      <line
        x1="53"
        y1="29"
        x2="51"
        y2="45"
        stroke="#DAA520"
        strokeWidth="0.8"
      />
      {/* Crown */}
      <path
        d="M20 11 L22 7 L25 11 L28 6 L30 11 L32 6 L35 11 L38 7 L40 11 L18 13 Z"
        fill="#FFD700"
        stroke="#DAA520"
        strokeWidth="0.5"
      />
      <ellipse cx="30" cy="18" rx="10" ry="11" fill="#FFDAB9" />
      <ellipse cx="30" cy="12" rx="9.5" ry="7" fill="#A05A10" />
      <BlinkingEyes uid={uid} cx={30} cy={18} gap={6} r={1.7} />
      <path
        d="M27 23 Q30 25 33 23"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 30 Q13 56 12 76 L48 76 Q47 56 44 30 Z"
        fill="#C80020"
        stroke="#A00010"
        strokeWidth="0.8"
      />
      <rect x="17" y="46" width="26" height="3" rx="1" fill="#FFD700" />
      <line
        x1="16"
        y1="34"
        x2="7"
        y2="50"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={34}>
        <line
          x1="44"
          y1="34"
          x2="50"
          y2="46"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function SolomonChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Crown with gems */}
      <path
        d="M18 11 L20 6 L24 11 L28 5 L30 11 L32 5 L36 11 L40 6 L42 11 L42 13 L18 13 Z"
        fill="#FFD700"
        stroke="#DAA520"
        strokeWidth="0.5"
      />
      <circle cx="30" cy="8" r="2" fill="#CC0000" />
      <circle cx="23" cy="9" r="1.5" fill="#0000CC" />
      <circle cx="37" cy="9" r="1.5" fill="#00AA00" />
      <ellipse cx="30" cy="18" rx="10" ry="11" fill="#E8C49A" />
      <ellipse cx="30" cy="12" rx="9" ry="6" fill="#5A3A10" />
      <BlinkingEyes uid={uid} cx={30} cy={18} gap={6} r={1.7} />
      <path
        d="M27 23 Q30 25 33 23"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 30 Q13 56 12 76 L48 76 Q47 56 44 30 Z"
        fill="#4A2C6E"
        stroke="#2A0C4E"
        strokeWidth="0.8"
      />
      <rect x="17" y="46" width="26" height="3" rx="1" fill="#FFD700" />
      <line
        x1="16"
        y1="34"
        x2="7"
        y2="50"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={34}>
        <line
          x1="44"
          y1="34"
          x2="53"
          y2="46"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="53" cy="46" r="3.5" fill="#E8C49A" />
      </WaveArm>
    </svg>
  );
}

function ElijahChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Fire/chariot hint */}
      <ellipse cx="48" cy="20" rx="5" ry="7" fill="#FF4500" opacity="0.85">
        <animate
          attributeName="opacity"
          values="0.85;1;0.65;0.85"
          dur="0.6s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="ry"
          values="7;9;7"
          dur="0.6s"
          repeatCount="indefinite"
        />
      </ellipse>
      <ellipse cx="48" cy="22" rx="3" ry="4" fill="#FFD700">
        <animate
          attributeName="ry"
          values="4;5;4"
          dur="0.5s"
          repeatCount="indefinite"
        />
      </ellipse>
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#E8C49A" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#4A2810" />
      <ellipse cx="30" cy="29" rx="7" ry="4.5" fill="#3A2000" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#6B4A1A"
        stroke="#4A2A00"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#C8A050" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="52"
          y2="44"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function ElishaChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#E8C49A" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#2A1A00" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#3A5E3A"
        stroke="#1A3E1A"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#8B6030" />
      {/* Mantle/cloak detail */}
      <path
        d="M14 32 Q10 50 12 65"
        stroke="#5A3010"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.7"
      />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="44"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function IsaiahChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Scroll */}
      <rect
        x="47"
        y="28"
        width="10"
        height="22"
        rx="3"
        fill="#F5EED5"
        stroke="#C8A878"
        strokeWidth="1"
      />
      <line
        x1="47"
        y1="35"
        x2="57"
        y2="35"
        stroke="#C8A878"
        strokeWidth="0.6"
      />
      <line
        x1="47"
        y1="39"
        x2="57"
        y2="39"
        stroke="#C8A878"
        strokeWidth="0.6"
      />
      <line
        x1="47"
        y1="43"
        x2="57"
        y2="43"
        stroke="#C8A878"
        strokeWidth="0.6"
      />
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#E8C49A" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#5A3010" />
      <ellipse cx="30" cy="29" rx="7" ry="4.5" fill="#4A2000" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#8B5E3C"
        stroke="#6B3E1C"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#C8A050" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="48"
          y2="40"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function JeremiahChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#E8C49A" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#6B3A10" />
      <ellipse cx="30" cy="30" rx="7" ry="4.5" fill="#5A2A00" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      {/* Sad expression */}
      <path
        d="M27 22 Q30 20 33 22"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Tear */}
      <ellipse cx="26" cy="25" rx="1" ry="1.5" fill="#7EB8E0" opacity="0.8" />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#7B5A3C"
        stroke="#5A3A1C"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#C8A050" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="44"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function DanielChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Lion at feet hint */}
      <ellipse cx="30" cy="72" rx="18" ry="7" fill="#C8A050" opacity="0.7" />
      <circle cx="12" cy="70" r="6" fill="#C8A050" opacity="0.6" />
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#2A1A00" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 52 12 72 L48 72 Q47 52 44 28 Z"
        fill="#4A6E9E"
        stroke="#2A4E7E"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#DAA520" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="44"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function JonahChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Fish/whale silhouette below */}
      <ellipse cx="30" cy="73" rx="22" ry="8" fill="#5A8EB0" opacity="0.5" />
      <ellipse cx="8" cy="73" rx="7" ry="5" fill="#5A8EB0" opacity="0.4" />
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="9.5" ry="7" fill="#5A3A10" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 52 12 73 L48 73 Q47 52 44 28 Z"
        fill="#7B9E5A"
        stroke="#5A7E3A"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#8B6030" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="44"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function EstherChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Crown */}
      <path
        d="M19 11 L21 6 L25 11 L28 6 L30 11 L32 6 L35 11 L39 6 L41 11 L41 13 L19 13 Z"
        fill="#FFD700"
        stroke="#DAA520"
        strokeWidth="0.5"
      />
      <circle cx="30" cy="8" r="2" fill="#CC0099" />
      <ellipse cx="30" cy="18" rx="9.5" ry="10" fill="#FFDAB9" />
      <ellipse cx="30" cy="12" rx="10" ry="7" fill="#7B3050" />
      <path
        d="M20 13 Q30 8 40 13 L42 20 Q30 24 18 20 Z"
        fill="#E8D8C0"
        opacity="0.9"
      />
      <BlinkingEyes uid={uid} cx={30} cy={18} gap={6} r={1.6} />
      <path
        d="M27 22 Q30 24 33 22"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M17 29 Q14 54 13 75 L47 75 Q46 54 43 29 Z"
        fill="#9E3A60"
        stroke="#7E1A40"
        strokeWidth="0.8"
      />
      <rect x="18" y="44" width="24" height="3" rx="1" fill="#FFD700" />
      <line
        x1="17"
        y1="33"
        x2="8"
        y2="49"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={43} pivotY={33}>
        <line
          x1="43"
          y1="33"
          x2="52"
          y2="45"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="52" cy="45" r="3.5" fill="#FFDAB9" />
      </WaveArm>
    </svg>
  );
}

function JobChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#E8C49A" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#6B5A30" />
      <ellipse cx="30" cy="30" rx="8" ry="5" fill="#5A4A20" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      {/* Weary/pensive expression */}
      <path
        d="M27 22 Q30 21 33 22"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#7B6A40"
        stroke="#5A4A20"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#8B6030" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="44"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function NehemiahChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Builder's trowel */}
      <path
        d="M50 20 L55 30 L52 32 L47 22 Z"
        fill="#C0C0C0"
        stroke="#808080"
        strokeWidth="0.8"
      />
      <line
        x1="50"
        y1="22"
        x2="45"
        y2="14"
        stroke="#8B5E3C"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#3A2800" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#8E7A50"
        stroke="#6E5A30"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#A08040" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="52"
          y2="44"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function EzraChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Open scroll */}
      <rect
        x="46"
        y="25"
        width="12"
        height="18"
        rx="2"
        fill="#F5EED5"
        stroke="#C8A878"
        strokeWidth="1"
      />
      <line
        x1="46"
        y1="31"
        x2="58"
        y2="31"
        stroke="#C8A878"
        strokeWidth="0.6"
      />
      <line
        x1="46"
        y1="35"
        x2="58"
        y2="35"
        stroke="#C8A878"
        strokeWidth="0.6"
      />
      <line
        x1="46"
        y1="39"
        x2="58"
        y2="39"
        stroke="#C8A878"
        strokeWidth="0.6"
      />
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#E8C49A" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#4A2A10" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#5A7E4A"
        stroke="#3A5E2A"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#C8A050" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="47"
          y2="40"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function MaryChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="20" rx="14" ry="16" fill="#1E3A6E" />
      <ellipse cx="30" cy="24" rx="9" ry="10" fill="#FFDAB9" />
      <BlinkingEyes uid={uid} cx={30} cy={23} gap={6} r={1.6} />
      <path
        d="M27 28 Q30 30 33 28"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M18 20 Q30 14 42 20 L40 30 Q30 26 20 30 Z"
        fill="#FAF0E6"
        opacity="0.9"
      />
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
      <path d="M16 34 Q12 58 10 78 L50 78 Q48 58 44 34 Z" fill="#1E3A6E" />
      <path d="M22 34 L24 78 L36 78 L38 34 Z" fill="#FAF0E6" opacity="0.8" />
      <line
        x1="16"
        y1="38"
        x2="9"
        y2="52"
        stroke="#1E3A6E"
        strokeWidth="5"
        strokeLinecap="round"
      />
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
    </svg>
  );
}

function JosephHusbandChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Carpenter's square */}
      <path
        d="M48 15 L48 35 L58 35"
        fill="none"
        stroke="#8B5E3C"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#4A2A00" />
      <ellipse cx="30" cy="30" rx="7" ry="4.5" fill="#3A1A00" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#7B6040"
        stroke="#5B4020"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#8B6030" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="52"
          y2="44"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function JohnBaptistChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Water droplets */}
      <ellipse cx="50" cy="30" rx="2.5" ry="3.5" fill="#7EB8E0" opacity="0.8">
        <animate
          attributeName="opacity"
          values="0.8;0.3;0.8"
          dur="1.2s"
          repeatCount="indefinite"
        />
      </ellipse>
      <ellipse cx="54" cy="38" rx="2" ry="3" fill="#7EB8E0" opacity="0.6">
        <animate
          attributeName="opacity"
          values="0.6;0.2;0.6"
          dur="1.5s"
          repeatCount="indefinite"
          begin="0.4s"
        />
      </ellipse>
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="10" ry="8" fill="#8B5E30" />
      <ellipse cx="30" cy="30" rx="7" ry="4.5" fill="#6B3E10" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#8B7A50"
        stroke="#6B5A30"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#8B6030" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="44"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function MaryMagdaleneChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="16" rx="9.5" ry="10" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="13" ry="9" fill="#A0183A" />
      <path
        d="M17 10 L14 30 Q30 26 46 30 L43 10 Z"
        fill="#C03050"
        opacity="0.6"
      />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.6} />
      <path
        d="M27 20 Q30 22 33 20"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M17 27 Q14 52 13 74 L47 74 Q46 52 43 27 Z"
        fill="#6A3A7E"
        stroke="#4A1A5E"
        strokeWidth="0.8"
      />
      {/* Alabaster jar */}
      <ellipse
        cx="8"
        cy="50"
        rx="4"
        ry="7"
        fill="#F5F0E0"
        stroke="#C8A878"
        strokeWidth="1"
      />
      <line
        x1="17"
        y1="31"
        x2="8"
        y2="47"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={43} pivotY={31}>
        <line
          x1="43"
          y1="31"
          x2="52"
          y2="43"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="52" cy="43" r="3.5" fill="#FFDAB9" />
      </WaveArm>
    </svg>
  );
}

function MarthaChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="16" rx="9.5" ry="10" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="11" ry="8" fill="#7B3A10" />
      <path
        d="M19 10 Q30 5 41 10 L42 19 Q30 23 18 19 Z"
        fill="#F5EED5"
        opacity="0.9"
      />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.6} />
      <path
        d="M27 20 Q30 22 33 20"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M17 27 Q14 52 13 74 L47 74 Q46 52 43 27 Z"
        fill="#C8783A"
        stroke="#A85820"
        strokeWidth="0.8"
      />
      {/* Serving bowl */}
      <ellipse
        cx="8"
        cy="53"
        rx="5"
        ry="3"
        fill="#C8A878"
        stroke="#A88050"
        strokeWidth="1"
      />
      <line
        x1="17"
        y1="31"
        x2="9"
        y2="50"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={43} pivotY={31}>
        <line
          x1="43"
          y1="31"
          x2="52"
          y2="43"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="52" cy="43" r="3.5" fill="#FFDAB9" />
      </WaveArm>
    </svg>
  );
}

function LazarusChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#4A3010" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Burial cloth wrapping */}
      <path
        d="M15 27 Q12 53 11 74 L49 74 Q48 53 45 27 Z"
        fill="#F5F0E8"
        stroke="#D5D0C8"
        strokeWidth="0.8"
      />
      <line x1="15" y1="34" x2="45" y2="34" stroke="#D5D0C8" strokeWidth="1" />
      <line x1="14" y1="44" x2="46" y2="44" stroke="#D5D0C8" strokeWidth="1" />
      <line x1="13" y1="54" x2="47" y2="54" stroke="#D5D0C8" strokeWidth="1" />
      <line x1="13" y1="64" x2="47" y2="64" stroke="#D5D0C8" strokeWidth="1" />
      <line
        x1="15"
        y1="31"
        x2="6"
        y2="47"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={45} pivotY={31}>
        <line
          x1="45"
          y1="31"
          x2="54"
          y2="43"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function ZacchaesChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Tree branch — Zacchaeus climbed a sycamore */}
      <path
        d="M4 20 Q15 14 28 16"
        stroke="#5A3010"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M8 15 Q14 10 20 14"
        stroke="#3A8A20"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="30" cy="16" rx="9" ry="10" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#2A1A00" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={5} r={1.5} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M17 27 Q14 52 13 74 L47 74 Q46 52 43 27 Z"
        fill="#2E6E5A"
        stroke="#0E4E3A"
        strokeWidth="0.8"
      />
      <rect x="18" y="43" width="24" height="3" rx="1" fill="#DAA520" />
      {/* Coins (tax collector) */}
      <circle
        cx="8"
        cy="45"
        r="3"
        fill="#DAA520"
        stroke="#B8860B"
        strokeWidth="0.5"
      />
      <circle
        cx="5"
        cy="52"
        r="2.5"
        fill="#DAA520"
        stroke="#B8860B"
        strokeWidth="0.5"
      />
      <line
        x1="17"
        y1="31"
        x2="8"
        y2="47"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={43} pivotY={31}>
        <line
          x1="43"
          y1="31"
          x2="52"
          y2="43"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function PaulChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Letters/scrolls */}
      <rect
        x="47"
        y="22"
        width="11"
        height="15"
        rx="2"
        fill="#F5EED5"
        stroke="#C8A878"
        strokeWidth="1"
      />
      <line
        x1="47"
        y1="28"
        x2="58"
        y2="28"
        stroke="#C8A878"
        strokeWidth="0.7"
      />
      <line
        x1="47"
        y1="32"
        x2="58"
        y2="32"
        stroke="#C8A878"
        strokeWidth="0.7"
      />
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#E8C49A" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#3A1A00" />
      <ellipse cx="30" cy="29" rx="7" ry="4.5" fill="#2A0A00" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#3A4A8E"
        stroke="#1A2A6E"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#8B6030" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="52"
          y2="44"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function StephenChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <circle
        cx="30"
        cy="12"
        r="10"
        fill="none"
        stroke="#FFD700"
        strokeWidth="2"
      >
        <animate
          attributeName="opacity"
          values="0.6;1;0.6"
          dur="2s"
          repeatCount="indefinite"
        />
      </circle>
      <ellipse cx="30" cy="16" rx="9.5" ry="10" fill="#FFDAB9" />
      <ellipse cx="30" cy="10" rx="9" ry="7" fill="#5A3010" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.6} />
      <path
        d="M27 20 Q30 22 33 20"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M17 27 Q14 52 13 74 L47 74 Q46 52 43 27 Z"
        fill="#7A4E9E"
        stroke="#5A2E7E"
        strokeWidth="0.8"
      />
      <rect x="18" y="43" width="24" height="3" rx="1" fill="#8B6030" />
      <line
        x1="17"
        y1="31"
        x2="8"
        y2="47"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={43} pivotY={31}>
        <line
          x1="43"
          y1="31"
          x2="52"
          y2="43"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="52" cy="43" r="3.5" fill="#FFDAB9" />
      </WaveArm>
    </svg>
  );
}

function LydiaChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="16" rx="9.5" ry="10" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="12" ry="8" fill="#7A2060" />
      <path
        d="M18 10 Q30 5 42 10 L43 19 Q30 23 17 19 Z"
        fill="#C07090"
        opacity="0.7"
      />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.6} />
      <path
        d="M27 20 Q30 22 33 20"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Purple cloth */}
      <path
        d="M17 27 Q14 52 13 74 L47 74 Q46 52 43 27 Z"
        fill="#7A2080"
        stroke="#5A0060"
        strokeWidth="0.8"
      />
      <path d="M23 27 L21 74 L27 74 L27 27 Z" fill="#C060A0" opacity="0.5" />
      <path d="M35 27 L35 74 L39 74 L39 27 Z" fill="#C060A0" opacity="0.5" />
      <line
        x1="17"
        y1="31"
        x2="8"
        y2="47"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={43} pivotY={31}>
        <line
          x1="43"
          y1="31"
          x2="52"
          y2="43"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="52" cy="43" r="3.5" fill="#FFDAB9" />
      </WaveArm>
    </svg>
  );
}

function BarnabasChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#E8C49A" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#5A3A10" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#4A7E4A"
        stroke="#2A5E2A"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#8B6030" />
      {/* Welcoming arms */}
      <line
        x1="16"
        y1="32"
        x2="5"
        y2="44"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="55"
          y2="44"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function DiscipleGenericChibi({
  uid,
  color,
  accessory,
}: {
  uid: string;
  color: string;
  accessory?: "fish" | "scroll" | "key" | "sword" | "bag";
}) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {accessory === "fish" && (
        <>
          <ellipse cx="52" cy="38" rx="7" ry="4" fill="#5A9EB8" opacity="0.8" />
          <path d="M57 35 L60 38 L57 41" fill="#5A9EB8" opacity="0.8" />
        </>
      )}
      {accessory === "scroll" && (
        <rect
          x="47"
          y="30"
          width="10"
          height="14"
          rx="2"
          fill="#F5EED5"
          stroke="#C8A878"
          strokeWidth="1"
        />
      )}
      {accessory === "key" && (
        <>
          <circle
            cx="51"
            cy="35"
            r="4"
            fill="none"
            stroke="#DAA520"
            strokeWidth="2"
          />
          <line
            x1="55"
            y1="35"
            x2="62"
            y2="35"
            stroke="#DAA520"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="60"
            y1="33"
            x2="60"
            y2="35"
            stroke="#DAA520"
            strokeWidth="1.5"
          />
        </>
      )}
      {accessory === "sword" && (
        <line
          x1="52"
          y1="15"
          x2="50"
          y2="55"
          stroke="#C0C0C0"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      )}
      {accessory === "bag" && (
        <>
          <rect
            x="48"
            y="33"
            width="10"
            height="12"
            rx="3"
            fill="#DAA520"
            stroke="#B8860B"
            strokeWidth="1"
          />
          <path
            d="M51 33 Q55 29 59 33"
            fill="none"
            stroke="#B8860B"
            strokeWidth="1.5"
          />
        </>
      )}
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#6B3010" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill={color}
        stroke="#00000020"
        strokeWidth="0.5"
      />
      <rect x="17" y="43" width="26" height="2.5" rx="1" fill="#8B6914" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="46"
        stroke="#FFDAB9"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="43"
          stroke="#FFDAB9"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

/* ── Additional Old Testament characters ── */

function CainChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#C8906A" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#3A1A00" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      {/* Downcast expression */}
      <path
        d="M27 22 Q30 20 33 22"
        fill="none"
        stroke="#8B4513"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Mark of Cain - small mark on forehead */}
      <circle cx="30" cy="11" r="1.5" fill="#8B0000" opacity="0.7" />
      <path
        d="M15 28 Q12 54 11 74 L49 74 Q48 54 45 28 Z"
        fill="#4A2A0A"
        stroke="#2A0A00"
        strokeWidth="0.8"
      />
      <rect x="16" y="43" width="28" height="3" rx="1" fill="#3A1A00" />
      <line
        x1="15"
        y1="32"
        x2="6"
        y2="48"
        stroke="#C8906A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={45} pivotY={32}>
        <line
          x1="45"
          y1="32"
          x2="54"
          y2="44"
          stroke="#C8906A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function AbelChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Small lamb */}
      <ellipse
        cx="49"
        cy="52"
        rx="7"
        ry="5"
        fill="#F5F0E8"
        stroke="#C8C0B0"
        strokeWidth="0.8"
      />
      <circle
        cx="55"
        cy="49"
        r="3.5"
        fill="#F5F0E8"
        stroke="#C8C0B0"
        strokeWidth="0.8"
      />
      <ellipse cx="48" cy="57" rx="1.5" ry="3" fill="#C8C0B0" />
      <ellipse cx="51" cy="57" rx="1.5" ry="3" fill="#C8C0B0" />
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#5A3010" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#8B6040"
        stroke="#6B4020"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#A07850" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="44"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function EnochChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Glowing gold halo trail - ascending */}
      <ellipse
        cx="30"
        cy="6"
        rx="12"
        ry="4"
        fill="none"
        stroke="#FFD700"
        strokeWidth="2"
      >
        <animate
          attributeName="opacity"
          values="0.4;1;0.4"
          dur="2s"
          repeatCount="indefinite"
        />
      </ellipse>
      <ellipse
        cx="30"
        cy="12"
        rx="9"
        ry="3"
        fill="none"
        stroke="#FFD700"
        strokeWidth="1.5"
        opacity="0.5"
      >
        <animate
          attributeName="opacity"
          values="0.2;0.7;0.2"
          dur="2s"
          repeatCount="indefinite"
          begin="0.3s"
        />
      </ellipse>
      <ellipse cx="30" cy="17" rx="10" ry="11" fill="#E8C49A" />
      <ellipse cx="30" cy="10" rx="9" ry="7" fill="#6B4A20" />
      <BlinkingEyes uid={uid} cx={30} cy={17} gap={6} r={1.7} />
      <path
        d="M27 22 Q30 24 33 22"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 29 Q13 55 12 75 L48 75 Q47 55 44 29 Z"
        fill="#C8A878"
        stroke="#A08858"
        strokeWidth="0.8"
      />
      <rect x="17" y="44" width="26" height="3" rx="1" fill="#8B6A30" />
      <line
        x1="16"
        y1="33"
        x2="7"
        y2="49"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={33}>
        <line
          x1="44"
          y1="33"
          x2="53"
          y2="45"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function MethuselahChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Walking staff */}
      <line
        x1="50"
        y1="18"
        x2="48"
        y2="78"
        stroke="#8B5E3C"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <ellipse cx="30" cy="17" rx="10" ry="11" fill="#D4A878" />
      <ellipse cx="30" cy="10" rx="9.5" ry="8" fill="#C8C0A0" />
      {/* White beard */}
      <ellipse cx="30" cy="33" rx="9" ry="7" fill="#F0EDE8" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.6} />
      <path
        d="M27 21 Q30 22 33 21"
        fill="none"
        stroke="#A08060"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 29 Q13 56 12 76 L48 76 Q47 56 44 29 Z"
        fill="#A09080"
        stroke="#808070"
        strokeWidth="0.8"
      />
      <rect x="17" y="45" width="26" height="3" rx="1" fill="#C0B090" />
      <line
        x1="16"
        y1="33"
        x2="7"
        y2="49"
        stroke="#D4A878"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={33}>
        <line
          x1="44"
          y1="33"
          x2="50"
          y2="45"
          stroke="#D4A878"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function LotChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Pillar of salt */}
      <rect
        x="47"
        y="55"
        width="8"
        height="18"
        rx="2"
        fill="#F0EDE0"
        stroke="#C8C0A0"
        strokeWidth="0.8"
        opacity="0.9"
      />
      <ellipse
        cx="51"
        cy="55"
        rx="4"
        ry="3"
        fill="#E8E0C8"
        stroke="#C8C0A0"
        strokeWidth="0.8"
      />
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#5A3A10" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#B07848"
        stroke="#906030"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#906030" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="44"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function RebekahChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Water jug */}
      <ellipse
        cx="8"
        cy="46"
        rx="5"
        ry="8"
        fill="#C8A060"
        stroke="#A07840"
        strokeWidth="1"
      />
      <ellipse cx="8" cy="38" rx="3" ry="2.5" fill="#A07840" />
      <ellipse cx="30" cy="16" rx="9.5" ry="10" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="11" ry="8" fill="#8B4513" />
      <path
        d="M19 10 Q30 5 41 10 L42 18 Q30 22 18 18 Z"
        fill="#F0E8D0"
        opacity="0.85"
      />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.6} />
      <path
        d="M27 20 Q30 22 33 20"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M17 27 Q14 52 13 74 L47 74 Q46 52 43 27 Z"
        fill="#C87038"
        stroke="#A05020"
        strokeWidth="0.8"
      />
      <line
        x1="17"
        y1="31"
        x2="9"
        y2="47"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={43} pivotY={31}>
        <line
          x1="43"
          y1="31"
          x2="52"
          y2="43"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="52" cy="43" r="3.5" fill="#FFDAB9" />
      </WaveArm>
    </svg>
  );
}

function RachelChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="16" rx="9.5" ry="10" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="12" ry="8" fill="#7B2060" />
      <path
        d="M18 10 Q30 5 42 10 L43 18 Q30 22 17 18 Z"
        fill="#E8D8C0"
        opacity="0.9"
      />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.6} />
      <path
        d="M27 20 Q30 22 33 20"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M17 27 Q14 52 13 74 L47 74 Q46 52 43 27 Z"
        fill="#D070A0"
        stroke="#B05080"
        strokeWidth="0.8"
      />
      {/* Small flock hint */}
      <ellipse cx="52" cy="55" rx="5" ry="3.5" fill="#F0EDE8" opacity="0.8" />
      <circle cx="55" cy="52" r="2.5" fill="#F0EDE8" opacity="0.8" />
      <line
        x1="17"
        y1="31"
        x2="8"
        y2="47"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={43} pivotY={31}>
        <line
          x1="43"
          y1="31"
          x2="52"
          y2="43"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="52" cy="43" r="3.5" fill="#FFDAB9" />
      </WaveArm>
    </svg>
  );
}

function LeahChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="16" rx="9.5" ry="10" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="12" ry="8" fill="#5A3A18" />
      <path
        d="M18 10 Q30 5 42 10 L43 18 Q30 22 17 18 Z"
        fill="#F0E8D0"
        opacity="0.85"
      />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.6} />
      <path
        d="M27 20 Q30 22 33 20"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M17 27 Q14 52 13 74 L47 74 Q46 52 43 27 Z"
        fill="#9E7040"
        stroke="#7E5020"
        strokeWidth="0.8"
      />
      {/* Six sons dots hint */}
      <circle cx="22" cy="57" r="2" fill="#C8A050" opacity="0.7" />
      <circle cx="27" cy="57" r="2" fill="#C8A050" opacity="0.7" />
      <circle cx="32" cy="57" r="2" fill="#C8A050" opacity="0.7" />
      <line
        x1="17"
        y1="31"
        x2="8"
        y2="47"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={43} pivotY={31}>
        <line
          x1="43"
          y1="31"
          x2="52"
          y2="43"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="52" cy="43" r="3.5" fill="#FFDAB9" />
      </WaveArm>
    </svg>
  );
}

function BenjaminChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#3A2000" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#6A9E5A"
        stroke="#4A7E3A"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#5A8A40" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="44"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function LeviChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Priestly ephod hint */}
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#E8C49A" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#4A2A10" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#F0E8D0"
        stroke="#C8B890"
        strokeWidth="0.8"
      />
      {/* Breastplate gems */}
      <rect
        x="22"
        y="35"
        width="16"
        height="12"
        rx="2"
        fill="#C8A050"
        stroke="#A07830"
        strokeWidth="0.8"
      />
      <circle cx="25" cy="39" r="1.5" fill="#CC0000" />
      <circle cx="30" cy="39" r="1.5" fill="#0000CC" />
      <circle cx="35" cy="39" r="1.5" fill="#00A000" />
      <circle cx="25" cy="44" r="1.5" fill="#C8A050" />
      <circle cx="30" cy="44" r="1.5" fill="#9900CC" />
      <circle cx="35" cy="44" r="1.5" fill="#C05000" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="44"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function JudahChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Lion of Judah */}
      <ellipse cx="49" cy="58" rx="9" ry="6" fill="#C8A050" opacity="0.7" />
      <circle cx="55" cy="53" r="5" fill="#C8A050" opacity="0.6" />
      <ellipse cx="55" cy="53" rx="6" ry="5" fill="#A07030" opacity="0.4" />
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#E8C49A" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#7B4B1A" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#C88020"
        stroke="#A06000"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#DAA520" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="44"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function CalebChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Grapes from Canaan */}
      <circle cx="48" cy="36" r="3" fill="#6A1A8A" opacity="0.8" />
      <circle cx="52" cy="39" r="3" fill="#6A1A8A" opacity="0.8" />
      <circle cx="48" cy="43" r="3" fill="#6A1A8A" opacity="0.8" />
      <circle cx="52" cy="33" r="2.5" fill="#8A3AAA" opacity="0.7" />
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#5A3010" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#8B5E3C"
        stroke="#6B3E1C"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#A07840" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="44"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function BoazChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Wheat sheaf */}
      <path
        d="M50 50 L46 30"
        stroke="#DAA520"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M48 50 L50 32"
        stroke="#C8A020"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <ellipse cx="48" cy="28" rx="5" ry="6" fill="#C8A020" opacity="0.85" />
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#E8C49A" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#7B5A20" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#C8A050"
        stroke="#A07830"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#8B7030" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="51"
          y2="44"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function HannahChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="16" rx="9.5" ry="10" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="11" ry="8" fill="#6B2A10" />
      <path
        d="M19 10 Q30 5 41 10 L42 18 Q30 22 18 18 Z"
        fill="#F0E8D0"
        opacity="0.9"
      />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.6} />
      <path
        d="M27 20 Q30 22 33 20"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M17 27 Q14 52 13 74 L47 74 Q46 52 43 27 Z"
        fill="#A85060"
        stroke="#883040"
        strokeWidth="0.8"
      />
      {/* Hands clasped in prayer */}
      <ellipse cx="16" cy="48" rx="5" ry="3.5" fill="#FFDAB9" />
      <ellipse cx="23" cy="49" rx="5" ry="3.5" fill="#FFDAB9" />
      <line
        x1="17"
        y1="31"
        x2="17"
        y2="47"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <line
        x1="23"
        y1="31"
        x2="21"
        y2="48"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={43} pivotY={31}>
        <line
          x1="43"
          y1="31"
          x2="52"
          y2="43"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="52" cy="43" r="3.5" fill="#FFDAB9" />
      </WaveArm>
    </svg>
  );
}

function JonathanChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Bow and arrow hint */}
      <path
        d="M50 14 Q56 22 52 32"
        fill="none"
        stroke="#8B5E3C"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="50"
        y1="14"
        x2="52"
        y2="32"
        stroke="#8B5E3C"
        strokeWidth="1"
        strokeDasharray="2,2"
      />
      <line
        x1="46"
        y1="22"
        x2="58"
        y2="24"
        stroke="#C0C0C0"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#4A2A10" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#5A3A9E"
        stroke="#3A1A7E"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#DAA520" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="52"
          y2="44"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function BathshebaChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Crown of Queen Mother */}
      <path
        d="M20 12 L22 8 L25 12 L28 7 L30 12 L32 7 L35 12 L38 8 L40 12 L40 14 L20 14 Z"
        fill="#FFD700"
        stroke="#DAA520"
        strokeWidth="0.5"
      />
      <ellipse cx="30" cy="19" rx="9.5" ry="10" fill="#FFDAB9" />
      <ellipse cx="30" cy="13" rx="10" ry="7" fill="#4A2A10" />
      <BlinkingEyes uid={uid} cx={30} cy={19} gap={6} r={1.6} />
      <path
        d="M27 23 Q30 25 33 23"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M17 30 Q14 55 13 75 L47 75 Q46 55 43 30 Z"
        fill="#3A5E8E"
        stroke="#1A3E6E"
        strokeWidth="0.8"
      />
      <rect x="18" y="45" width="24" height="3" rx="1" fill="#FFD700" />
      <line
        x1="17"
        y1="34"
        x2="8"
        y2="50"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={43} pivotY={34}>
        <line
          x1="43"
          y1="34"
          x2="52"
          y2="46"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="52" cy="46" r="3.5" fill="#FFDAB9" />
      </WaveArm>
    </svg>
  );
}

function AbigailChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Gifts/bread */}
      <rect
        x="47"
        y="45"
        width="11"
        height="8"
        rx="3"
        fill="#C8A050"
        stroke="#A07830"
        strokeWidth="0.8"
      />
      <ellipse
        cx="52"
        cy="43"
        rx="5"
        ry="3"
        fill="#D4B060"
        stroke="#A07830"
        strokeWidth="0.8"
      />
      <ellipse cx="30" cy="16" rx="9.5" ry="10" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="12" ry="8" fill="#8B4513" />
      <path
        d="M18 10 Q30 5 42 10 L43 18 Q30 22 17 18 Z"
        fill="#F0EAD8"
        opacity="0.85"
      />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.6} />
      <path
        d="M27 20 Q30 22 33 20"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M17 27 Q14 52 13 74 L47 74 Q46 52 43 27 Z"
        fill="#C88050"
        stroke="#A06030"
        strokeWidth="0.8"
      />
      <line
        x1="17"
        y1="31"
        x2="8"
        y2="47"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={43} pivotY={31}>
        <line
          x1="43"
          y1="31"
          x2="52"
          y2="43"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="52" cy="43" r="3.5" fill="#FFDAB9" />
      </WaveArm>
    </svg>
  );
}

function NathanChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#E8C49A" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#5A3A10" />
      <ellipse cx="30" cy="30" rx="7" ry="4.5" fill="#4A2A00" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#6E8E5E"
        stroke="#4E6E3E"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#8B6030" />
      {/* Pointing finger */}
      <line
        x1="44"
        y1="32"
        x2="57"
        y2="28"
        stroke="#E8C49A"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="57" cy="28" r="3" fill="#E8C49A" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="40"
          stroke="#E8C49A"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function JeroboamChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Golden calf idol hint */}
      <ellipse cx="50" cy="52" rx="6" ry="4" fill="#DAA520" opacity="0.7" />
      <circle cx="50" cy="48" r="4" fill="#C8901C" opacity="0.6" />
      <path
        d="M20 11 L22 7 L25 11 L28 6 L30 11 L32 6 L35 11 L38 7 L40 11 L40 13 L20 13 Z"
        fill="#C8A020"
        stroke="#A07800"
        strokeWidth="0.5"
      />
      <ellipse cx="30" cy="18" rx="10" ry="11" fill="#FFDAB9" />
      <ellipse cx="30" cy="12" rx="9" ry="7" fill="#5A3010" />
      <BlinkingEyes uid={uid} cx={30} cy={18} gap={6} r={1.7} />
      <path
        d="M27 23 Q30 25 33 23"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 30 Q13 56 12 76 L48 76 Q47 56 44 30 Z"
        fill="#8A2A2A"
        stroke="#6A0A0A"
        strokeWidth="0.8"
      />
      <rect x="17" y="46" width="26" height="3" rx="1" fill="#C8A020" />
      <line
        x1="16"
        y1="34"
        x2="7"
        y2="50"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={34}>
        <line
          x1="44"
          y1="34"
          x2="53"
          y2="46"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function AhabChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <path
        d="M19 10 L21 5 L25 10 L28 4 L30 10 L32 4 L35 10 L39 5 L41 10 L41 13 L19 13 Z"
        fill="#C0A030"
        stroke="#A08010"
        strokeWidth="0.5"
      />
      <ellipse cx="30" cy="18" rx="10" ry="11" fill="#E8C49A" />
      <ellipse cx="30" cy="12" rx="9" ry="7" fill="#3A2000" />
      <BlinkingEyes uid={uid} cx={30} cy={18} gap={6} r={1.7} />
      {/* Sullen expression */}
      <path
        d="M27 24 Q30 22 33 24"
        fill="none"
        stroke="#A07050"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 30 Q13 56 12 76 L48 76 Q47 56 44 30 Z"
        fill="#2A2A6A"
        stroke="#0A0A4A"
        strokeWidth="0.8"
      />
      <rect x="17" y="46" width="26" height="3" rx="1" fill="#C0A030" />
      <line
        x1="16"
        y1="34"
        x2="7"
        y2="50"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={34}>
        <line
          x1="44"
          y1="34"
          x2="53"
          y2="46"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function JezebelChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <path
        d="M19 11 L21 7 L25 11 L28 6 L30 11 L32 6 L35 11 L39 7 L41 11 L41 13 L19 13 Z"
        fill="#CC2244"
        stroke="#AA0022"
        strokeWidth="0.5"
      />
      <ellipse cx="30" cy="18" rx="9.5" ry="10" fill="#FFDAB9" />
      <ellipse cx="30" cy="12" rx="10" ry="7" fill="#2A0A20" />
      <path
        d="M20 13 Q30 8 40 13 L42 20 Q30 24 18 20 Z"
        fill="#E8C0D0"
        opacity="0.7"
      />
      <BlinkingEyes uid={uid} cx={30} cy={18} gap={6} r={1.6} />
      <path
        d="M27 22 Q30 24 33 22"
        fill="none"
        stroke="#CC2244"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M17 29 Q14 54 13 75 L47 75 Q46 54 43 29 Z"
        fill="#8A0A30"
        stroke="#6A0010"
        strokeWidth="0.8"
      />
      <rect x="18" y="45" width="24" height="3" rx="1" fill="#CC2244" />
      <line
        x1="17"
        y1="33"
        x2="8"
        y2="49"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={43} pivotY={33}>
        <line
          x1="43"
          y1="33"
          x2="52"
          y2="45"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="52" cy="45" r="3.5" fill="#FFDAB9" />
      </WaveArm>
    </svg>
  );
}

function NaamanChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Water droplets (Jordan River) */}
      <ellipse cx="51" cy="32" rx="2" ry="3" fill="#7EB8E0" opacity="0.8">
        <animate
          attributeName="opacity"
          values="0.8;0.3;0.8"
          dur="1.2s"
          repeatCount="indefinite"
        />
      </ellipse>
      <ellipse cx="55" cy="38" rx="2" ry="3" fill="#7EB8E0" opacity="0.6">
        <animate
          attributeName="opacity"
          values="0.6;0.2;0.6"
          dur="1.5s"
          repeatCount="indefinite"
          begin="0.3s"
        />
      </ellipse>
      <ellipse cx="49" cy="42" rx="1.5" ry="2.5" fill="#7EB8E0" opacity="0.7">
        <animate
          attributeName="opacity"
          values="0.7;0.2;0.7"
          dur="1s"
          repeatCount="indefinite"
          begin="0.6s"
        />
      </ellipse>
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="9.5" ry="7.5" fill="#4A2800" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#8A5A3A"
        stroke="#6A3A1A"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#C0A050" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="44"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function HezekiahChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Crown */}
      <path
        d="M20 12 L22 7 L25 12 L28 6 L30 12 L32 6 L35 12 L38 7 L40 12 L40 14 L20 14 Z"
        fill="#FFD700"
        stroke="#DAA520"
        strokeWidth="0.5"
      />
      {/* Sun dial hint */}
      <circle
        cx="50"
        cy="30"
        r="6"
        fill="none"
        stroke="#DAA520"
        strokeWidth="1.5"
        opacity="0.7"
      />
      <line
        x1="50"
        y1="24"
        x2="50"
        y2="36"
        stroke="#DAA520"
        strokeWidth="1"
        opacity="0.7"
      />
      <line
        x1="44"
        y1="30"
        x2="56"
        y2="30"
        stroke="#DAA520"
        strokeWidth="1"
        opacity="0.7"
      />
      <ellipse cx="30" cy="19" rx="10" ry="11" fill="#E8C49A" />
      <ellipse cx="30" cy="13" rx="9.5" ry="7" fill="#5A3010" />
      <BlinkingEyes uid={uid} cx={30} cy={19} gap={6} r={1.7} />
      <path
        d="M27 24 Q30 26 33 24"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 31 Q13 57 12 77 L48 77 Q47 57 44 31 Z"
        fill="#1A5A9A"
        stroke="#0A3A7A"
        strokeWidth="0.8"
      />
      <rect x="17" y="46" width="26" height="3" rx="1" fill="#FFD700" />
      <line
        x1="16"
        y1="35"
        x2="7"
        y2="51"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={35}>
        <line
          x1="44"
          y1="35"
          x2="53"
          y2="47"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function JosiahChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Open scroll (Law of God) */}
      <rect
        x="46"
        y="22"
        width="12"
        height="20"
        rx="3"
        fill="#F5EED5"
        stroke="#C8A878"
        strokeWidth="1"
      />
      <line
        x1="46"
        y1="28"
        x2="58"
        y2="28"
        stroke="#C8A878"
        strokeWidth="0.6"
      />
      <line
        x1="46"
        y1="32"
        x2="58"
        y2="32"
        stroke="#C8A878"
        strokeWidth="0.6"
      />
      <line
        x1="46"
        y1="36"
        x2="58"
        y2="36"
        stroke="#C8A878"
        strokeWidth="0.6"
      />
      <path
        d="M19 11 L21 7 L24 11 L28 5 L30 11 L32 5 L36 11 L39 7 L41 11 L41 13 L19 13 Z"
        fill="#FFD700"
        stroke="#DAA520"
        strokeWidth="0.5"
      />
      <ellipse cx="30" cy="18" rx="10" ry="11" fill="#FFDAB9" />
      <ellipse cx="30" cy="12" rx="9" ry="7" fill="#3A2000" />
      <BlinkingEyes uid={uid} cx={30} cy={18} gap={6} r={1.7} />
      <path
        d="M27 23 Q30 25 33 23"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 30 Q13 56 12 76 L48 76 Q47 56 44 30 Z"
        fill="#4A7A4A"
        stroke="#2A5A2A"
        strokeWidth="0.8"
      />
      <rect x="17" y="46" width="26" height="3" rx="1" fill="#DAA520" />
      <line
        x1="16"
        y1="34"
        x2="7"
        y2="50"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={34}>
        <line
          x1="44"
          y1="34"
          x2="48"
          y2="42"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function EzekielChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Dry bones hint */}
      <line
        x1="7"
        y1="62"
        x2="15"
        y2="62"
        stroke="#D0C8B8"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="7"
        y1="66"
        x2="15"
        y2="66"
        stroke="#D0C8B8"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="11"
        y1="62"
        x2="11"
        y2="70"
        stroke="#D0C8B8"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#E8C49A" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#4A2A10" />
      <ellipse cx="30" cy="30" rx="7" ry="4.5" fill="#3A1A00" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#7A5A2A"
        stroke="#5A3A0A"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#C8A050" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="44"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function HoseaChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Heart symbol - love/covenant */}
      <path
        d="M48 28 Q48 24 52 24 Q56 24 56 28 Q56 32 52 36 Q48 32 48 28 Z"
        fill="#CC3344"
        opacity="0.7"
      />
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#E8C49A" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#6B4A20" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#C85A30"
        stroke="#A83A10"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#8B5030" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="44"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function AmosChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Shepherd staff */}
      <path
        d="M52 14 Q56 10 55 18 L53 40"
        stroke="#8B5E3C"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#C8906A" />
      <ellipse cx="30" cy="9" rx="9.5" ry="7.5" fill="#4A2808" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#A07050"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#8B7050"
        stroke="#6B5030"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#A09060" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#C8906A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="44"
          stroke="#C8906A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function MicahChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Star of Bethlehem hint */}
      <path
        d="M52 22 L53 18 L54 22 L58 21 L55 24 L56 28 L52 26 L48 28 L50 24 L47 21 Z"
        fill="#FFD700"
        opacity="0.8"
      >
        <animate
          attributeName="opacity"
          values="0.5;1;0.5"
          dur="2s"
          repeatCount="indefinite"
        />
      </path>
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#E8C49A" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#5A3A10" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#4A7050"
        stroke="#2A5030"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#8B6030" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="44"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function ZechariahOTChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Donkey/palm hint - Messiah vision */}
      <ellipse cx="49" cy="62" rx="8" ry="5" fill="#C8A050" opacity="0.6" />
      <circle cx="54" cy="58" r="4" fill="#C8A050" opacity="0.55" />
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#E8C49A" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#3A2000" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#5A3A9E"
        stroke="#3A1A7E"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#8B6030" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="44"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function MalachiChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Messenger scroll */}
      <rect
        x="47"
        y="28"
        width="11"
        height="16"
        rx="3"
        fill="#F5EED5"
        stroke="#C8A878"
        strokeWidth="1"
      />
      <line
        x1="47"
        y1="34"
        x2="58"
        y2="34"
        stroke="#C8A878"
        strokeWidth="0.6"
      />
      <line
        x1="47"
        y1="38"
        x2="58"
        y2="38"
        stroke="#C8A878"
        strokeWidth="0.6"
      />
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#E8C49A" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#4A3010" />
      <ellipse cx="30" cy="30" rx="7" ry="4.5" fill="#3A2000" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#9A6A20"
        stroke="#7A4A00"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#C8A050" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="52"
          y2="44"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

/* ── Additional New Testament characters ── */

function NicodemusChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Lantern */}
      <rect
        x="48"
        y="32"
        width="10"
        height="14"
        rx="3"
        fill="#DAA520"
        opacity="0.4"
        stroke="#B8860B"
        strokeWidth="1"
      />
      <ellipse cx="53" cy="32" rx="4" ry="3" fill="#DAA520" />
      <ellipse cx="53" cy="46" rx="4" ry="3" fill="#DAA520" />
      <ellipse cx="53" cy="39" rx="2.5" ry="4" fill="#FFD060" opacity="0.9">
        <animate
          attributeName="opacity"
          values="0.9;0.6;0.9"
          dur="1s"
          repeatCount="indefinite"
        />
      </ellipse>
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#E8C49A" />
      <ellipse cx="30" cy="9" rx="9.5" ry="7.5" fill="#3A2000" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#1A3A6A"
        stroke="#0A1A4A"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#C8A878" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="50"
          y2="44"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function SamaritanWomanChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Water jar */}
      <ellipse
        cx="50"
        cy="40"
        rx="6"
        ry="9"
        fill="#8B6A40"
        stroke="#6B4A20"
        strokeWidth="1"
      />
      <ellipse cx="50" cy="31" rx="4" ry="3" fill="#6B4A20" />
      <ellipse cx="30" cy="16" rx="9.5" ry="10" fill="#D4A878" />
      <ellipse cx="30" cy="9" rx="12" ry="8" fill="#9E6030" />
      <path
        d="M18 10 Q30 5 42 10 L43 18 Q30 22 17 18 Z"
        fill="#F0E0C0"
        opacity="0.85"
      />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.6} />
      <path
        d="M27 20 Q30 22 33 20"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M17 27 Q14 52 13 74 L47 74 Q46 52 43 27 Z"
        fill="#B87040"
        stroke="#906030"
        strokeWidth="0.8"
      />
      <line
        x1="17"
        y1="31"
        x2="8"
        y2="47"
        stroke="#D4A878"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={43} pivotY={31}>
        <line
          x1="43"
          y1="31"
          x2="52"
          y2="43"
          stroke="#D4A878"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="52" cy="43" r="3.5" fill="#D4A878" />
      </WaveArm>
    </svg>
  );
}

function SimeonChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Baby Jesus in arms (simplified) */}
      <ellipse cx="13" cy="46" rx="6" ry="5" fill="#F5EED5" opacity="0.9" />
      <circle cx="13" cy="40" r="4" fill="#FFDAB9" />
      {/* Glowing halo on baby */}
      <circle
        cx="13"
        cy="40"
        r="5.5"
        fill="none"
        stroke="#FFD700"
        strokeWidth="1"
      >
        <animate
          attributeName="opacity"
          values="0.4;1;0.4"
          dur="2s"
          repeatCount="indefinite"
        />
      </circle>
      <ellipse cx="30" cy="17" rx="10" ry="11" fill="#D4A878" />
      <ellipse cx="30" cy="10" rx="9.5" ry="8" fill="#C0B8A0" />
      {/* White hair */}
      <ellipse cx="30" cy="30" rx="8" ry="6" fill="#EEE8E0" />
      <BlinkingEyes uid={uid} cx={30} cy={17} gap={6} r={1.6} />
      <path
        d="M27 22 Q30 24 33 22"
        fill="none"
        stroke="#A08060"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M15 30 Q12 56 11 76 L49 76 Q48 56 45 30 Z"
        fill="#C0A878"
        stroke="#A08858"
        strokeWidth="0.8"
      />
      <rect x="16" y="46" width="28" height="3" rx="1" fill="#A08858" />
      <line
        x1="15"
        y1="34"
        x2="15"
        y2="48"
        stroke="#D4A878"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={45} pivotY={34}>
        <line
          x1="45"
          y1="34"
          x2="54"
          y2="46"
          stroke="#D4A878"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function AnnaProphetessChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="17" rx="9.5" ry="10" fill="#D4A878" />
      <ellipse cx="30" cy="10" rx="11" ry="8" fill="#E8E0C8" />
      <path
        d="M19 11 Q30 6 41 11 L42 19 Q30 23 18 19 Z"
        fill="#F0EDE8"
        opacity="0.9"
      />
      {/* White hair */}
      <ellipse cx="30" cy="30" rx="8" ry="5.5" fill="#F0EDE8" />
      <BlinkingEyes uid={uid} cx={30} cy={17} gap={6} r={1.5} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#A08060"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Temple lamp */}
      <ellipse cx="8" cy="44" rx="5" ry="3.5" fill="#DAA520" opacity="0.8" />
      <path
        d="M8 40 Q9 34 8 30"
        stroke="#FF8000"
        strokeWidth="1.5"
        strokeLinecap="round"
      >
        <animate
          attributeName="opacity"
          values="1;0.5;1"
          dur="0.8s"
          repeatCount="indefinite"
        />
      </path>
      <path
        d="M16 29 Q13 55 12 75 L48 75 Q47 55 44 29 Z"
        fill="#6A4A7A"
        stroke="#4A2A5A"
        strokeWidth="0.8"
      />
      <line
        x1="16"
        y1="33"
        x2="9"
        y2="49"
        stroke="#D4A878"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={33}>
        <line
          x1="44"
          y1="33"
          x2="53"
          y2="45"
          stroke="#D4A878"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="53" cy="45" r="3.5" fill="#D4A878" />
      </WaveArm>
    </svg>
  );
}

function ElizabethChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="16" rx="9.5" ry="10" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="11" ry="8" fill="#6B3A50" />
      <path
        d="M19 10 Q30 5 41 10 L42 18 Q30 22 18 18 Z"
        fill="#F0EAE0"
        opacity="0.9"
      />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.6} />
      <path
        d="M27 20 Q30 22 33 20"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Round belly hint */}
      <path
        d="M15 28 Q10 52 10 74 L50 74 Q50 52 45 28 Z"
        fill="#7A5060"
        stroke="#5A3040"
        strokeWidth="0.8"
      />
      <ellipse cx="30" cy="52" rx="14" ry="12" fill="#8A6070" opacity="0.6" />
      <line
        x1="15"
        y1="32"
        x2="6"
        y2="48"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={45} pivotY={32}>
        <line
          x1="45"
          y1="32"
          x2="54"
          y2="44"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="54" cy="44" r="3.5" fill="#FFDAB9" />
      </WaveArm>
    </svg>
  );
}

function ZechariahNTChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Writing tablet - mute then wrote the name */}
      <rect
        x="46"
        y="32"
        width="12"
        height="10"
        rx="2"
        fill="#D4C8A0"
        stroke="#A0906A"
        strokeWidth="1"
      />
      <line
        x1="48"
        y1="36"
        x2="56"
        y2="36"
        stroke="#8B6030"
        strokeWidth="0.8"
      />
      <line
        x1="48"
        y1="39"
        x2="56"
        y2="39"
        stroke="#8B6030"
        strokeWidth="0.8"
      />
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#E8C49A" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#5A3010" />
      <ellipse cx="30" cy="30" rx="7" ry="4.5" fill="#4A2000" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      {/* Surprised/silent expression */}
      <ellipse
        cx="30"
        cy="22"
        rx="2.5"
        ry="1.5"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#3A6A3A"
        stroke="#1A4A1A"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#C8A050" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="50"
          y2="42"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function MaryBethanyChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Alabaster perfume jar */}
      <ellipse
        cx="50"
        cy="44"
        rx="5"
        ry="8"
        fill="#F0E8D8"
        stroke="#C8B898"
        strokeWidth="1"
      />
      <ellipse cx="50" cy="36" rx="3" ry="2.5" fill="#C8B898" />
      {/* Perfume drops */}
      <ellipse cx="46" cy="50" rx="1.5" ry="2" fill="#C8A0D0" opacity="0.7">
        <animate
          attributeName="opacity"
          values="0.7;0.2;0.7"
          dur="1.4s"
          repeatCount="indefinite"
        />
      </ellipse>
      <ellipse cx="30" cy="16" rx="9.5" ry="10" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="12" ry="8" fill="#5A2A10" />
      <path
        d="M18 10 Q30 5 42 10 L43 18 Q30 22 17 18 Z"
        fill="#F0E8D0"
        opacity="0.9"
      />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.6} />
      <path
        d="M27 20 Q30 22 33 20"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M17 27 Q14 52 13 74 L47 74 Q46 52 43 27 Z"
        fill="#7A5A9E"
        stroke="#5A3A7E"
        strokeWidth="0.8"
      />
      <line
        x1="17"
        y1="31"
        x2="8"
        y2="47"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={43} pivotY={31}>
        <line
          x1="43"
          y1="31"
          x2="52"
          y2="43"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="52" cy="43" r="3.5" fill="#FFDAB9" />
      </WaveArm>
    </svg>
  );
}

function HerodGreatChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Large ornate crown */}
      <path
        d="M17 11 L19 5 L23 11 L27 4 L30 11 L33 4 L37 11 L41 5 L43 11 L43 14 L17 14 Z"
        fill="#CC8800"
        stroke="#AA6600"
        strokeWidth="0.5"
      />
      <circle cx="30" cy="7" r="2.5" fill="#CC0000" />
      <circle cx="22" cy="8" r="2" fill="#00AACC" />
      <circle cx="38" cy="8" r="2" fill="#00CC44" />
      <ellipse cx="30" cy="19" rx="10" ry="11" fill="#D4A070" />
      <ellipse cx="30" cy="13" rx="9.5" ry="7" fill="#4A2800" />
      <BlinkingEyes uid={uid} cx={30} cy={19} gap={6} r={1.7} />
      {/* Stern expression */}
      <path
        d="M27 24 Q30 23 33 24"
        fill="none"
        stroke="#A07050"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 31 Q13 57 12 77 L48 77 Q47 57 44 31 Z"
        fill="#6A3010"
        stroke="#4A1000"
        strokeWidth="0.8"
      />
      <rect x="17" y="47" width="26" height="3" rx="1" fill="#CC8800" />
      <line
        x1="16"
        y1="35"
        x2="7"
        y2="51"
        stroke="#D4A070"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={35}>
        <line
          x1="44"
          y1="35"
          x2="53"
          y2="47"
          stroke="#D4A070"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function PontiusPilateChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Washing basin (washed hands) */}
      <ellipse
        cx="50"
        cy="50"
        rx="7"
        ry="4"
        fill="#D0E8F0"
        stroke="#A0C0D0"
        strokeWidth="1"
      />
      <ellipse cx="50" cy="50" rx="5" ry="2.5" fill="#B0D0E8" opacity="0.7" />
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#E8D0C0" />
      <ellipse cx="30" cy="9" rx="9.5" ry="7.5" fill="#6A5030" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#A09080"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Roman toga */}
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#D0C8B8"
        stroke="#B0A898"
        strokeWidth="0.8"
      />
      <path
        d="M18 28 Q14 45 15 65"
        stroke="#A09080"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.6"
      />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#E8D0C0"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="44"
          stroke="#E8D0C0"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function CaiaphasChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* High priest turban */}
      <ellipse cx="30" cy="10" rx="12" ry="9" fill="#F0E8D0" />
      <ellipse cx="30" cy="7" rx="10" ry="6" fill="#E8DCC0" />
      <rect x="22" y="5" width="16" height="4" rx="1" fill="#DAA520" />
      <ellipse cx="30" cy="16" rx="9.5" ry="10" fill="#E8C49A" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      {/* Calculating expression */}
      <path
        d="M27 21 Q30 22 33 21"
        fill="none"
        stroke="#A08060"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#3A1A6A"
        stroke="#1A005A"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#DAA520" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="44"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function BarabbasChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Broken chains */}
      <path
        d="M8 38 Q6 42 9 44 Q12 46 13 42"
        fill="none"
        stroke="#A0A0A0"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M13 42 L18 44"
        stroke="#A0A0A0"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#D4906A" />
      <ellipse cx="30" cy="9" rx="9.5" ry="7.5" fill="#4A1800" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#4A3A2A"
        stroke="#2A1A0A"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#8B6030" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#D4906A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="44"
          stroke="#D4906A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function TimothyChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Small letter scroll */}
      <rect
        x="47"
        y="32"
        width="11"
        height="14"
        rx="2"
        fill="#F5EED5"
        stroke="#C8A878"
        strokeWidth="1"
      />
      <line
        x1="47"
        y1="37"
        x2="58"
        y2="37"
        stroke="#C8A878"
        strokeWidth="0.6"
      />
      <line
        x1="47"
        y1="41"
        x2="58"
        y2="41"
        stroke="#C8A878"
        strokeWidth="0.6"
      />
      <ellipse cx="47" cy="39" rx="2" ry="7" fill="#C8A878" opacity="0.6" />
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#4A2A10" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#2A5A8A"
        stroke="#0A3A6A"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#8B6030" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="50"
          y2="44"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function TitusChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#E8C49A" />
      <ellipse cx="30" cy="9" rx="9.5" ry="7.5" fill="#5A3A10" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#3A6A9A"
        stroke="#1A4A7A"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#8B6030" />
      {/* Crete island hint */}
      <path
        d="M4 70 Q15 64 30 66 Q45 64 56 70"
        fill="none"
        stroke="#7EB8E0"
        strokeWidth="2"
        opacity="0.6"
        strokeLinecap="round"
      />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#E8C49A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="44"
          stroke="#E8C49A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function PriscillaChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Needle and thread hint */}
      <line
        x1="48"
        y1="28"
        x2="56"
        y2="46"
        stroke="#C0C0C0"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle
        cx="56"
        cy="46"
        r="2"
        fill="none"
        stroke="#C0C0C0"
        strokeWidth="1.2"
      />
      <path
        d="M50 30 Q54 36 54 42"
        fill="none"
        stroke="#CC3388"
        strokeWidth="1"
        strokeDasharray="2,2"
      />
      <ellipse cx="30" cy="16" rx="9.5" ry="10" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="12" ry="8" fill="#8B4030" />
      <path
        d="M18 10 Q30 5 42 10 L43 18 Q30 22 17 18 Z"
        fill="#F0E8D0"
        opacity="0.9"
      />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.6} />
      <path
        d="M27 20 Q30 22 33 20"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M17 27 Q14 52 13 74 L47 74 Q46 52 43 27 Z"
        fill="#4A6A9A"
        stroke="#2A4A7A"
        strokeWidth="0.8"
      />
      <line
        x1="17"
        y1="31"
        x2="8"
        y2="47"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={43} pivotY={31}>
        <line
          x1="43"
          y1="31"
          x2="52"
          y2="43"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="52" cy="43" r="3.5" fill="#FFDAB9" />
      </WaveArm>
    </svg>
  );
}

function ApollosChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Open speaking scroll */}
      <rect
        x="46"
        y="24"
        width="12"
        height="18"
        rx="3"
        fill="#F5EED5"
        stroke="#C8A878"
        strokeWidth="1"
      />
      <line
        x1="46"
        y1="30"
        x2="58"
        y2="30"
        stroke="#C8A878"
        strokeWidth="0.6"
      />
      <line
        x1="46"
        y1="34"
        x2="58"
        y2="34"
        stroke="#C8A878"
        strokeWidth="0.6"
      />
      <line
        x1="46"
        y1="38"
        x2="58"
        y2="38"
        stroke="#C8A878"
        strokeWidth="0.6"
      />
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#D4A878" />
      <ellipse cx="30" cy="9" rx="9.5" ry="7.5" fill="#2A1800" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#3A7A7A"
        stroke="#1A5A5A"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#C8A050" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#D4A878"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="52"
          y2="40"
          stroke="#D4A878"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

function SilasChibi({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" width="52" height="70">
      {/* Broken chains */}
      <path
        d="M8 36 Q6 39 8 42 Q10 44 13 42"
        fill="none"
        stroke="#A0A0A0"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M13 40 L16 38"
        stroke="#A0A0A0"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle
        cx="16"
        cy="37"
        r="2"
        fill="none"
        stroke="#A0A0A0"
        strokeWidth="2"
      />
      <ellipse cx="30" cy="16" rx="10" ry="11" fill="#FFDAB9" />
      <ellipse cx="30" cy="9" rx="9" ry="7" fill="#3A2000" />
      <BlinkingEyes uid={uid} cx={30} cy={16} gap={6} r={1.7} />
      <path
        d="M27 21 Q30 23 33 21"
        fill="none"
        stroke="#C1845A"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M16 28 Q13 54 12 74 L48 74 Q47 54 44 28 Z"
        fill="#5A4A8A"
        stroke="#3A2A6A"
        strokeWidth="0.8"
      />
      <rect x="17" y="43" width="26" height="3" rx="1" fill="#8B6030" />
      <line
        x1="16"
        y1="32"
        x2="7"
        y2="48"
        stroke="#FFDAB9"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <WaveArm pivotX={44} pivotY={32}>
        <line
          x1="44"
          y1="32"
          x2="53"
          y2="44"
          stroke="#FFDAB9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </WaveArm>
    </svg>
  );
}

/* ──────────────────────────────────────────────────────────────
   Character data
   ──────────────────────────────────────────────────────────────  */

type Testament = "Old" | "New";

interface BibleCharacter {
  id: string;
  name: string;
  role: string;
  description: string;
  testament: Testament;
  renderChibi: (uid: string) => React.ReactNode;
}

const BIBLE_CHARACTERS: BibleCharacter[] = [
  // ── Old Testament ──
  {
    id: "adam",
    name: "Adam",
    role: "Patriarch",
    description:
      "The first man, formed from dust, who walked with God in Eden before the fall.",
    testament: "Old",
    renderChibi: (uid) => <AdamChibi uid={uid} />,
  },
  {
    id: "eve",
    name: "Eve",
    role: "Matriarch",
    description:
      "The first woman, mother of all living, whose curiosity changed the course of humanity.",
    testament: "Old",
    renderChibi: (uid) => <EveChibi uid={uid} />,
  },
  {
    id: "noah",
    name: "Noah",
    role: "Patriarch",
    description:
      "The righteous man who built the ark and preserved life through God's great flood.",
    testament: "Old",
    renderChibi: (uid) => <NoahChibi uid={uid} />,
  },
  {
    id: "abraham",
    name: "Abraham",
    role: "Patriarch",
    description:
      "The father of faith who left his homeland trusting God's promise of a great nation.",
    testament: "Old",
    renderChibi: (uid) => <AbrahamChibi uid={uid} />,
  },
  {
    id: "sarah",
    name: "Sarah",
    role: "Matriarch",
    description:
      "Abraham's wife who laughed at God's promise and then bore Isaac in her old age.",
    testament: "Old",
    renderChibi: (uid) => <SarahChibi uid={uid} />,
  },
  {
    id: "isaac",
    name: "Isaac",
    role: "Patriarch",
    description:
      "The miracle child of promise through whom God's covenant with Abraham continued.",
    testament: "Old",
    renderChibi: (uid) => <IsaacChibi uid={uid} />,
  },
  {
    id: "jacob",
    name: "Jacob",
    role: "Patriarch",
    description:
      "The wrestler with God who became Israel, father of the twelve tribes.",
    testament: "Old",
    renderChibi: (uid) => <JacobChibi uid={uid} />,
  },
  {
    id: "joseph-ot",
    name: "Joseph",
    role: "Patriarch",
    description:
      "The dreamer sold into slavery who rose to save Egypt and forgive his brothers.",
    testament: "Old",
    renderChibi: (uid) => <JosephChibi uid={uid} />,
  },
  {
    id: "moses",
    name: "Moses",
    role: "Prophet / Lawgiver",
    description:
      "The deliverer who led Israel out of Egypt and received God's law on Mount Sinai.",
    testament: "Old",
    renderChibi: (uid) => <MosesChibi uid={uid} />,
  },
  {
    id: "miriam",
    name: "Miriam",
    role: "Prophetess",
    description:
      "Moses' sister, prophetess and worship leader who led Israel in songs of victory.",
    testament: "Old",
    renderChibi: (uid) => <MiriamChibi uid={uid} />,
  },
  {
    id: "joshua",
    name: "Joshua",
    role: "Military Leader",
    description:
      "The bold warrior who led Israel into the Promised Land after Moses' death.",
    testament: "Old",
    renderChibi: (uid) => <JoshuaChibi uid={uid} />,
  },
  {
    id: "deborah",
    name: "Deborah",
    role: "Judge / Prophetess",
    description:
      "Israel's only female judge, a prophetess and warrior who led Israel to victory.",
    testament: "Old",
    renderChibi: (uid) => <DeborahChibi uid={uid} />,
  },
  {
    id: "gideon",
    name: "Gideon",
    role: "Judge",
    description:
      "A fearful farmer called by God who defeated the Midianites with just 300 men.",
    testament: "Old",
    renderChibi: (uid) => <GideonChibi uid={uid} />,
  },
  {
    id: "samson",
    name: "Samson",
    role: "Judge",
    description:
      "The mighty Nazirite judge whose supernatural strength came from his uncut hair.",
    testament: "Old",
    renderChibi: (uid) => <SamsonChibi uid={uid} />,
  },
  {
    id: "ruth",
    name: "Ruth",
    role: "Faithful Foreigner",
    description:
      "A loyal Moabite widow whose devotion to Naomi made her an ancestor of King David.",
    testament: "Old",
    renderChibi: (uid) => <RuthChibi uid={uid} />,
  },
  {
    id: "samuel",
    name: "Samuel",
    role: "Prophet / Judge",
    description:
      "The last judge of Israel who anointed both Saul and David as kings.",
    testament: "Old",
    renderChibi: (uid) => <SamuelChibi uid={uid} />,
  },
  {
    id: "saul",
    name: "Saul",
    role: "King",
    description:
      "Israel's first king, tall and anointed, whose disobedience cost him the throne.",
    testament: "Old",
    renderChibi: (uid) => <SaulChibi uid={uid} />,
  },
  {
    id: "david",
    name: "David",
    role: "King / Psalmist",
    description:
      "The shepherd-king, a man after God's own heart, who slew Goliath and wrote the Psalms.",
    testament: "Old",
    renderChibi: (uid) => <DavidChibi uid={uid} />,
  },
  {
    id: "solomon",
    name: "Solomon",
    role: "King / Wise Man",
    description:
      "David's son, the wisest man who ever lived, who built God's glorious Temple.",
    testament: "Old",
    renderChibi: (uid) => <SolomonChibi uid={uid} />,
  },
  {
    id: "elijah",
    name: "Elijah",
    role: "Prophet",
    description:
      "The fiery prophet who called down fire from heaven and was taken up in a chariot.",
    testament: "Old",
    renderChibi: (uid) => <ElijahChibi uid={uid} />,
  },
  {
    id: "elisha",
    name: "Elisha",
    role: "Prophet",
    description:
      "Elijah's successor whose ministry was marked by twice as many recorded miracles.",
    testament: "Old",
    renderChibi: (uid) => <ElishaChibi uid={uid} />,
  },
  {
    id: "isaiah",
    name: "Isaiah",
    role: "Prophet",
    description:
      "The prince of prophets who foretold the virgin birth and suffering servant 700 years early.",
    testament: "Old",
    renderChibi: (uid) => <IsaiahChibi uid={uid} />,
  },
  {
    id: "jeremiah",
    name: "Jeremiah",
    role: "Prophet",
    description:
      "The weeping prophet who faithfully delivered God's warnings even through heartbreak.",
    testament: "Old",
    renderChibi: (uid) => <JeremiahChibi uid={uid} />,
  },
  {
    id: "daniel",
    name: "Daniel",
    role: "Prophet",
    description:
      "The faithful exile who survived the lion's den and interpreted the dreams of kings.",
    testament: "Old",
    renderChibi: (uid) => <DanielChibi uid={uid} />,
  },
  {
    id: "jonah",
    name: "Jonah",
    role: "Prophet",
    description:
      "The reluctant prophet swallowed by a great fish for fleeing God's call to Nineveh.",
    testament: "Old",
    renderChibi: (uid) => <JonahChibi uid={uid} />,
  },
  {
    id: "esther",
    name: "Esther",
    role: "Queen",
    description:
      "The brave queen who risked her life to save the Jewish people from genocide.",
    testament: "Old",
    renderChibi: (uid) => <EstherChibi uid={uid} />,
  },
  {
    id: "job",
    name: "Job",
    role: "Righteous Sufferer",
    description:
      "The patient sufferer who clung to God through devastating loss and was doubly restored.",
    testament: "Old",
    renderChibi: (uid) => <JobChibi uid={uid} />,
  },
  {
    id: "nehemiah",
    name: "Nehemiah",
    role: "Governor / Builder",
    description:
      "The cupbearer who returned to rebuild Jerusalem's broken walls in 52 days.",
    testament: "Old",
    renderChibi: (uid) => <NehemiahChibi uid={uid} />,
  },
  {
    id: "ezra",
    name: "Ezra",
    role: "Priest / Scribe",
    description:
      "The scribe-priest who led returning exiles and restored the reading of God's law.",
    testament: "Old",
    renderChibi: (uid) => <EzraChibi uid={uid} />,
  },

  // ── Additional Old Testament ──
  {
    id: "cain",
    name: "Cain",
    role: "First Murderer",
    description:
      "Adam's firstborn son who killed his brother Abel out of jealousy and was marked by God.",
    testament: "Old",
    renderChibi: (uid) => <CainChibi uid={uid} />,
  },
  {
    id: "abel",
    name: "Abel",
    role: "Righteous Shepherd",
    description:
      "Adam's second son, a righteous shepherd whose blood cried out to God after his murder.",
    testament: "Old",
    renderChibi: (uid) => <AbelChibi uid={uid} />,
  },
  {
    id: "enoch",
    name: "Enoch",
    role: "Patriarch",
    description:
      "The man who walked so closely with God that he was taken to heaven without dying.",
    testament: "Old",
    renderChibi: (uid) => <EnochChibi uid={uid} />,
  },
  {
    id: "methuselah",
    name: "Methuselah",
    role: "Patriarch",
    description:
      "The oldest man in recorded history, who lived 969 years and was Noah's grandfather.",
    testament: "Old",
    renderChibi: (uid) => <MethuselahChibi uid={uid} />,
  },
  {
    id: "lot",
    name: "Lot",
    role: "Patriarch",
    description:
      "Abraham's nephew who escaped the destruction of Sodom but whose wife turned to a pillar of salt.",
    testament: "Old",
    renderChibi: (uid) => <LotChibi uid={uid} />,
  },
  {
    id: "rebekah",
    name: "Rebekah",
    role: "Matriarch",
    description:
      "Isaac's wife, a woman of great initiative who ensured God's blessing fell on Jacob.",
    testament: "Old",
    renderChibi: (uid) => <RebekahChibi uid={uid} />,
  },
  {
    id: "rachel",
    name: "Rachel",
    role: "Matriarch",
    description:
      "Jacob's beloved wife, mother of Joseph and Benjamin, who died giving birth on the road.",
    testament: "Old",
    renderChibi: (uid) => <RachelChibi uid={uid} />,
  },
  {
    id: "leah",
    name: "Leah",
    role: "Matriarch",
    description:
      "Jacob's first wife, unloved by her husband but greatly blessed by God with many sons.",
    testament: "Old",
    renderChibi: (uid) => <LeahChibi uid={uid} />,
  },
  {
    id: "benjamin",
    name: "Benjamin",
    role: "Patriarch",
    description:
      "The youngest of Jacob's twelve sons, beloved by his father and favored by Joseph in Egypt.",
    testament: "Old",
    renderChibi: (uid) => <BenjaminChibi uid={uid} />,
  },
  {
    id: "levi",
    name: "Levi",
    role: "Patriarch",
    description:
      "Jacob's third son whose priestly descendants served in the Tabernacle and Temple.",
    testament: "Old",
    renderChibi: (uid) => <LeviChibi uid={uid} />,
  },
  {
    id: "judah",
    name: "Judah",
    role: "Patriarch",
    description:
      "Jacob's fourth son from whom the royal line of David and the Messiah descended.",
    testament: "Old",
    renderChibi: (uid) => <JudahChibi uid={uid} />,
  },
  {
    id: "caleb",
    name: "Caleb",
    role: "Military Leader",
    description:
      "The fearless spy who, alongside Joshua, gave a faithful report and entered the Promised Land.",
    testament: "Old",
    renderChibi: (uid) => <CalebChibi uid={uid} />,
  },
  {
    id: "boaz",
    name: "Boaz",
    role: "Kinsman-Redeemer",
    description:
      "The wealthy kinsman-redeemer who married Ruth and became the great-grandfather of David.",
    testament: "Old",
    renderChibi: (uid) => <BoazChibi uid={uid} />,
  },
  {
    id: "hannah",
    name: "Hannah",
    role: "Faithful Mother",
    description:
      "Samuel's mother who prayed with such passion that Eli mistook her for drunk, and God opened her womb.",
    testament: "Old",
    renderChibi: (uid) => <HannahChibi uid={uid} />,
  },
  {
    id: "jonathan",
    name: "Jonathan",
    role: "Prince / Warrior",
    description:
      "Saul's son and David's most faithful friend, who loved him as his own soul.",
    testament: "Old",
    renderChibi: (uid) => <JonathanChibi uid={uid} />,
  },
  {
    id: "bathsheba",
    name: "Bathsheba",
    role: "Queen",
    description:
      "The woman David sinfully took as his wife who later became the mother of King Solomon.",
    testament: "Old",
    renderChibi: (uid) => <BathshebaChibi uid={uid} />,
  },
  {
    id: "abigail",
    name: "Abigail",
    role: "Wise Woman",
    description:
      "The wise and beautiful woman who prevented David from bloodshed and later became his wife.",
    testament: "Old",
    renderChibi: (uid) => <AbigailChibi uid={uid} />,
  },
  {
    id: "nathan",
    name: "Nathan",
    role: "Prophet",
    description:
      "The prophet who boldly confronted King David about his sin with the parable of a stolen lamb.",
    testament: "Old",
    renderChibi: (uid) => <NathanChibi uid={uid} />,
  },
  {
    id: "jeroboam",
    name: "Jeroboam",
    role: "King",
    description:
      "Israel's first king after the kingdom divided, who led the northern tribes into idolatry.",
    testament: "Old",
    renderChibi: (uid) => <JeroboamChibi uid={uid} />,
  },
  {
    id: "ahab",
    name: "Ahab",
    role: "King",
    description:
      "The wicked king of Israel who married Jezebel and filled the land with Baal worship.",
    testament: "Old",
    renderChibi: (uid) => <AhabChibi uid={uid} />,
  },
  {
    id: "jezebel",
    name: "Jezebel",
    role: "Queen",
    description:
      "Ahab's ruthless Phoenician queen who murdered prophets and pursued Elijah relentlessly.",
    testament: "Old",
    renderChibi: (uid) => <JezebelChibi uid={uid} />,
  },
  {
    id: "naaman",
    name: "Naaman",
    role: "Commander / Leper",
    description:
      "The Syrian military commander cured of leprosy by washing seven times in the Jordan River.",
    testament: "Old",
    renderChibi: (uid) => <NaamanChibi uid={uid} />,
  },
  {
    id: "hezekiah",
    name: "Hezekiah",
    role: "King",
    description:
      "The godly king of Judah who prayed for healing, was given 15 extra years, and trusted God against Assyria.",
    testament: "Old",
    renderChibi: (uid) => <HezekiahChibi uid={uid} />,
  },
  {
    id: "josiah",
    name: "Josiah",
    role: "King",
    description:
      "The boy king who discovered the lost Book of the Law and led Judah's greatest revival.",
    testament: "Old",
    renderChibi: (uid) => <JosiahChibi uid={uid} />,
  },
  {
    id: "ezekiel",
    name: "Ezekiel",
    role: "Prophet",
    description:
      "The visionary prophet who described the valley of dry bones and God's glory departing the Temple.",
    testament: "Old",
    renderChibi: (uid) => <EzekielChibi uid={uid} />,
  },
  {
    id: "hosea",
    name: "Hosea",
    role: "Prophet",
    description:
      "The prophet commanded by God to marry an unfaithful woman to illustrate Israel's unfaithfulness.",
    testament: "Old",
    renderChibi: (uid) => <HoseaChibi uid={uid} />,
  },
  {
    id: "amos",
    name: "Amos",
    role: "Prophet",
    description:
      "The shepherd-prophet from Tekoa who boldly proclaimed justice for the poor in Israel.",
    testament: "Old",
    renderChibi: (uid) => <AmosChibi uid={uid} />,
  },
  {
    id: "micah",
    name: "Micah",
    role: "Prophet",
    description:
      "The prophet who foretold that the Messiah would be born in Bethlehem of Judah.",
    testament: "Old",
    renderChibi: (uid) => <MicahChibi uid={uid} />,
  },
  {
    id: "zechariah-ot",
    name: "Zechariah (Prophet)",
    role: "Prophet",
    description:
      "The post-exile prophet whose vivid visions of a coming King riding on a donkey pointed to Christ.",
    testament: "Old",
    renderChibi: (uid) => <ZechariahOTChibi uid={uid} />,
  },
  {
    id: "malachi",
    name: "Malachi",
    role: "Prophet",
    description:
      "The last Old Testament prophet who called Israel to return to God before the coming of John the Baptist.",
    testament: "Old",
    renderChibi: (uid) => <MalachiChibi uid={uid} />,
  },

  // ── New Testament ──
  {
    id: "jesus",
    name: "Jesus",
    role: "Son of God / Savior",
    description:
      "The Son of God, Savior of the world, who died on the cross and rose on the third day.",
    testament: "New",
    renderChibi: (uid) => <JesusChibi uid={uid} />,
  },
  {
    id: "mary-mother",
    name: "Mary (Mother of Jesus)",
    role: "Mother of Jesus",
    description:
      "The humble virgin chosen by God to bear the Savior of the world.",
    testament: "New",
    renderChibi: (uid) => <MaryChibi uid={uid} />,
  },
  {
    id: "joseph-nt",
    name: "Joseph (husband of Mary)",
    role: "Carpenter / Guardian",
    description:
      "The righteous carpenter who protected and raised the child Jesus.",
    testament: "New",
    renderChibi: (uid) => <JosephHusbandChibi uid={uid} />,
  },
  {
    id: "john-baptist",
    name: "John the Baptist",
    role: "Prophet / Forerunner",
    description:
      "The voice in the wilderness who prepared the way for Jesus and baptized Him in the Jordan.",
    testament: "New",
    renderChibi: (uid) => <JohnBaptistChibi uid={uid} />,
  },
  {
    id: "mary-magdalene",
    name: "Mary Magdalene",
    role: "Faithful Follower",
    description:
      "The woman freed from seven demons who became the first witness of the Resurrection.",
    testament: "New",
    renderChibi: (uid) => <MaryMagdaleneChibi uid={uid} />,
  },
  {
    id: "martha",
    name: "Martha",
    role: "Faithful Follower",
    description:
      "The diligent hostess who confessed Jesus as the Son of God and saw her brother raised from the dead.",
    testament: "New",
    renderChibi: (uid) => <MarthaChibi uid={uid} />,
  },
  {
    id: "lazarus",
    name: "Lazarus",
    role: "Friend of Jesus",
    description:
      "The beloved friend of Jesus who was raised from the dead after four days in the tomb.",
    testament: "New",
    renderChibi: (uid) => <LazarusChibi uid={uid} />,
  },
  {
    id: "zacchaeus",
    name: "Zacchaeus",
    role: "Tax Collector",
    description:
      "The short tax collector who climbed a sycamore tree and found salvation in one afternoon.",
    testament: "New",
    renderChibi: (uid) => <ZacchaesChibi uid={uid} />,
  },
  {
    id: "paul",
    name: "Paul",
    role: "Apostle",
    description:
      "The persecutor turned apostle whose missionary journeys and letters shaped the church.",
    testament: "New",
    renderChibi: (uid) => <PaulChibi uid={uid} />,
  },
  {
    id: "stephen",
    name: "Stephen",
    role: "Deacon / Martyr",
    description:
      "The first Christian martyr who saw heaven open as he was stoned for his faith.",
    testament: "New",
    renderChibi: (uid) => <StephenChibi uid={uid} />,
  },
  {
    id: "lydia",
    name: "Lydia",
    role: "Merchant / Believer",
    description:
      "The first recorded European convert, a purple-cloth merchant whose household was baptized.",
    testament: "New",
    renderChibi: (uid) => <LydiaChibi uid={uid} />,
  },
  {
    id: "barnabas",
    name: "Barnabas",
    role: "Apostle / Encourager",
    description:
      "The encourager who championed Paul and brought him into the Jerusalem church.",
    testament: "New",
    renderChibi: (uid) => <BarnabasChibi uid={uid} />,
  },

  // ── 12 Disciples ──
  {
    id: "peter",
    name: "Peter",
    role: "Disciple / Apostle",
    description:
      "The bold fisherman who walked on water, denied Jesus three times, and led the early church.",
    testament: "New",
    renderChibi: (uid) => (
      <DiscipleGenericChibi uid={uid} color="#4A7FA5" accessory="key" />
    ),
  },
  {
    id: "andrew",
    name: "Andrew",
    role: "Disciple / Apostle",
    description:
      "Peter's brother and the first disciple called, who brought others to Jesus.",
    testament: "New",
    renderChibi: (uid) => (
      <DiscipleGenericChibi uid={uid} color="#6A9E5A" accessory="fish" />
    ),
  },
  {
    id: "james-zebedee",
    name: "James (son of Zebedee)",
    role: "Disciple / Apostle",
    description:
      "The first apostle martyred, a Son of Thunder who witnessed the Transfiguration.",
    testament: "New",
    renderChibi: (uid) => (
      <DiscipleGenericChibi uid={uid} color="#8B5E3C" accessory="sword" />
    ),
  },
  {
    id: "john-apostle",
    name: "John (Apostle)",
    role: "Disciple / Apostle",
    description:
      "The beloved disciple who leaned on Jesus at the Last Supper and wrote Revelation.",
    testament: "New",
    renderChibi: (uid) => (
      <DiscipleGenericChibi uid={uid} color="#7B4F9E" accessory="scroll" />
    ),
  },
  {
    id: "philip",
    name: "Philip",
    role: "Disciple / Apostle",
    description:
      "The practical disciple who asked Jesus to show them the Father at the Last Supper.",
    testament: "New",
    renderChibi: (uid) => <DiscipleGenericChibi uid={uid} color="#C8780A" />,
  },
  {
    id: "bartholomew",
    name: "Bartholomew",
    role: "Disciple / Apostle",
    description:
      "The guileless disciple whom Jesus called 'a true Israelite in whom there is no deceit.'",
    testament: "New",
    renderChibi: (uid) => <DiscipleGenericChibi uid={uid} color="#2E6E5A" />,
  },
  {
    id: "matthew",
    name: "Matthew",
    role: "Disciple / Tax Collector",
    description:
      "The tax collector turned apostle who wrote the first Gospel for a Jewish audience.",
    testament: "New",
    renderChibi: (uid) => (
      <DiscipleGenericChibi uid={uid} color="#5A5A9E" accessory="bag" />
    ),
  },
  {
    id: "thomas",
    name: "Thomas",
    role: "Disciple / Apostle",
    description:
      "The doubting disciple who demanded proof of the Resurrection, then declared 'My Lord and my God.'",
    testament: "New",
    renderChibi: (uid) => <DiscipleGenericChibi uid={uid} color="#9E5A2E" />,
  },
  {
    id: "james-alphaeus",
    name: "James (son of Alphaeus)",
    role: "Disciple / Apostle",
    description:
      "The lesser-known apostle who faithfully served without great recorded deeds.",
    testament: "New",
    renderChibi: (uid) => <DiscipleGenericChibi uid={uid} color="#5A8E2E" />,
  },
  {
    id: "thaddaeus",
    name: "Thaddaeus",
    role: "Disciple / Apostle",
    description:
      "The apostle who asked Jesus why He only revealed Himself to believers, not to the world.",
    testament: "New",
    renderChibi: (uid) => <DiscipleGenericChibi uid={uid} color="#9E3A5A" />,
  },
  {
    id: "simon-zealot",
    name: "Simon the Zealot",
    role: "Disciple / Apostle",
    description:
      "The former political revolutionary who found a greater cause in following Jesus.",
    testament: "New",
    renderChibi: (uid) => <DiscipleGenericChibi uid={uid} color="#2E7A9E" />,
  },
  {
    id: "judas",
    name: "Judas Iscariot",
    role: "Disciple / Betrayer",
    description:
      "The treasurer of the Twelve who betrayed Jesus for thirty pieces of silver.",
    testament: "New",
    renderChibi: (uid) => (
      <DiscipleGenericChibi uid={uid} color="#6E6E6E" accessory="bag" />
    ),
  },

  // ── Additional New Testament ──
  {
    id: "nicodemus",
    name: "Nicodemus",
    role: "Pharisee / Secret Believer",
    description:
      "The Pharisee who came to Jesus by night and heard the famous words, 'You must be born again.'",
    testament: "New",
    renderChibi: (uid) => <NicodemusChibi uid={uid} />,
  },
  {
    id: "samaritan-woman",
    name: "The Samaritan Woman",
    role: "Evangelist",
    description:
      "The woman at the well who met Jesus and became the first evangelist to her entire town.",
    testament: "New",
    renderChibi: (uid) => <SamaritanWomanChibi uid={uid} />,
  },
  {
    id: "simeon",
    name: "Simeon",
    role: "Elder / Prophet",
    description:
      "The elderly man in the Temple who held baby Jesus and declared he could now die in peace.",
    testament: "New",
    renderChibi: (uid) => <SimeonChibi uid={uid} />,
  },
  {
    id: "anna",
    name: "Anna the Prophetess",
    role: "Prophetess",
    description:
      "The prophetess who fasted and prayed in the Temple for decades and recognized Jesus as the Messiah.",
    testament: "New",
    renderChibi: (uid) => <AnnaProphetessChibi uid={uid} />,
  },
  {
    id: "elizabeth",
    name: "Elizabeth",
    role: "Mother of John the Baptist",
    description:
      "Mary's cousin, mother of John the Baptist, filled with the Holy Spirit when Mary visited her.",
    testament: "New",
    renderChibi: (uid) => <ElizabethChibi uid={uid} />,
  },
  {
    id: "zechariah-nt",
    name: "Zechariah (father of John)",
    role: "Priest / Father",
    description:
      "John the Baptist's father, a priest struck mute for doubting the angel's promise and restored at his son's naming.",
    testament: "New",
    renderChibi: (uid) => <ZechariahNTChibi uid={uid} />,
  },
  {
    id: "mary-bethany",
    name: "Mary of Bethany",
    role: "Devoted Follower",
    description:
      "Martha's sister who sat at Jesus' feet to learn, and anointed Him with costly perfume days before His death.",
    testament: "New",
    renderChibi: (uid) => <MaryBethanyChibi uid={uid} />,
  },
  {
    id: "herod-great",
    name: "Herod the Great",
    role: "King / Tyrant",
    description:
      "The paranoid king who slaughtered the infants of Bethlehem trying to eliminate the newborn King of kings.",
    testament: "New",
    renderChibi: (uid) => <HerodGreatChibi uid={uid} />,
  },
  {
    id: "pontius-pilate",
    name: "Pontius Pilate",
    role: "Roman Governor",
    description:
      "The Roman governor who declared Jesus innocent three times yet handed Him over to be crucified.",
    testament: "New",
    renderChibi: (uid) => <PontiusPilateChibi uid={uid} />,
  },
  {
    id: "caiaphas",
    name: "Caiaphas",
    role: "High Priest",
    description:
      "The high priest who declared it expedient for one man to die for the people and orchestrated Jesus' arrest.",
    testament: "New",
    renderChibi: (uid) => <CaiaphasChibi uid={uid} />,
  },
  {
    id: "barabbas",
    name: "Barabbas",
    role: "Criminal",
    description:
      "The criminal released in place of Jesus, unknowingly a picture of substitutionary grace.",
    testament: "New",
    renderChibi: (uid) => <BarabbasChibi uid={uid} />,
  },
  {
    id: "timothy",
    name: "Timothy",
    role: "Pastor / Missionary",
    description:
      "Paul's young protégé and trusted co-worker to whom two letters in the New Testament are addressed.",
    testament: "New",
    renderChibi: (uid) => <TimothyChibi uid={uid} />,
  },
  {
    id: "titus",
    name: "Titus",
    role: "Pastor / Missionary",
    description:
      "The Greek convert and fellow worker whom Paul left in Crete to set the churches in order.",
    testament: "New",
    renderChibi: (uid) => <TitusChibi uid={uid} />,
  },
  {
    id: "priscilla",
    name: "Priscilla",
    role: "Teacher / Co-Worker",
    description:
      "The tent-maker who, with her husband Aquila, mentored Apollos and hosted a church in her home.",
    testament: "New",
    renderChibi: (uid) => <PriscillaChibi uid={uid} />,
  },
  {
    id: "apollos",
    name: "Apollos",
    role: "Preacher / Teacher",
    description:
      "The eloquent and learned Alexandrian preacher who was discipled by Priscilla and Aquila.",
    testament: "New",
    renderChibi: (uid) => <ApollosChibi uid={uid} />,
  },
  {
    id: "silas",
    name: "Silas",
    role: "Missionary",
    description:
      "Paul's faithful traveling companion who sang hymns with him at midnight in a Philippian prison.",
    testament: "New",
    renderChibi: (uid) => <SilasChibi uid={uid} />,
  },
];

/* ──────────────────────────────────────────────────────────────
   Page component
   ──────────────────────────────────────────────────────────────  */

export default function BibleCharactersPage() {
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<"all" | "old" | "new">("all");
  const [roleFilter, setRoleFilter] = useState<string>("All");

  const uniqueRoles = useMemo(() => {
    const roles = Array.from(new Set(BIBLE_CHARACTERS.map((c) => c.role))).sort(
      (a, b) => a.localeCompare(b),
    );
    return ["All", ...roles];
  }, []);

  const filtered = useMemo(() => {
    return BIBLE_CHARACTERS.filter((char) => {
      const matchesSearch =
        !search ||
        char.name.toLowerCase().includes(search.toLowerCase()) ||
        char.description.toLowerCase().includes(search.toLowerCase()) ||
        char.role.toLowerCase().includes(search.toLowerCase());
      const matchesTab =
        tab === "all" ||
        (tab === "old" && char.testament === "Old") ||
        (tab === "new" && char.testament === "New");
      const matchesRole = roleFilter === "All" || char.role === roleFilter;
      return matchesSearch && matchesTab && matchesRole;
    });
  }, [search, tab, roleFilter]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 sm:px-8 sm:py-12">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <Users className="h-6 w-6 text-primary" strokeWidth={1.5} />
          <h1 className="font-display text-4xl font-bold text-foreground tracking-tight">
            Bible Characters
          </h1>
        </div>
        <p className="font-body text-muted-foreground text-base mt-1">
          A chibi gallery of {BIBLE_CHARACTERS.length} saints, prophets, and
          disciples from Scripture.
        </p>
        <div className="flex items-center gap-3 mt-5">
          <div
            className="flex-1 h-px"
            style={{ background: "oklch(var(--border))" }}
          />
          <span style={{ color: "oklch(var(--primary))", fontSize: 18 }}>
            ✦
          </span>
          <div
            className="flex-1 h-px"
            style={{ background: "oklch(var(--border))" }}
          />
        </div>
      </div>

      {/* Filter bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            data-ocid="characters.search.input"
            type="text"
            placeholder="Search characters…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-md border font-body text-base bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
            style={{ borderColor: "oklch(var(--border))" }}
          />
        </div>
        <Tabs value={tab} onValueChange={(v) => setTab(v as typeof tab)}>
          <TabsList data-ocid="characters.testament.tab">
            <TabsTrigger value="all" className="font-body text-sm">
              All ({BIBLE_CHARACTERS.length})
            </TabsTrigger>
            <TabsTrigger value="old" className="font-body text-sm">
              Old Testament
            </TabsTrigger>
            <TabsTrigger value="new" className="font-body text-sm">
              New Testament
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Role filter row */}
      <div
        className="overflow-x-auto pb-2 mb-6 -mx-1"
        data-ocid="characters.role_filter.tab"
      >
        <div className="flex gap-2 px-1 min-w-max">
          {uniqueRoles.map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => setRoleFilter(role)}
              className="whitespace-nowrap font-body transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              style={{
                fontSize: "0.68rem",
                letterSpacing: "0.03em",
                padding: "3px 10px",
                borderRadius: "9999px",
                border:
                  roleFilter === role
                    ? "1px solid oklch(var(--primary))"
                    : "1px solid oklch(var(--border))",
                background:
                  roleFilter === role
                    ? "oklch(var(--primary))"
                    : "oklch(var(--card))",
                color:
                  roleFilter === role
                    ? "oklch(var(--primary-foreground))"
                    : "oklch(var(--muted-foreground))",
                fontWeight: roleFilter === role ? 600 : 400,
              }}
            >
              {role}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-20 text-center gap-4"
          data-ocid="characters.empty_state"
        >
          <Users
            className="h-12 w-12 text-muted-foreground/40"
            strokeWidth={1}
          />
          <p className="font-display text-xl text-muted-foreground">
            No characters found
          </p>
          <p className="font-body text-sm text-muted-foreground/70">
            Try adjusting your search or filter.
          </p>
        </div>
      ) : (
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
          data-ocid="characters.list"
        >
          {filtered.map((char, idx) => (
            <CharacterCard key={char.id} character={char} index={idx + 1} />
          ))}
        </div>
      )}

      {/* Footer */}
      <footer className="mt-16 pt-6 border-t border-border/50 text-center">
        <p className="font-body text-xs text-muted-foreground/60">
          © {new Date().getFullYear()}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-muted-foreground transition-colors"
          >
            Built with ♥ using caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}

/* ── Character Card ── */
function CharacterCard({
  character,
  index,
}: {
  character: BibleCharacter;
  index: number;
}) {
  const uid = `card-${character.id}`;

  return (
    <div
      data-ocid={`characters.item.${index}`}
      className="relative rounded-lg border overflow-hidden transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
      style={{
        background: "oklch(var(--card))",
        borderColor: "oklch(var(--border))",
        boxShadow: "0 1px 6px oklch(var(--primary) / 0.07)",
      }}
    >
      {/* Testament badge */}
      <div className="absolute top-2 right-2 z-10">
        <Badge
          variant="outline"
          className="font-body text-xs px-1.5 py-0.5"
          style={
            character.testament === "Old"
              ? {
                  background: "oklch(0.94 0.065 68 / 0.9)",
                  borderColor: "oklch(0.75 0.12 68)",
                  color: "oklch(0.38 0.09 50)",
                  fontSize: "0.65rem",
                }
              : {
                  background: "oklch(0.90 0.06 230 / 0.9)",
                  borderColor: "oklch(0.65 0.12 230)",
                  color: "oklch(0.32 0.09 230)",
                  fontSize: "0.65rem",
                }
          }
        >
          {character.testament === "Old" ? "OT" : "NT"}
        </Badge>
      </div>

      {/* Chibi illustration */}
      <div
        className="flex items-center justify-center pt-5 pb-2"
        style={{ minHeight: 88 }}
      >
        <div className="chibi-wind-sway">{character.renderChibi(uid)}</div>
      </div>

      {/* Info */}
      <div className="px-3 pb-4 text-center">
        <h3 className="font-display font-semibold text-sm text-foreground leading-tight mb-1">
          {character.name}
        </h3>
        <span
          className="inline-block font-body px-2 py-0.5 rounded-full mb-1"
          style={{
            background: "oklch(0.92 0.08 68 / 0.6)",
            color: "oklch(0.42 0.09 50)",
            border: "1px solid oklch(0.75 0.10 68 / 0.5)",
            fontSize: "0.62rem",
            letterSpacing: "0.03em",
          }}
        >
          {character.role}
        </span>
        <p
          className="font-body text-xs italic leading-relaxed"
          style={{ color: "oklch(var(--muted-foreground))" }}
        >
          {character.description}
        </p>
      </div>
    </div>
  );
}
