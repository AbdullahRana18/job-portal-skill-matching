import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'

export default function ProfilePage() {
  const { user, updateSkills, updateCv } = useAuth()
  const [skillInput, setSkillInput] = useState((user?.role === 'seeker' ? user.skills : []).join(', '))
  const [cvName, setCvName] = useState(user?.role === 'seeker' ? user.cvFileName || '' : '')

  if (!user || user.role !== 'seeker') return <p>Please login as a Job Seeker.</p>

  const onSave = (e: React.FormEvent) => {
    e.preventDefault()
    const skills = skillInput.split(',').map((s) => s.trim()).filter(Boolean)
    updateSkills(skills)
    if (cvName) updateCv(cvName)
  }

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="mb-4 text-xl font-semibold">Your Profile</h1>
      <div className="rounded border bg-white p-4">
        <p className="text-sm text-gray-600">Name: {user.name}</p>
        <p className="text-sm text-gray-600">Email: {user.email}</p>
      </div>
      <form onSubmit={onSave} className="mt-4 space-y-3 rounded border bg-white p-4">
        <Input label="Skills" value={skillInput} onChange={(e) => setSkillInput(e.target.value)} hint="Comma separated (React, TypeScript, Tailwind)" />
        <label className="block text-sm">
          <span className="mb-1.5 block text-gray-700">CV (filename only for demo)</span>
          <input className="w-full rounded border border-gray-300 px-3 py-2" placeholder="e.g. resume-jane.pdf" value={cvName} onChange={(e) => setCvName(e.target.value)} />
          {cvName && <span className="mt-1 block text-xs text-gray-500">Saved as: {cvName}</span>}
        </label>
        <Button type="submit">Save</Button>
      </form>
    </div>
  )
}


