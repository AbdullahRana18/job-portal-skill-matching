import { useState } from 'react'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import { useJobs } from '../../context/JobsContext'
import { useNavigate } from 'react-router-dom'

export default function PostJobPage() {
  const { postJob } = useJobs()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [company, setCompany] = useState('')
  const [location, setLocation] = useState('Remote')
  const [category, setCategory] = useState('Engineering')
  const [skills, setSkills] = useState('')
  const [salaryMin, setSalaryMin] = useState<number | ''>('')
  const [salaryMax, setSalaryMax] = useState<number | ''>('')
  const [description, setDescription] = useState('')

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const job = postJob({
      title,
      company,
      location,
      category,
      skills: skills.split(',').map((s) => s.trim()).filter(Boolean),
      salaryMin: Number(salaryMin || 0),
      salaryMax: Number(salaryMax || 0),
      description,
    })
    navigate(`/jobs/${job.id}`)
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-4 text-xl font-semibold">Post a Job</h1>
      <form onSubmit={onSubmit} className="space-y-3 rounded border bg-white p-4">
        <Input label="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <Input label="Company" value={company} onChange={(e) => setCompany(e.target.value)} required />
        <Input label="Location" value={location} onChange={(e) => setLocation(e.target.value)} required />
        <Input label="Category" value={category} onChange={(e) => setCategory(e.target.value)} required />
        <Input label="Skills" value={skills} onChange={(e) => setSkills(e.target.value)} hint="Comma separated" />
        <div className="grid grid-cols-2 gap-3">
          <Input label="Salary Min" type="number" value={salaryMin} onChange={(e) => setSalaryMin(e.target.value ? Number(e.target.value) : '')} />
          <Input label="Salary Max" type="number" value={salaryMax} onChange={(e) => setSalaryMax(e.target.value ? Number(e.target.value) : '')} />
        </div>
        <label className="block text-sm">
          <span className="mb-1 block text-gray-700">Description</span>
          <textarea className="w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" rows={6} value={description} onChange={(e) => setDescription(e.target.value)} />
        </label>
        <Button type="submit" className="w-full">Create Job</Button>
      </form>
    </div>
  )
}





