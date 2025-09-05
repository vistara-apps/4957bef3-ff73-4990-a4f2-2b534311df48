'use client';

import { cn } from '@/lib/utils';
import { CardProps } from '@/lib/types';

export function Card({
  variant = 'default',
  children,
  className = '',
  onClick,
}: CardProps) {
  const variants = {
    default: 'glass-card',
    elevated: 'glass-card-elevated',
  };

  return (
    <div
      className={cn(
        'rounded-lg',
        variants[variant],
        onClick && 'cursor-pointer hover:scale-[1.02] transition-transform duration-200',
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
