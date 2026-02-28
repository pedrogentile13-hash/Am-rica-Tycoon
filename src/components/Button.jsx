import React from 'react';

const VARIANTS = {
  primary: 'bg-gold hover:bg-gold-light text-slate-950 font-bold shadow-[0_0_16px_#D4AF3766] hover:shadow-[0_0_28px_#D4AF37AA]',
  secondary: 'bg-slate-700 hover:bg-slate-600 text-white border border-slate-600',
  danger: 'bg-red-600/80 hover:bg-red-500 text-white border border-red-500/50',
  ghost: 'bg-transparent hover:bg-white/10 text-slate-300 hover:text-white border border-white/10',
  neon: 'bg-neon-green/10 hover:bg-neon-green/20 text-neon-green border border-neon-green/40 shadow-[0_0_10px_#39FF1433]',
};

const SIZES = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
  xl: 'px-8 py-4 text-lg',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  loading = false,
  onClick,
  type = 'button',
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center gap-2 rounded-xl font-semibold
        transition-all duration-200 select-none
        ${VARIANTS[variant]}
        ${SIZES[size]}
        ${disabled || loading ? 'opacity-50 cursor-not-allowed' : 'active:scale-95'}
        ${className}
      `}
    >
      {loading && (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}
      {children}
    </button>
  );
}
