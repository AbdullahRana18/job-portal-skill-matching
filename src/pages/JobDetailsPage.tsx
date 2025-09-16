import { useParams } from 'react-router-dom'
import { useMemo } from 'react'
import { useJobs } from '../context/JobsContext'
import { useAuth } from '../context/AuthContext'
import Button from '../components/ui/Button'
import Tag from '../components/ui/Tag'
import { calculateMatchScore, highlightMatchedSkills } from '../utils/skillMatch'

export default function JobDetailsPage() {
  const { id } = useParams()
  const { getJob, applyToJob } = useJobs()
  const { user } = useAuth()
  const job = getJob(id as string)

  const matchScore = useMemo(() => {
    if (!job) return 0
    if (!user || user.role !== 'seeker') return 0
    return calculateMatchScore(user.skills, job.skills)
  }, [job, user])

  if (!job) return <p>Job not found.</p>

  const onApply = () => {
    if (!user || user.role !== 'seeker') return alert('Please login as a Job Seeker to apply.')
    applyToJob(job.id, user.id, user.skills)
    alert('Applied successfully!')
  }

  const skills = highlightMatchedSkills(user?.role === 'seeker' ? user.skills : [], job.skills)

  return (
    <div className="mx-auto max-w-3xl">
      <div className="rounded border bg-white p-6">
        <h1 className="text-2xl font-bold">{job.title}</h1>
        <p className="text-gray-600">{job.company} • {job.location}</p>
        <p className="mt-2 text-sm text-gray-700">Salary: ${job.salaryMin.toLocaleString()} - ${job.salaryMax.toLocaleString()}</p>
        {user?.role === 'seeker' && <p className="mt-2 text-sm">Match Score: <span className="font-semibold">{matchScore}%</span></p>}
        <div className="mt-4 flex flex-wrap gap-2">
          {skills.map((s) => (
            <Tag key={s.skill} text={s.skill} active={s.matched} />
          ))}
        </div>
        <p className="mt-4 whitespace-pre-line text-gray-800">{job.description}</p>
        <div className="mt-6">
          <Button onClick={onApply}>Apply</Button>
        </div>
      </div>
    </div>
  )
}


