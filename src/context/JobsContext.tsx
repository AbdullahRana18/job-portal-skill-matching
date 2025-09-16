import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { v4 as uuid } from 'uuid'
import type { Applicant, Job, JobFilters } from '../utils/types'
import { calculateMatchScore } from '../utils/skillMatch'

interface JobsContextValue {
  jobs: Job[]
  applicantsByJobId: Record<string, Applicant[]>
  filters: JobFilters
  setFilters: (f: JobFilters) => void
  searchJobs: (f: JobFilters) => Job[]
  postJob: (job: Omit<Job, 'id' | 'createdAt'>) => Job
  applyToJob: (jobId: string, userId: string, userSkills: string[]) => Applicant
  getJob: (id: string) => Job | undefined
}

const JobsContext = createContext<JobsContextValue | undefined>(undefined)

const JOBS_KEY = 'jp_jobs'
const APPLICANTS_KEY = 'jp_applicants'

const seedJobs: Job[] = [
  {
    id: uuid(),
    title: 'Frontend Developer',
    company: 'TechNova',
    location: 'Remote',
    category: 'Engineering',
    skills: ['React', 'TypeScript', 'Tailwind', 'Vite'],
    salaryMin: 70000,
    salaryMax: 110000,
    description: 'Build delightful UIs in React and collaborate with a cross-functional team.',
    createdAt: new Date().toISOString(),
  },
  {
    id: uuid(),
    title: 'Backend Engineer',
    company: 'DataForge',
    location: 'New York, NY',
    category: 'Engineering',
    skills: ['Node.js', 'PostgreSQL', 'Docker'],
    salaryMin: 90000,
    salaryMax: 140000,
    description: 'Design scalable APIs and services with Node.js and PostgreSQL.',
    createdAt: new Date().toISOString(),
  },
]

export function JobsProvider({ children }: { children: React.ReactNode }) {
  const [jobs, setJobs] = useState<Job[]>([])
  const [applicantsByJobId, setApplicantsByJobId] = useState<Record<string, Applicant[]>>({})
  const [filters, setFilters] = useState<JobFilters>({ query: '', location: '', category: '', skills: [], salaryMin: undefined, salaryMax: undefined })

  useEffect(() => {
    const rawJobs = localStorage.getItem(JOBS_KEY)
    const rawApplicants = localStorage.getItem(APPLICANTS_KEY)
    setJobs(rawJobs ? JSON.parse(rawJobs) : seedJobs)
    setApplicantsByJobId(rawApplicants ? JSON.parse(rawApplicants) : {})
  }, [])

  useEffect(() => {
    localStorage.setItem(JOBS_KEY, JSON.stringify(jobs))
  }, [jobs])

  useEffect(() => {
    localStorage.setItem(APPLICANTS_KEY, JSON.stringify(applicantsByJobId))
  }, [applicantsByJobId])

  const searchJobs = (f: JobFilters): Job[] => {
    const query = f.query.trim().toLowerCase()
    const skillsSet = new Set(f.skills.map((s) => s.trim().toLowerCase()).filter(Boolean))
    return jobs.filter((j) => {
      const matchesQuery = !query || [j.title, j.company, j.description].some((t) => t.toLowerCase().includes(query))
      const matchesLocation = !f.location || j.location.toLowerCase().includes(f.location.trim().toLowerCase())
      const matchesCategory = !f.category || j.category.toLowerCase() === f.category.trim().toLowerCase()
      const matchesSkills = skillsSet.size === 0 || j.skills.some((s) => skillsSet.has(s.toLowerCase()))
      const matchesSalaryMin = f.salaryMin == null || j.salaryMax >= f.salaryMin
      const matchesSalaryMax = f.salaryMax == null || j.salaryMin <= f.salaryMax
      return matchesQuery && matchesLocation && matchesCategory && matchesSkills && matchesSalaryMin && matchesSalaryMax
    })
  }

  const postJob = (job: Omit<Job, 'id' | 'createdAt'>): Job => {
    const newJob: Job = { ...job, id: uuid(), createdAt: new Date().toISOString() }
    setJobs((prev) => [newJob, ...prev])
    return newJob
  }

  const applyToJob = (jobId: string, userId: string, userSkills: string[]): Applicant => {
    const job = jobs.find((j) => j.id === jobId)
    if (!job) throw new Error('Job not found')
    const matchScore = calculateMatchScore(userSkills, job.skills)
    const applicant: Applicant = { id: uuid(), userId, jobId, appliedAt: new Date().toISOString(), matchScore }
    setApplicantsByJobId((prev) => ({ ...prev, [jobId]: [applicant, ...(prev[jobId] || [])] }))
    return applicant
  }

  const value = useMemo<JobsContextValue>(
    () => ({
      jobs,
      applicantsByJobId,
      filters,
      setFilters,
      searchJobs,
      postJob,
      applyToJob,
      getJob: (id: string) => jobs.find((j) => j.id === id),
    }),
    [jobs, applicantsByJobId, filters],
  )

  return <JobsContext.Provider value={value}>{children}</JobsContext.Provider>
}

export function useJobs() {
  const ctx = useContext(JobsContext)
  if (!ctx) throw new Error('useJobs must be used within JobsProvider')
  return ctx
}


