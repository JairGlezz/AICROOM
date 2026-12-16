import React from 'react';
import letraALogo from '../assets/logos/letra_A.png';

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
  const iconHeightClass =
    size === 'sm' ? 'h-7' : size === 'lg' ? 'h-10' : 'h-8';
  const textClass =
    size === 'sm'
      ? 'text-lg tracking-[0.14em]'
      : size === 'lg'
        ? 'text-2xl tracking-[0.16em]'
        : 'text-xl tracking-[0.15em]';

  const fill = inverted ? '#FFFFFF' : '#0038FF';

  return (
    <span className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap select-none ${className}`}>
      <img
        src={letraALogo}
        alt=""
        aria-hidden="true"
        className={`${iconHeightClass} w-auto shrink-0 object-contain ${
          inverted ? 'brightness-0 invert' : ''
        }`}
      />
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
