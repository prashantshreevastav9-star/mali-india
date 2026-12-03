import React from 'react';

interface MaliIndiaLogoProps {
  variant?: 'default' | 'inverted';
  layout?: 'horizontal' | 'stacked';
  showTagline?: boolean;
  className?: string;
}

export const MaliIndiaLogo: React.FC<MaliIndiaLogoProps> = ({
  variant = 'default',
  layout = 'horizontal',
  showTagline = true,
  className = '',
}) => {
  const primaryColor = variant === 'inverted' ? '#F7F5EE' : '#0C472D';
  const negativeColor = variant === 'inverted' ? '#0C472D' : '#F7F5EE';
  const accentColor = '#DF9D26';

  const emblem = (
    <svg
      viewBox="0 0 110 92"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={layout === 'stacked' ? 'h-16 w-auto' : 'h-9 w-auto sm:h-10'}
    >
      {/* Left serif stem + diagonal of M */}
      <path
        d="M11 16.5 H31.5 L49.5 64.5 L43.5 76.5 L24 27.5 V70.5 H33.5 V76.5 H11 V70.5 H18.5 V22.5 H11 V16.5 Z"
        fill={primaryColor}
      />
      {/* Clean flat top serif shoulder & crisp bottom serif polish */}
      <path
        d="M9.5 16.5 H32.5 V21.5 H26.2 L48.5 65.5 L43.5 76.5 L24.5 34.5 V71 H33 V76.5 H9.5 V71 H17.5 V21.5 H9.5 V16.5 Z"
        fill={primaryColor}
      />

      {/* Secondary upper-left green leaf forming inner M arch */}
      <path
        d="M52.5 47.5 C51.5 31 60.5 17 78 12.5 C79.5 27.5 70.5 41.5 52.5 47.5 Z"
        fill={primaryColor}
      />

      {/* Haldi Ochre accent leaf sprouting top right */}
      <path
        d="M79.5 24.5 C80.5 13 87 4.5 98.5 2 C98 13.5 91.5 21.5 79.5 24.5 Z"
        fill={accentColor}
      />

      {/* Primary sweeping botanical leaf forming right leg of M */}
      <path
        d="M46.5 85 C43.5 63.5 55.5 36.5 92.5 26 C94.5 53.5 76 74.5 46.5 85 Z"
        fill={primaryColor}
      />

      {/* Delicate midrib negative vein cutout inside primary leaf */}
      <path
        d="M49.2 80.5 C55.5 65.5 66.5 52.5 81.5 43.2 C68.5 54.5 57.8 66.8 51.6 81.5 Z"
        fill={negativeColor}
      />
    </svg>
  );

  if (layout === 'stacked') {
    return (
      <div className={`inline-flex flex-col items-center text-center select-none ${className}`}>
        {emblem}
        <span
          style={{
            color: primaryColor,
            fontFamily: 'var(--font-wordmark)',
          }}
          className="mt-1.5 text-2xl sm:text-[1.75rem] font-semibold tracking-tight leading-none"
        >
          Mali India
        </span>
        {showTagline && (
          <span
            style={{ color: primaryColor }}
            className="mt-1.5 text-[9.5px] sm:text-[10px] font-medium uppercase tracking-[0.23em] opacity-85"
          >
            PLANT CARE &amp; GARDENING CONSULTANCY
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {emblem}
      <div className="flex flex-col text-left">
        <span
          style={{
            color: primaryColor,
            fontFamily: 'var(--font-wordmark)',
          }}
          className="text-xl sm:text-[1.4rem] font-semibold tracking-tight leading-none"
        >
          Mali India
        </span>
        {showTagline && (
          <span
            style={{ color: variant === 'inverted' ? '#EDEAE0' : '#4A5951' }}
            className="mt-1 text-[8px] sm:text-[9px] font-medium uppercase tracking-[0.19em] leading-none"
          >
            PLANT CARE &amp; GARDENING CONSULTANCY
          </span>
        )}
      </div>
    </div>
  );
};
