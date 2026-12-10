'use client';

import React from 'react';
import Image from 'next/image';

interface AppImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  className?: string;
  objectFit?: 'cover' | 'contain';
  priority?: boolean;
  sizes?: string;
  placeholder?: 'blur' | 'empty';
  blurDataURL?: string;
  quality?: number;
}

export default function AppImage({
  src,
  alt,
  width,
  height,
  fill = false,
  className = '',
  objectFit = 'cover',
  priority = false,
  sizes,
  placeholder = 'empty',
  blurDataURL,
  quality = 85,
}: AppImageProps) {
  const isExternal = src.startsWith('http') || src.startsWith('//');
  const imageFitClass = objectFit === 'contain' ? 'object-contain' : 'object-cover';

  if (fill) {
    return (
      <div className={`relative h-full w-full overflow-hidden ${className}`}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes || '100vw'}
          placeholder={placeholder}
          blurDataURL={blurDataURL}
          quality={quality}
          className={`${imageFitClass} w-full h-full transition-opacity duration-300`}
          style={{ opacity: 1 }}
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        sizes={sizes}
        placeholder={placeholder}
        blurDataURL={blurDataURL}
        quality={quality}
        className={`${imageFitClass} w-full h-full transition-opacity duration-300`}
        style={{ opacity: 1 }}
      />
    </div>
  );
}