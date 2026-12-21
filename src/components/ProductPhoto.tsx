import React, { useState } from 'react';
import { PRODUCT_PHOTO_URLS } from '../data/plantPhotos';
import type { IllustrationKey } from '../types';
import { BotanicalIllustration } from './BotanicalIllustration';

interface ProductPhotoProps {
  productId: string;
  alt: string;
  fallbackIllustration: IllustrationKey;
  className?: string;
  priority?: boolean;
}

export const ProductPhoto: React.FC<ProductPhotoProps> = ({
  productId,
  alt,
  fallbackIllustration,
  className = '',
  priority = false,
}) => {
  const photoUrl = PRODUCT_PHOTO_URLS[productId];
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  if (!photoUrl || errored) {
    return (
      <div className={`flex h-full w-full items-center justify-center p-3 ${className}`}>
        <BotanicalIllustration kind={fallbackIllustration} className="h-full w-full" />
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#EDEAE0] ${className}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 animate-pulse bg-gradient-to-br from-[#EDEAE0] via-[#F7F5EE] to-[#DCD6C8]/60"
        />
      )}
      <img
        src={photoUrl}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
        className="relative z-[1] h-full w-full object-cover object-center transition-opacity duration-300 opacity-100"
      />
    </div>
  );
};
