import { motion } from 'framer-motion'
import { ReactNode } from 'react'

type Variant = 'primary' | 'outline' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps {
  variant?: Variant
  size?: Size
  children: ReactNode
  onClick?: () => void
  href?: string
  target?: string
  rel?: string
  className?: string
  type?: 'button' | 'submit'
}

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-gold text-onyx font-semibold hover:bg-deep-gold border border-gold',
  outline:
    'bg-transparent text-gold font-semibold border border-gold hover:bg-gold hover:text-onyx',
  ghost:
    'bg-transparent text-white font-semibold border border-white/40 hover:border-white hover:bg-white/5',
}

const sizeClasses: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm gap-1.5',
  md: 'px-6 py-3 text-base gap-2',
  lg: 'px-8 py-4 text-base gap-2',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  onClick,
  href,
  target,
  rel,
  className = '',
  type = 'button',
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center rounded-sm transition-colors duration-200 tracking-wide ${variantClasses[variant]} ${sizeClasses[size]} ${className}`

  const motionProps = {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
    transition: { duration: 0.15 },
  }

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        className={classes}
        {...motionProps}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={classes}
      {...motionProps}
    >
      {children}
    </motion.button>
  )
}
