import React from 'react';

interface AicroomBotProps {
  size?: number;
  variant?: 'cobalt-circle' | 'white-circle' | 'on-blue' | 'bare';
  mood?: 'idle' | 'thinking' | 'happy';
  className?: string;
  label?: string;
}

/**
 * Official AICROOM AI Robot Mascot (vector SVG recreation of the brand illustration).
 * Animated to feel alive: gentle breathing float, natural eye blinks, subtle gaze,
 * pulsing antenna wave, and staggered 4-point sparkles.
 * All motion is gated by @media (prefers-reduced-motion: no-preference) in index.css.
 */
export const AicroomBot: React.FC<AicroomBotProps> = ({
  size = 64,
  variant = 'cobalt-circle',
  mood = 'idle',
  className = '',
  label,
}) => {
  const isWhiteStroke = variant === 'cobalt-circle' || variant === 'on-blue';
  const strokeColor = isWhiteStroke ? '#FFFFFF' : '#0038FF';
  const moodClass =
    mood === 'thinking'
      ? 'aicroom-bot-thinking'
      : mood === 'happy'
        ? 'aicroom-bot-happy'
        : 'aicroom-bot-idle';

  const svgMarkup = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`aicroom-bot-svg overflow-visible ${moodClass}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {/* 3 Four-point sparkles (top-right, staggered twinkle) */}
      <g className="bot-sparkle-1" style={{ transformOrigin: '94px 30px' }}>
        <path
          d="M94 18C95.3 25.5 98.5 28.7 106 30C98.5 31.3 95.3 34.5 94 42C92.7 34.5 89.5 31.3 82 30C89.5 28.7 92.7 25.5 94 18Z"
          fill={strokeColor}
        />
      </g>
      <g className="bot-sparkle-2" style={{ transformOrigin: '107px 18px' }}>
        <path
          d="M107 12.5C107.6 15.8 109.2 17.4 112.5 18C109.2 18.6 107.6 20.2 107 23.5C106.4 20.2 104.8 18.6 101.5 18C104.8 17.4 106.4 15.8 107 12.5Z"
          fill={strokeColor}
        />
      </g>
      <g className="bot-sparkle-3" style={{ transformOrigin: '107px 44px' }}>
        <path
          d="M107 35.5C107.9 40.3 110.2 42.6 115 43.5C110.2 44.4 107.9 46.7 107 51.5C106.1 46.7 103.8 44.4 99 43.5C103.8 42.6 106.1 40.3 107 35.5Z"
          fill={strokeColor}
        />
      </g>

      {/* Living Head + Antenna Group */}
      <g className="bot-body-float" style={{ transformOrigin: '52px 66px' }}>
        {/* Signal Broadcast Arc */}
        <path
          className="bot-antenna-wave"
          d="M36 27C36 18.2 43.2 11 52 11C60.8 11 68 18.2 68 27"
          stroke={strokeColor}
          strokeWidth="5.2"
          strokeLinecap="butt"
          style={{ transformOrigin: '52px 27px' }}
        />

        {/* Antenna Ball & Stem */}
        <circle cx="52" cy="27" r="6.8" fill={strokeColor} />
        <rect x="49.2" y="32" width="5.6" height="10" fill={strokeColor} />

        {/* Left & Right Ear Nubs */}
        <path
          d="M15 58C10.5 58 7 62.2 7 67.5C7 72.8 10.5 77 15 77"
          fill={strokeColor}
        />
        <path
          d="M89 58C93.5 58 97 62.2 97 67.5C97 72.8 93.5 77 89 77"
          fill={strokeColor}
        />

        {/* Rounded Capsule Head Outline */}
        <rect
          x="16.5"
          y="41.5"
          width="71"
          height="52"
          rx="26"
          stroke={strokeColor}
          strokeWidth="7"
          fill="none"
        />

        {/* Eyes Group (Subtle gaze + natural blink) */}
        <g className="bot-eyes-gaze">
          <g className="bot-eye-blink" style={{ transformOrigin: '38px 67.5px' }}>
            <circle cx="38" cy="67.5" r="6.4" fill={strokeColor} />
          </g>
          <g className="bot-eye-blink" style={{ transformOrigin: '66px 67.5px' }}>
            <circle cx="66" cy="67.5" r="6.4" fill={strokeColor} />
          </g>
        </g>
      </g>
    </svg>
  );

  if (variant === 'cobalt-circle') {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-full bg-[#0038FF] shadow-lg shadow-[#0038FF]/25 ${className}`}
        style={{ width: size * 1.38, height: size * 1.38 }}
      >
        {svgMarkup}
      </span>
    );
  }

  if (variant === 'white-circle') {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-full border border-[#0038FF]/15 bg-white shadow-md shadow-slate-900/[0.06] ${className}`}
        style={{ width: size * 1.38, height: size * 1.38 }}
      >
        {svgMarkup}
      </span>
    );
  }

  return <span className={`inline-flex shrink-0 items-center justify-center ${className}`}>{svgMarkup}</span>;
};
