import React from 'react';

interface AicroomLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  inverted?: boolean;
}

export const AicroomLogo: React.FC<AicroomLogoProps> = ({
  className = '',
  size = 'md',
  inverted = false,
}) => {
  const iconSize = size === 'sm' ? 28 : size === 'lg' ? 40 : 34;
  const textClass =
    size === 'sm'
      ? 'text-lg tracking-[0.14em]'
      : size === 'lg'
        ? 'text-2xl tracking-[0.16em]'
        : 'text-xl tracking-[0.15em]';

  const fill = inverted ? '#FFFFFF' : '#0038FF';
  const accentFill = inverted ? 'rgba(255,255,255,0.65)' : '#1D4ED8';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Geometric faceted A-mark inspired by AICROOM brand documentation */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M21.5 5L35 33H27.2L21.5 20.6L16.2 33H8.5L21.5 5Z"
          fill={fill}
        />
        <path
          d="M15.8 25.2H27.8L29.8 29.5H13.8L15.8 25.2Z"
          fill={fill}
        />
        <path
          d="M5.5 13.8L13.5 9.5L16.2 14.5L9.2 21.5L5.5 13.8Z"
          fill={accentFill}
        />
        <polygon points="10.2,13.6 13.5,11.8 14.4,14.8 11.4,16.8" fill={inverted ? '#0038FF' : '#FFFFFF'} />
      </svg>
      <span
        className={`font-extrabold uppercase leading-none ${textClass}`}
        style={{
          fontFamily: '"Plus Jakarta Sans", Inter, sans-serif',
          color: fill,
        }}
      >
        AICROOM
      </span>
    </span>
  );
};
