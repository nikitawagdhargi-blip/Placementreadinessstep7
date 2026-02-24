import { NavLink } from 'react-router-dom'
import ToastContainer from './ToastContainer'

function Layout({ children }) {
  return (
    <>
      <nav className="navbar">
        <div className="nav-brand">
          <svg className="logo" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
          </svg>
          <span>JobTracker</span>
        </div>
        <div className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/saved">Saved Jobs</NavLink>
          <NavLink to="/digest">Digest</NavLink>
        </div>
      </nav>

      <main className="main-content">
        {children}
      </main>

      <ToastContainer />
    </>
  )
}

export default Layout
