import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'phone' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  external?: boolean;
}

const VARIANTS: Record<NonNullable<Props['variant']>, string> = {
  primary:   'bg-water hover:bg-deep text-white border-transparent shadow-lg hover:shadow-xl',
  secondary: 'bg-clay hover:bg-clay/90 text-white border-transparent shadow-lg',
  phone:     'bg-leaf hover:bg-leaf/90 text-white border-transparent',
  ghost:     'bg-transparent hover:bg-water/10 text-water border-water',
};

const SIZES: Record<NonNullable<Props['size']>, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-3 text-base',
  lg: 'px-7 py-4 text-lg',
};

export default function Button({
  children, href, onClick, variant = 'primary', size = 'md', className = '', external,
}: Props) {
  const cls = `inline-flex items-center justify-center gap-2 font-bold rounded-full border-2 transition-all duration-200 hover:-translate-y-0.5 ${VARIANTS[variant]} ${SIZES[size]} ${className}`;
  if (href) return (
    <a href={href} onClick={onClick} className={cls}
       target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
      {children}
    </a>
  );
  return <button onClick={onClick} className={cls}>{children}</button>;
}
