import type { InputHTMLAttributes } from 'react'

type Props = InputHTMLAttributes<HTMLInputElement> & { label?: string; hint?: string }

export default function Input({ label, hint, className = '', ...props }: Props) {
  return (
    <label className="block text-sm">
      {label && <span className="mb-1 block text-gray-700">{label}</span>}
      <input {...props} className={`w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`} />
      {hint && <span className="mt-1 block text-xs text-gray-500">{hint}</span>}
    </label>
  )
}


