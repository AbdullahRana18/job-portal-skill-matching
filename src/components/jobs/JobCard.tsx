import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Tag from '../ui/Tag'
import type { Job } from '../../utils/types'

export default function JobCard({ job }: { job: Job }) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded border bg-white p-4 shadow-sm hover:shadow">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
          <p className="text-sm text-gray-600">{job.company} • {job.location}</p>
        </div>
        <span className="text-sm text-gray-500">${job.salaryMin.toLocaleString()} - ${job.salaryMax.toLocaleString()}</span>
      </div>
      <p className="mt-3 line-clamp-2 text-sm text-gray-700">{job.description}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {job.skills.slice(0, 5).map((s) => (
          <Tag key={s} text={s} />
        ))}
      </div>
      <div className="mt-4">
        <Link to={`/jobs/${job.id}`} className="text-blue-600 hover:underline text-sm">View details</Link>
      </div>
    </motion.div>
  )
}


