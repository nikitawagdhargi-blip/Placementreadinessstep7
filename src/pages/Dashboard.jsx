import { useState, useMemo } from 'react'
import { useJobs } from '../context/JobContext'
import JobCard from '../components/JobCard'
import Filters from '../components/Filters'

function Dashboard() {
  const { filterJobs } = useJobs()
  const [filters, setFilters] = useState({
    keyword: '',
    location: '',
    mode: '',
    experience: '',
    source: '',
    matchThreshold: '',
    status: ''
  })

  const filteredJobs = useMemo(() => {
    return filterJobs(filters)
  }, [filters, filterJobs])

  return (
    <>
      <section className="page-header">
        <h1>Job Dashboard</h1>
        <p>Find and track your job applications</p>
      </section>

      <Filters filters={filters} onFilterChange={setFilters} />

      <section className="jobs-section">
        <div style={{ marginBottom: '16px', color: 'var(--text-secondary)' }}>
          Showing {filteredJobs.length} job{filteredJobs.length !== 1 ? 's' : ''}
        </div>
        <div className="jobs-grid">
          {filteredJobs.length > 0 ? (
            filteredJobs.map(job => <JobCard key={job.id} job={job} />)
          ) : (
            <div className="no-results" style={{ gridColumn: '1 / -1' }}>
              <p>No jobs match your filters.</p>
              <button className="btn btn-secondary" onClick={() => setFilters({
                keyword: '', location: '', mode: '', experience: '', source: '', matchThreshold: '', status: ''
              })}>
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export default Dashboard
