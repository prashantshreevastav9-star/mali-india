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
      viewBox="0 0 108 92"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={layout === 'stacked' ? 'h-16 w-auto shrink-0' : 'h-8 w-auto shrink-0 sm:h-10'}
    >
      {/* Unified crisp serif left stem + diagonal of M */}
      <path
        d="M11 16 H29.5 L47.5 63.5 L42.8 75.5 L22.5 30 V71.5 H31 V75.5 H11 V71.5 H17.5 V20 H11 V16 Z"
        fill={primaryColor}
      />

      {/* Inner upper forest-green leaf forming M cradle */}
      <path
        d="M50 47.5 C49 32 58.5 18 75 13 C75.5 28 67 41.5 50 47.5 Z"
        fill={primaryColor}
      />

      {/* Haldi ochre top-right accent sprout */}
      <path
        d="M78 24 C79 13.5 85.5 5.5 96.5 3 C96 13.5 89.5 21 78 24 Z"
        fill={accentColor}
      />

      {/* Outer sweeping green leaf forming right vertical stroke of M */}
      <path
        d="M44.5 84 C42.5 63 54.5 37 89 26.5 C90 52.5 72.5 73.5 44.5 84 Z"
        fill={primaryColor}
      />

      {/* Clean single central negative midrib vein */}
      <path
        d="M47.8 79.5 C54.5 64.5 65 51.5 79.2 42.5 C66.8 53.5 56.5 66 50.2 80.5 Z"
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
          className="mt-1.5 text-2xl sm:text-[1.75rem] font-bold tracking-tight leading-none whitespace-nowrap"
        >
          Mali India
        </span>
        {showTagline && (
          <span
            style={{ color: primaryColor }}
            className="mt-1.5 text-[9.5px] sm:text-[10px] font-medium uppercase tracking-[0.22em] opacity-85 whitespace-nowrap"
          >
            PLANT CARE &amp; GARDENING CONSULTANCY
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`inline-flex shrink-0 items-center gap-2 sm:gap-2.5 select-none ${className}`}>
      {emblem}
      <div className="flex flex-col text-left">
        <span
          style={{
            color: primaryColor,
            fontFamily: 'var(--font-wordmark)',
          }}
          className="text-lg sm:text-[1.4rem] font-bold tracking-tight leading-none whitespace-nowrap"
        >
          Mali India
        </span>
        {showTagline && (
          <span
            style={{ color: variant === 'inverted' ? '#EDEAE0' : '#4A5951' }}
            className="hidden min-[380px]:block mt-1 text-[7px] sm:text-[8.5px] font-medium uppercase tracking-[0.13em] sm:tracking-[0.18em] leading-none whitespace-nowrap"
          >
            PLANT CARE &amp; GARDENING CONSULTANCY
          </span>
        )}
      </div>
    </div>
  );
};
