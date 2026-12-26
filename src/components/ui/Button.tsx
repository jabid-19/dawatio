'use client'

import { motion } from 'motion/react'
import { cn } from '@/lib/utils'
import { ButtonHTMLAttributes, forwardRef } from 'react'

const VARIANTS = {
  accent: 'bg-accent text-white hover:bg-accent-hover',
  ghost: 'bg-transparent text-ink hover:bg-border',
  outline: 'border-2 border-border bg-surface text-ink hover:border-ink',
  danger: 'bg-danger text-white hover:opacity-90',
}

const SIZES = {
  sm: 'px-4 text-sm h-10',
  md: 'px-6 text-base h-12',
  lg: 'px-8 text-lg h-14',
}

interface ButtonStyle {
  variant?: keyof typeof VARIANTS
  size?: keyof typeof SIZES
  className?: string
}

// Also used to make a link look like a button
export function buttonClass({ variant = 'accent', size = 'md', className }: ButtonStyle = {}) {
  return cn(
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none',
    VARIANTS[variant],
    SIZES[size],
    className,
  )
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, ButtonStyle {
  loading?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading, disabled, children, ...props }, ref) => (
    <motion.button
      ref={ref}
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
      className={buttonClass({ variant, size, className })}
      disabled={disabled || loading}
      {...(props as object)}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : null}
      {children}
    </motion.button>
  )
)
Button.displayName = 'Button'
export default Button
