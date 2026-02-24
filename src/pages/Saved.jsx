import { useJobs } from '../context/JobContext'
import JobCard from '../components/JobCard'
import { Link } from 'react-router-dom'

function Saved() {
  const { getSavedJobsData } = useJobs()
  const savedJobs = getSavedJobsData()

  return (
    <>
      <section className="page-header">
        <h1>Saved Jobs</h1>
        <p>Your bookmarked job opportunities</p>
      </section>

      <section className="jobs-section">
        {savedJobs.length > 0 ? (
          <div className="jobs-grid">
            {savedJobs.map(job => <JobCard key={job.id} job={job} isSavedPage={true} />)}
          </div>
        ) : (
          <div className="no-results">
            <p>No saved jobs yet. Go to the dashboard to save jobs.</p>
            <Link to="/dashboard" className="btn btn-primary">Browse Jobs</Link>
          </div>
        )}
      </section>
    </>
  )
}

export default Saved
