export default function AnimatedShield() {
  return (
    <div className="relative flex items-center justify-center">
      <style>{`
        @keyframes shieldPulse {
          0%, 100% { opacity: 0.15; transform: scale(1); }
          50% { opacity: 0.28; transform: scale(1.06); }
        }
        @keyframes shieldPulse2 {
          0%, 100% { opacity: 0.08; transform: scale(1); }
          50% { opacity: 0.16; transform: scale(1.12); }
        }
        @keyframes checkDraw {
          from { stroke-dashoffset: 60; opacity: 0; }
          to { stroke-dashoffset: 0; opacity: 1; }
        }
        @keyframes floatUp {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes ringRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .shield-ring-1 { animation: shieldPulse 3s ease-in-out infinite; transform-origin: center; }
        .shield-ring-2 { animation: shieldPulse2 3s ease-in-out infinite 0.5s; transform-origin: center; }
        .shield-float { animation: floatUp 4s ease-in-out infinite; }
        .shield-check { stroke-dasharray: 60; animation: checkDraw 1s ease-out 0.5s forwards; opacity: 0; }
        .orbit-ring { animation: ringRotate 12s linear infinite; transform-origin: 120px 120px; }
      `}</style>

      <svg viewBox="0 0 240 240" className="w-56 h-56 sm:w-64 sm:h-64" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Pulsing rings */}
        <circle cx="120" cy="120" r="100" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" className="shield-ring-2 text-ink" />
        <circle cx="120" cy="120" r="80" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" className="shield-ring-1 text-ink" />

        {/* Orbiting dot */}
        <g className="orbit-ring">
          <circle cx="120" cy="22" r="5" fill="currentColor" className="text-muted" />
        </g>

        {/* Shield body */}
        <g className="shield-float">
          <path d="M120 40 L185 65 L185 120 C185 158 120 188 120 188 C120 188 55 158 55 120 L55 65 Z"
            fill="currentColor" className="text-ink" />
          <path d="M120 52 L175 74 L175 122 C175 153 120 178 120 178 C120 178 65 153 65 122 L65 74 Z"
            fill="currentColor" opacity="0.08" className="text-on-ink" />
          {/* Check */}
          <path d="M93 118 L110 136 L148 98"
            stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"
            className="shield-check text-on-ink" />
        </g>

        {/* Floating badges */}
        <g transform="translate(168, 70)">
          <rect width="56" height="26" rx="8" fill="currentColor" className="text-surface" />
          <rect x="0.5" y="0.5" width="55" height="25" rx="7.5" stroke="currentColor" strokeWidth="1" className="text-line" />
          <circle cx="13" cy="13" r="7" fill="currentColor" className="text-warm" />
          <path d="M10 13 L12 15 L16 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-ink" />
          <rect x="24" y="8" width="24" height="4" rx="2" fill="currentColor" opacity="0.2" className="text-ink" />
          <rect x="24" y="15" width="16" height="3" rx="1.5" fill="currentColor" opacity="0.12" className="text-ink" />
        </g>

        <g transform="translate(18, 140)">
          <rect width="56" height="26" rx="8" fill="currentColor" className="text-surface" />
          <rect x="0.5" y="0.5" width="55" height="25" rx="7.5" stroke="currentColor" strokeWidth="1" className="text-line" />
          <circle cx="13" cy="13" r="7" fill="currentColor" className="text-warning-bg" />
          <text x="13" y="17" textAnchor="middle" fill="currentColor" fontSize="9" fontWeight="700" className="text-warning">⚕</text>
          <rect x="24" y="8" width="20" height="4" rx="2" fill="currentColor" opacity="0.2" className="text-warning" />
          <rect x="24" y="15" width="28" height="3" rx="1.5" fill="currentColor" opacity="0.12" className="text-warning" />
        </g>
      </svg>
    </div>
  )
}
