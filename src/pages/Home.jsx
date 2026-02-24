import { Link } from 'react-router-dom'

function Home() {
  return (
    <>
      <section className="hero">
        <h1>Track Your Job Applications</h1>
        <p>Stay organized and never miss an opportunity</p>
        <Link to="/dashboard" className="btn btn-primary">Go to Dashboard</Link>
      </section>

      <section className="features">
        <div className="feature-card">
          <div className="feature-icon">📊</div>
          <h3>Status Tracking</h3>
          <p>Track application status: Not Applied, Applied, Rejected, or Selected</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🔔</div>
          <h3>Smart Notifications</h3>
          <p>Get notified when you update job statuses</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">💾</div>
          <h3>Persistent Storage</h3>
          <p>Your data persists across sessions with localStorage</p>
        </div>
      </section>
    </>
  )
}

export default Home
