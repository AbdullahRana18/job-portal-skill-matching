import { Link } from 'react-router-dom'

export default function LandingPage() {
  return (
    <section className="mx-auto max-w-6xl py-12 sm:py-16 lg:py-20">
      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900">Find your next role with smart skill matching</h1>
        <p className="mt-3 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">Search thousands of curated jobs and see how well your skills align—instantly.</p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link to="/jobs" className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700">Browse Jobs</Link>
          <Link to="/auth/register" className="inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-medium text-gray-900 hover:bg-gray-100">Get Started</Link>
        </div>
      </div>
      <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {['Engineering', 'Design', 'Product', 'Marketing', 'Data', 'Sales', 'Customer Success', 'Operations'].map((c) => (
          <Link key={c} to={`/jobs?category=${encodeURIComponent(c)}`} className="rounded-lg border bg-white px-4 py-3 text-sm text-gray-800 hover:border-gray-300">
            {c}
          </Link>
        ))}
      </div>
    </section>
  )
}


