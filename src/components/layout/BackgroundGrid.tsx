import { HTMLAttributes } from 'react';
import { cn } from '../../utils/classnames';

interface BackgroundGridProps extends HTMLAttributes<HTMLDivElement> {
  opacity?: number;
}

export function BackgroundGrid({ className, opacity = 0.05, ...props }: BackgroundGridProps) {
  return (
    <div
      className={cn('absolute inset-0 pointer-events-none', className)}
      style={{
        backgroundImage: `
          radial-gradient(circle, var(--abc-fg) 1px, transparent 1px)
        `,
        backgroundSize: '24px 24px',
        opacity,
      }}
      {...props}
    />
  );
}

