import React from 'react';

interface NextImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fill?: boolean;
  priority?: boolean;
  unoptimized?: boolean;
  quality?: number;
  sizes?: string;
}

export const Image: React.FC<NextImageProps> = ({
  src,
  alt,
  fill,
  priority,
  unoptimized: _unoptimized,
  quality: _quality,
  sizes: _sizes,
  className = '',
  style,
  ...rest
}) => {
  const fillStyle: React.CSSProperties | undefined = fill
    ? {
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        ...style,
      }
    : style;

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      className={className}
      style={fillStyle}
      {...rest}
    />
  );
};

export default Image;
