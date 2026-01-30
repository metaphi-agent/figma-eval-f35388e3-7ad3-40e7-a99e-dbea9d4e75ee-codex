import type { ButtonHTMLAttributes, ReactNode } from 'react'
import clsx from 'clsx'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  isLoading?: boolean
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-[8px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/30 disabled:opacity-50 disabled:pointer-events-none'

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#473BF0] text-white hover:bg-[#3E33D9] active:bg-[#342BC0]',
  secondary:
    'bg-white text-[#161C2D] ring-1 ring-[#E7E9ED] hover:bg-slate-50 active:bg-slate-100',
  ghost:
    'bg-transparent text-[#161C2D] hover:bg-slate-900/5 active:bg-slate-900/10',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-10 px-5 text-[15px] leading-[26px] tracking-[-0.1px]',
  md: 'h-[50px] px-6 text-[17px] leading-8 tracking-[-0.6px]',
  lg: 'h-[59px] px-7 text-[17px] leading-8 tracking-[-0.6px]',
}

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  leftIcon,
  rightIcon,
  isLoading,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(base, variantClasses[variant], sizeClasses[size], className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {leftIcon}
      <span className="whitespace-nowrap">
        {isLoading ? 'Loading…' : children}
      </span>
      {rightIcon}
    </button>
  )
}
