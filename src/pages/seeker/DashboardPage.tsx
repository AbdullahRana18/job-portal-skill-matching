import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useJobs } from '../../context/JobsContext'
import { calculateMatchScore } from '../../utils/skillMatch'
import JobCard from '../../components/jobs/JobCard'

export default function DashboardPage() {
  const { user } = useAuth()
  const { jobs } = useJobs()

  if (!user || user.role !== 'seeker') return <p>Please login as a Job Seeker.</p>

  const ranked = [...jobs]
    .map((j) => ({ job: j, score: calculateMatchScore(user.skills, j.skills) }))
    .sort((a, b) => b.score - a.score)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Welcome, {user.name}</h1>
        <Link to="/seeker/profile" className="text-sm text-blue-600 hover:underline">Edit Profile</Link>
      </div>
      <div className="rounded border bg-white p-4">
        <p className="text-sm text-gray-700">Your skills: {user.skills.join(', ') || 'None yet'}</p>
      </div>
      <h2 className="text-lg font-semibold">Recommended Jobs</h2>
      <div className="grid gap-4">
        {ranked.map(({ job, score }) => (
          <div key={job.id} className="relative">
            <div className="absolute right-3 top-3 rounded-full bg-blue-600 px-2 py-0.5 text-xs font-medium text-white">{score}% match</div>
            <JobCard job={job} />
          </div>
        ))}
      </div>
    </div>
  )
}





