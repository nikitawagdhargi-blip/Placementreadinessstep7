import { useJobs } from '../context/JobContext'
import { Link } from 'react-router-dom'

function Digest() {
  const { getStats, getStatusHistoryData } = useJobs()
  const stats = getStats()
  const history = getStatusHistoryData()

  const icons = {
    'Applied': '📤',
    'Rejected': '❌',
    'Selected': '✅',
    'Not Applied': '📝'
  }

  const formatDate = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <>
      <section className="page-header">
        <h1>Activity Digest</h1>
        <p>Your job application activity overview</p>
      </section>

      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Total Jobs</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.applied}</div>
            <div className="stat-label">Applied</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.selected}</div>
            <div className="stat-label">Selected</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.rejected}</div>
            <div className="stat-label">Rejected</div>
          </div>
        </div>
      </section>

      <section className="updates-section">
        <h2>Recent Status Updates</h2>
        {history.length > 0 ? (
          <div className="updates-list">
            {history.map((update, index) => (
              <div key={`${update.jobId}-${index}`} className={`update-item status-${update.status.toLowerCase().replace(' ', '-')}`}>
                <div className="update-icon">{icons[update.status] || '📝'}</div>
                <div className="update-content">
                  <div className="update-title">{update.title}</div>
                  <div className="update-company">{update.company}</div>
                </div>
                <div className="update-meta">
                  <span className={`status-badge ${update.status.toLowerCase().replace(' ', '-')}`}>
                    {update.status}
                  </span>
                  <span className="update-date">{formatDate(update.timestamp)}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-results">
            <p>No status updates yet. Start tracking your applications on the dashboard.</p>
            <Link to="/dashboard" className="btn btn-primary">Go to Dashboard</Link>
          </div>
        )}
      </section>
    </>
  )
}

export default Digest
