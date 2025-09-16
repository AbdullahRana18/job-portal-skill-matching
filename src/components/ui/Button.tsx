import type { ButtonHTMLAttributes } from 'react'
import { motion } from 'framer-motion'

type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onDrag'> & { variant?: 'primary' | 'secondary' | 'ghost' }

export default function Button({ variant = 'primary', className = '', ...props }: Props) {
  const variants: Record<NonNullable<Props['variant']>, string> = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200',
    ghost: 'bg-transparent text-gray-900 hover:bg-gray-100',
  }
  return (
    <motion.button whileTap={{ scale: 0.97 }} {...props} className={`px-4 py-2 rounded transition ${variants[variant]} ${className}`} />
  )
}


