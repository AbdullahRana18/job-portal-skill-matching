import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Input from '../components/ui/Input'
import JobCard from '../components/jobs/JobCard'
import { useJobs } from '../context/JobsContext'

export default function JobsPage() {
  const { searchJobs, filters, setFilters } = useJobs()
  const [params] = useSearchParams()
  const [skillsInput, setSkillsInput] = useState('')

  useEffect(() => {
    const category = params.get('category') || ''
    if (category) setFilters({ ...filters, category })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const jobs = useMemo(() => searchJobs(filters), [filters, searchJobs])

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
      <aside className="md:col-span-3 space-y-3">
        <Input label="Search" placeholder="Search jobs or companies" value={filters.query} onChange={(e) => setFilters({ ...filters, query: e.target.value })} />
        <Input label="Location" placeholder="e.g. Remote, New York" value={filters.location} onChange={(e) => setFilters({ ...filters, location: e.target.value })} />
        <Input label="Category" placeholder="e.g. Engineering" value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })} />
        <Input label="Skills" placeholder="Comma separated (React, Node)" value={skillsInput} onChange={(e) => setSkillsInput(e.target.value)} onBlur={() => setFilters({ ...filters, skills: skillsInput.split(',').map((s) => s.trim()).filter(Boolean) })} />
        <div className="grid grid-cols-2 gap-3">
          <Input label="Min Salary" type="number" value={filters.salaryMin ?? ''} onChange={(e) => setFilters({ ...filters, salaryMin: e.target.value ? Number(e.target.value) : undefined })} />
          <Input label="Max Salary" type="number" value={filters.salaryMax ?? ''} onChange={(e) => setFilters({ ...filters, salaryMax: e.target.value ? Number(e.target.value) : undefined })} />
        </div>
      </aside>
      <section className="md:col-span-9 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold">{jobs.length} jobs</h1>
          {filters.category && <span className="text-sm text-gray-600">Category: {filters.category}</span>}
        </div>
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </section>
    </div>
  )
}


