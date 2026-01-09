import { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils/classnames';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  children: ReactNode;
}

export function Button({ variant = 'primary', className, children, ...props }: ButtonProps) {
  const baseStyles = 'px-6 py-3 rounded-md font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-abc-green focus:ring-offset-2';
  
  const variants = {
    primary: 'bg-abc-green text-abc-fg hover:bg-abc-green-dark',
    secondary: 'bg-transparent border-2 border-abc-green text-abc-green hover:bg-abc-green hover:text-abc-fg',
    ghost: 'bg-transparent text-abc-fg hover:bg-abc-border',
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
}

