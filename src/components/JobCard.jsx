import { useJobs } from '../context/JobContext'

function JobCard({ job, isSavedPage = false }) {
  const { getJobStatus, setJobStatus, toggleSavedJob, isJobSaved } = useJobs()
  
  const status = getJobStatus(job.id)
  const saved = isJobSaved(job.id)
  const matchClass = job.matchScore >= 90 ? 'high' : job.matchScore >= 70 ? 'medium' : 'low'

  const statuses = ['Not Applied', 'Applied', 'Rejected', 'Selected']

  const formatLocation = (location) => {
    const map = { remote: 'Remote', hybrid: 'Hybrid', onsite: 'On-site' }
    return map[location] || location
  }

  const formatMode = (mode) => {
    return mode.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('-')
  }

  const formatExperience = (exp) => {
    const map = { entry: 'Entry Level', mid: 'Mid Level', senior: 'Senior Level' }
    return map[exp] || exp
  }

  const formatSource = (source) => {
    const map = { linkedin: 'LinkedIn', indeed: 'Indeed', company: 'Company', referral: 'Referral' }
    return map[source] || source
  }

  return (
    <div className="job-card">
      <div className="job-header">
        <div>
          <h3 className="job-title">{job.title}</h3>
          <div className="job-company">{job.company}</div>
        </div>
        <button 
          className={`job-save-btn ${saved ? 'saved' : ''}`}
          onClick={() => toggleSavedJob(job.id)}
          aria-label={saved ? 'Remove from saved' : 'Save job'}
        >
          <svg viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
          </svg>
        </button>
      </div>
      
      <div className="job-details">
        <span className="job-tag">📍 {formatLocation(job.location)}</span>
        <span className="job-tag">💼 {formatMode(job.mode)}</span>
        <span className="job-tag">🎯 {formatExperience(job.experience)}</span>
        <span className="job-tag">📡 {formatSource(job.source)}</span>
        <span className={`job-match ${matchClass}`}>{job.matchScore}% Match</span>
      </div>
      
      <p className="job-description">{job.description}</p>
      
      <div className="job-footer">
        <div className="job-status-section">
          <span className="job-status-label">Application Status</span>
          <div className="status-btn-group">
            {statuses.map(s => (
              <button
                key={s}
                className={`status-btn ${s === status ? 'active' : ''}`}
                data-status={s}
                onClick={() => setJobStatus(job.id, s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default JobCard
