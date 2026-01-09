import { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils/classnames';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'info';
}

export function Badge({ variant = 'default', className, children, ...props }: BadgeProps) {
  const variants = {
    default: 'bg-abc-border text-abc-fg',
    success: 'bg-abc-green text-abc-fg',
    warning: 'bg-yellow-200 text-yellow-900',
    info: 'bg-blue-200 text-blue-900',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

