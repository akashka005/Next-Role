import React from 'react';
export function Card({
  children,
  className = '',
  elevated = false,
  highlight = false,
}: {
  children: React.ReactNode;
  className?: string;
  elevated?: boolean;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border transition-colors ${
        elevated ? 'bg-[#1B2637]' : 'bg-[#151D2B]'
      } ${
        highlight ? 'border-[#8299FF]/40' : 'border-[#273246]'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function Badge({
  children,
  variant = 'neutral',
  size = 'md',
  className = '',
}: {
  children: React.ReactNode;
  variant?: 'neutral' | 'accent' | 'secondary' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'md';
  className?: string;
}) {
  const variantStyles = {
    neutral: 'bg-[#101622] text-[#A1ADBD] border-[#273246]',
    accent: 'bg-[#8299FF]/10 text-[#8299FF] border-[#8299FF]/30',
    secondary: 'bg-[#78B9C7]/10 text-[#78B9C7] border-[#78B9C7]/30',
    success: 'bg-[#45B889]/10 text-[#45B889] border-[#45B889]/30',
    warning: 'bg-[#E6B566]/10 text-[#E6B566] border-[#E6B566]/30',
    error: 'bg-[#E77983]/10 text-[#E77983] border-[#E77983]/30',
  };

  const sizeStyles = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-xs px-2.5 py-1 font-medium',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border font-mono ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {children}
    </span>
  );
}

export function Button({
  children,
  variant = 'secondary',
  size = 'md',
  disabled = false,
  onClick,
  type = 'button',
  className = '',
  title,
  icon,
}: {
  children?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  title?: string;
  icon?: React.ReactNode;
}) {
  const variantStyles = {
    primary:
      'bg-[#8299FF] text-[#0B0F17] font-semibold hover:bg-[#97abff] active:bg-[#7289ee] disabled:opacity-40 disabled:hover:bg-[#8299FF] shadow-sm',
    secondary:
      'bg-[#1B2637] text-[#F1F5F9] border border-[#273246] hover:bg-[#223046] active:bg-[#151D2B] disabled:opacity-40',
    ghost:
      'bg-transparent text-[#A1ADBD] hover:text-[#F1F5F9] hover:bg-[#151D2B] active:bg-[#1B2637] disabled:opacity-40',
    outline:
      'bg-transparent border border-[#273246] text-[#A1ADBD] hover:text-[#F1F5F9] hover:border-[#8299FF]/40 hover:bg-[#151D2B]/50 disabled:opacity-40',
    danger:
      'bg-[#E77983]/10 text-[#E77983] border border-[#E77983]/30 hover:bg-[#E77983]/20 active:bg-[#E77983]/30 disabled:opacity-40',
  };

  const sizeStyles = {
    sm: 'text-xs px-2.5 py-1.5 rounded-lg gap-1.5',
    md: 'text-sm px-3.5 py-2 rounded-lg gap-2',
    lg: 'text-sm px-5 py-2.5 rounded-lg gap-2.5 font-medium',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      title={title}
      className={`inline-flex items-center justify-center font-sans transition-all duration-150 cursor-pointer disabled:cursor-not-allowed select-none ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </button>
  );
}
export { Faq, default as FaqComponent } from './Faq';
export type { FaqItem, FaqProps } from './Faq';