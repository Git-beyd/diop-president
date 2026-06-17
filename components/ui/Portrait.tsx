import Image from 'next/image';
import type { CSSProperties } from 'react';

/** next/image portrait wrapper (full colour, faithful to the deck). */
export default function Portrait({
  src,
  alt,
  width = 1275,
  height = 1700,
  priority = false,
  className = '',
  style,
  objectPosition = 'center 18%',
  sizes = '(max-width: 960px) 90vw, 45vw',
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
  objectPosition?: string;
  sizes?: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      sizes={sizes}
      className={className}
      style={{ width: '100%', height: 'auto', objectFit: 'cover', objectPosition, ...style }}
    />
  );
}
