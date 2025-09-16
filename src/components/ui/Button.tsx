import type { ComponentProps } from 'react'
import { motion } from 'framer-motion'

type MotionButtonProps = ComponentProps<typeof motion.button>
type Props = Omit<MotionButtonProps, 'ref' | 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onDragOver'> & {
  variant?: 'primary' | 'secondary' | 'ghost'
}

export default function Button({ variant = 'primary', className = '', ...props }: Props) {
  const variants: Record<NonNullable<Props['variant']>, string> = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200',
    ghost: 'bg-transparent text-gray-900 hover:bg-gray-100',
  }
  const { onDrag, onDragStart, onDragEnd, onDragOver, ...rest } = props as any
  return (
    <motion.button whileTap={{ scale: 0.97 }} {...rest} className={`px-4 py-2 rounded transition ${variants[variant]} ${className}`} />
  )
}

export { Button }


