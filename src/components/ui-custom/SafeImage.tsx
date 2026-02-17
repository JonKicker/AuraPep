import * as React from 'react';
import { ASSETS } from '@/constants/assets';

export interface SafeImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src?: string;
  /**
   * Optional explicit fallback. Defaults to a neutral product placeholder.
   */
  fallbackSrc?: string;
}

export function SafeImage(props: SafeImageProps) {
  const { src, alt, fallbackSrc = ASSETS.vial10, loading, onError, ...rest } = props;
  const [hasError, setHasError] = React.useState(false);

  const effectiveSrc = hasError || !src ? fallbackSrc : src;

  return (
    <img
      src={effectiveSrc}
      alt={alt}
      loading={loading ?? 'lazy'}
      onError={(event) => {
        if (!hasError && effectiveSrc !== fallbackSrc) {
          setHasError(true);
        }
        onError?.(event);
      }}
      {...rest}
    />
  );
}

