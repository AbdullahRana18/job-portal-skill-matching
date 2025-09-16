import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useJobs } from '../../context/JobsContext'

export default function EmployerDashboardPage() {
  const { user } = useAuth()
  const { jobs, applicantsByJobId } = useJobs()
  if (!user || user.role !== 'employer') return <p>Please login as an Employer.</p>

  const myJobs = jobs.filter((j) => true) // In mock, show all to simplify

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Employer Dashboard</h1>
        <Link to="/employer/post" className="text-blue-600">Post a Job</Link>
      </div>
      <div className="mt-4 grid gap-4">
        {myJobs.map((job) => (
          <div key={job.id} className="rounded border bg-white p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">{job.title}</h3>
                <p className="text-sm text-gray-600">{job.company} • {job.location}</p>
              </div>
              <span className="text-sm text-gray-600">Applicants: {(applicantsByJobId[job.id] || []).length}</span>
            </div>
            <ul className="mt-2 text-sm text-gray-700">
              {(applicantsByJobId[job.id] || []).map((a) => (
                <li key={a.id}>Applicant {a.userId.slice(0, 6)} — Match {a.matchScore}%</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}


