import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary';
}

export function Button({ variant = 'default', className = '', children, ...props }: ButtonProps) {
  const base = 'px-4 py-2 rounded-md text-sm font-medium transition-all duration-150 active:scale-95';
  const styles = variant === 'primary'
    ? 'bg-[var(--brand)] text-black hover:opacity-90'
    : 'bg-surface-elevated border border-border hover:bg-gray-100 dark:hover:bg-slate-700';
  return (
    <button className={`${base} ${styles} ${className} disabled:opacity-50 disabled:cursor-not-allowed`} {...props}>
      {children}
    </button>
  );
}
// TODO: 根据 Figma 补充 hover/pressed/focus 状态、具体尺寸与颜色
