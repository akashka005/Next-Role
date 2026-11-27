import React from 'react';
export function EtherealLogo({ size = 32, className = '' }: { size?: number; className?: string }) {
  return (
    <div
      className={`relative flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10"
      >
        <defs>
          <linearGradient id="ethereal-grad-1" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8299FF" />
            <stop offset="50%" stopColor="#78B9C7" />
            <stop offset="100%" stopColor="#45B889" />
          </linearGradient>
          <linearGradient id="ethereal-grad-2" x1="40" y1="0" x2="0" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#78B9C7" />
            <stop offset="100%" stopColor="#8299FF" />
          </linearGradient>
          <filter id="ethereal-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        <g className="animate-spin-slow origin-center">
          <circle
            cx="20"
            cy="20"
            r="16"
            stroke="url(#ethereal-grad-1)"
            strokeWidth="1.2"
            strokeDasharray="2 6"
            strokeOpacity="0.75"
          />
          <circle cx="20" cy="4" r="1.5" fill="#8299FF" filter="url(#ethereal-glow)" />
        </g>
        <g className="animate-spin-reverse-slow origin-center">
          <rect
            x="9"
            y="9"
            width="22"
            height="22"
            rx="4"
            transform="rotate(45 20 20)"
            stroke="url(#ethereal-grad-2)"
            strokeWidth="1.2"
            strokeOpacity="0.8"
          />
        </g>
        <g className="animate-ethereal-pulse origin-center">
          <rect
            x="14"
            y="14"
            width="12"
            height="12"
            rx="2.5"
            fill="#151D2B"
            stroke="#8299FF"
            strokeWidth="1.5"
          />
          <circle cx="20" cy="20" r="3" fill="#78B9C7" filter="url(#ethereal-glow)" />
        </g>
      </svg>
    </div>
  );
}

export function EtherealAgentIcon({
  agentNum,
  size = 28,
  active = false,
}: {
  agentNum: string;
  size?: number;
  active?: boolean;
}) {
  const glowClass = active ? 'filter drop-shadow-[0_0_8px_rgba(130,153,255,0.7)]' : '';

  switch (agentNum) {
    case '01':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 32 32"
          fill="none"
          className={`${glowClass} transition-all`}
        >
          <rect x="7" y="5" width="18" height="22" rx="3" stroke="#8299FF" strokeWidth="1.5" strokeOpacity="0.8" fill="#101622" />
          <line x1="11" y1="10" x2="21" y2="10" stroke="#78B9C7" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.8" />
          <line x1="11" y1="15" x2="19" y2="15" stroke="#A1ADBD" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.6" />
          <line x1="11" y1="20" x2="16" y2="20" stroke="#A1ADBD" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.6" />
          <g className="animate-scanline">
            <line x1="6" y1="12" x2="26" y2="12" stroke="#45B889" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="16" cy="12" r="2" fill="#45B889" />
          </g>
        </svg>
      );

    case '02':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 32 32"
          fill="none"
          className={`${glowClass} transition-all`}
        >
          <g className={active ? 'animate-spin-slow origin-center' : ''}>
            <circle cx="16" cy="16" r="11" stroke="#78B9C7" strokeWidth="1.2" strokeDasharray="3 3" strokeOpacity="0.7" />
          </g>
          <circle cx="16" cy="16" r="6" stroke="#8299FF" strokeWidth="1.5" />
          <line x1="16" y1="3" x2="16" y2="8" stroke="#78B9C7" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="16" y1="24" x2="16" y2="29" stroke="#78B9C7" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="3" y1="16" x2="8" y2="16" stroke="#78B9C7" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="24" y1="16" x2="29" y2="16" stroke="#78B9C7" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="16" cy="16" r="2.5" fill="#8299FF" className="animate-ping" style={{ transformOrigin: '16px 16px' }} />
        </svg>
      );

    case '03':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 32 32"
          fill="none"
          className={`${glowClass} transition-all`}
        >
          <g className={active ? 'animate-spin-reverse-slow origin-center' : ''}>
            <circle cx="12" cy="16" r="7" stroke="#45B889" strokeWidth="1.2" strokeOpacity="0.8" />
            <circle cx="20" cy="16" r="7" stroke="#8299FF" strokeWidth="1.2" strokeOpacity="0.8" />
          </g>
          <line x1="12" y1="16" x2="20" y2="16" stroke="#E6B566" strokeWidth="1.5" strokeDasharray="1 2" />
          <circle cx="16" cy="16" r="2" fill="#E6B566" className="animate-pulse" />
        </svg>
      );

    case '04':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 32 32"
          fill="none"
          className={`${glowClass} transition-all`}
        >
          <path
            d="M6 26L11 24L24 11C25.1046 9.89543 25.1046 8.10457 24 7C22.8954 5.89543 21.1046 5.89543 20 7L7 20L6 26Z"
            stroke="#8299FF"
            strokeWidth="1.5"
            strokeLinejoin="round"
            fill="#101622"
          />
          <path d="M19 8L23 12" stroke="#78B9C7" strokeWidth="1.5" />
          <circle cx="7" cy="25" r="1.5" fill="#45B889" className="animate-pulse" />
        </svg>
      );

    case '05':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 32 32"
          fill="none"
          className={`${glowClass} transition-all`}
        >
          <circle cx="16" cy="8" r="2.5" fill="#8299FF" />
          <circle cx="8" cy="20" r="2.5" fill="#78B9C7" />
          <circle cx="24" cy="20" r="2.5" fill="#78B9C7" />
          <circle cx="16" cy="25" r="2.5" fill="#45B889" />
          <line x1="16" y1="8" x2="8" y2="20" stroke="#8299FF" strokeWidth="1.2" strokeOpacity="0.7" />
          <line x1="16" y1="8" x2="24" y2="20" stroke="#8299FF" strokeWidth="1.2" strokeOpacity="0.7" />
          <line x1="8" y1="20" x2="16" y2="25" stroke="#78B9C7" strokeWidth="1.2" strokeOpacity="0.7" />
          <line x1="24" y1="20" x2="16" y2="25" stroke="#78B9C7" strokeWidth="1.2" strokeOpacity="0.7" />
          <circle cx="16" cy="16" r="3" stroke="#8299FF" strokeWidth="1" strokeDasharray="1 2" className="animate-spin-slow origin-center" />
        </svg>
      );

    case '06':
    default:
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 32 32"
          fill="none"
          className={`${glowClass} transition-all`}
        >
          <path
            d="M16 4L26 8V16C26 22 21 26 16 28C11 26 6 22 6 16V8L16 4Z"
            stroke="#8299FF"
            strokeWidth="1.5"
            strokeLinejoin="round"
            fill="#101622"
          />
          <path
            d="M16 9L21 12V16C21 19.5 18.5 22.5 16 23.5C13.5 22.5 11 19.5 11 16V12L16 9Z"
            fill="#8299FF"
            fillOpacity="0.15"
            stroke="#78B9C7"
            strokeWidth="1"
          />
          <path d="M13 16L15.5 18.5L19.5 13.5" stroke="#45B889" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
export function EtherealNavIcon({
  name,
  isActive = false,
  size = 20,
}: {
  name: string;
  isActive?: boolean;
  size?: number;
}) {
  const activeColor = '#8299FF';
  const inactiveColor = '#748197';
  const color = isActive ? activeColor : inactiveColor;

  switch (name) {
    case 'overview':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:scale-110">
          <rect x="3" y="3" width="7" height="7" rx="2" stroke={color} strokeWidth="1.6" className={isActive ? 'animate-pulse' : ''} />
          <rect x="14" y="3" width="7" height="7" rx="2" stroke={color} strokeWidth="1.6" />
          <rect x="3" y="14" width="7" height="7" rx="2" stroke={color} strokeWidth="1.6" />
          <rect x="14" y="14" width="7" height="7" rx="2" stroke={color} strokeWidth="1.6" strokeDasharray="2 2" />
        </svg>
      );

    case 'analyze':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:scale-110">
          <circle cx="11" cy="11" r="7" stroke={color} strokeWidth="1.6" />
          <line x1="16.5" y1="16.5" x2="21" y2="21" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <circle cx="11" cy="11" r="3" stroke="#78B9C7" strokeWidth="1.2" strokeDasharray="1 2" className={isActive ? 'animate-spin-slow origin-center' : ''} />
        </svg>
      );

    case 'intelligence':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:scale-110">
          <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.6" strokeDasharray="3 3" />
          <polygon
            points="12,6 15,12 12,18 9,12"
            stroke={isActive ? '#78B9C7' : color}
            strokeWidth="1.4"
            fill={isActive ? 'rgba(120, 185, 199, 0.2)' : 'none'}
            className={isActive ? 'animate-pulse' : ''}
          />
        </svg>
      );

    case 'battlecard':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:scale-110">
          <rect x="4" y="4" width="16" height="16" rx="3" stroke={color} strokeWidth="1.6" />
          <line x1="8" y1="9" x2="16" y2="9" stroke={isActive ? '#78B9C7' : color} strokeWidth="1.4" strokeLinecap="round" />
          <line x1="8" y1="13" x2="14" y2="13" stroke={isActive ? '#8299FF' : color} strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="15.5" cy="15.5" r="2" fill="#45B889" className={isActive ? 'animate-ping' : ''} style={{ transformOrigin: '15.5px 15.5px' }} />
        </svg>
      );

    case 'history':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:scale-110">
          <circle cx="12" cy="12" r="8" stroke={color} strokeWidth="1.6" />
          <polyline points="12,7 12,12 15,14" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M4 12A8 8 0 0 1 12 4" stroke="#78B9C7" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'metrics':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:scale-110">
          <path
            d="M3 13L7 13L10 6L14 18L17 11L19 13L21 13"
            stroke={color}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={isActive ? 'animate-pulse' : ''}
          />
        </svg>
      );

    case 'settings':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:scale-110">
          <circle cx="12" cy="12" r="3" stroke={color} strokeWidth="1.6" />
          <path
            d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"
            stroke={color}
            strokeWidth="1.4"
          />
        </svg>
      );

    case 'api-docs':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:scale-110">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke={color} strokeWidth="1.6" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" stroke={color} strokeWidth="1.6" />
          <line x1="8" y1="7" x2="15" y2="7" stroke="#78B9C7" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="8" y1="11" x2="13" y2="11" stroke="#8299FF" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    default:
      return null;
  }
}