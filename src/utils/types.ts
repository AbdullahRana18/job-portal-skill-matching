export type UserRole = 'seeker' | 'employer'

export interface UserProfile {
  id: string
  role: UserRole
  name: string
  email: string
  skills: string[]
  appliedJobIds: string[]
  cvFileName?: string
}

export interface EmployerProfile {
  id: string
  role: 'employer'
  name: string
  email: string
  company: string
  postedJobIds: string[]
}

export interface Job {
  id: string
  title: string
  company: string
  location: string
  category: string
  skills: string[]
  salaryMin: number
  salaryMax: number
  description: string
  createdAt: string
}

export interface Applicant {
  id: string
  userId: string
  jobId: string
  appliedAt: string
  matchScore: number
}

export interface JobFilters {
  query: string
  location: string
  category: string
  skills: string[]
  salaryMin?: number
  salaryMax?: number
}


