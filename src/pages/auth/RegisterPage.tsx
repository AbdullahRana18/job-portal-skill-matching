import { useState } from 'react'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import { useAuth } from '../../context/AuthContext'

export default function RegisterPage() {
  const { register } = useAuth()
  const [role, setRole] = useState<'seeker' | 'employer'>('seeker')
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    register(role, email, name, { company })
  }

  return (
    <div className="mx-auto max-w-md">
      <h1 className="mb-4 text-xl font-semibold">Create account</h1>
      <form onSubmit={onSubmit} className="space-y-3 rounded border bg-white p-4">
        <div className="flex gap-3 text-sm">
          <label className="flex items-center gap-2">
            <input type="radio" checked={role === 'seeker'} onChange={() => setRole('seeker')} /> Seeker
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" checked={role === 'employer'} onChange={() => setRole('employer')} /> Employer
          </label>
        </div>
        <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} required />
        {role === 'employer' && <Input label="Company" value={company} onChange={(e) => setCompany(e.target.value)} />}
        <Button type="submit" className="w-full">Create account</Button>
      </form>
    </div>
  )
}





