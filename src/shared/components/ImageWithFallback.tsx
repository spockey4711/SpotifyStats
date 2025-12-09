import { useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

interface ImageWithFallbackProps {
  src: string | null | undefined;
  alt: string;
  size?: number;
  className?: string;
}

export function ImageWithFallback({
  src,
  alt,
  size = 160,
  className,
}: ImageWithFallbackProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={cn(
          'flex items-center justify-center bg-muted rounded-md',
          className
        )}
        style={{ width: size, height: size }}
      >
        <svg
          className="w-1/2 h-1/2 text-muted-foreground"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
          />
        </svg>
      </div>
    );
  }

  return (
    <>
      {isLoading && (
        <Skeleton
          className={cn('rounded-md', className)}
          style={{ width: size, height: size }}
        />
      )}
      <img
        src={src}
        alt={alt}
        className={cn('rounded-md object-cover', isLoading && 'hidden', className)}
        style={{ width: size, height: size }}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setIsLoading(false);
          setHasError(true);
        }}
      />
    </>
  );
}
