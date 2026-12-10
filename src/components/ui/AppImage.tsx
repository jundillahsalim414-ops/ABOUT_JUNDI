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
  priority = false,
  sizes,
  placeholder = 'empty',
  blurDataURL,
  quality = 85,
}: AppImageProps) {
  const isExternal = src.startsWith('http') || src.startsWith('//');

  if (fill) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes || '100vw'}
          placeholder={placeholder}
          blurDataURL={blurDataURL}
          quality={quality}
          className="object-cover w-full h-full transition-opacity duration-300"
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
        className="object-cover w-full h-full transition-opacity duration-300"
        style={{ opacity: 1 }}
      />
    </div>
  );
}