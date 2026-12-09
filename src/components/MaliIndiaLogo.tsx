import React from 'react';

interface MaliIndiaLogoProps {
  variant?: 'default' | 'inverted';
  layout?: 'horizontal' | 'stacked';
  showTagline?: boolean;
  hideTaglineOnXs?: boolean;
  className?: string;
}

export const MaliIndiaLogo: React.FC<MaliIndiaLogoProps> = ({
  variant = 'default',
  layout = 'horizontal',
  showTagline = true,
  hideTaglineOnXs = false,
  className = '',
}) => {
  const primaryColor = variant === 'inverted' ? '#F7F5EE' : '#0C472D';
  const markSrc =
    variant === 'inverted' ? './images/mali-india-mark-light.png' : './images/mali-india-mark.png';

  const emblem = (
    <img
      src={markSrc}
      alt=""
      aria-hidden="true"
      width={483}
      height={420}
      decoding="async"
      className={
        layout === 'stacked'
          ? 'h-16 w-auto shrink-0 object-contain select-none'
          : 'h-9 w-auto shrink-0 sm:h-11 object-contain select-none'
      }
    />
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
            className={`${
              hideTaglineOnXs ? 'hidden sm:block' : 'block'
            } mt-1 text-[7.5px] sm:text-[8.5px] font-medium uppercase tracking-[0.12em] sm:tracking-[0.16em] leading-none whitespace-nowrap`}
          >
            PLANT CARE &amp; GARDENING CONSULTANCY
          </span>
        )}
      </div>
    </div>
  );
};
