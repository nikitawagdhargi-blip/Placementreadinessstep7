import { useState } from 'react'

function Filters({ onFilterChange, filters }) {
  const handleChange = (e) => {
    const { name, value } = e.target
    onFilterChange({ ...filters, [name]: value })
  }

  const handleClear = () => {
    onFilterChange({
      keyword: '',
      location: '',
      mode: '',
      experience: '',
      source: '',
      matchThreshold: '',
      status: ''
    })
  }

  const hasActiveFilters = Object.values(filters).some(v => v !== '')

  return (
    <section className="filters-section">
      <div className="filters-grid">
        <div className="filter-group">
          <label htmlFor="keyword">Keyword</label>
          <input
            type="text"
            id="keyword"
            name="keyword"
            placeholder="Search by title, company..."
            value={filters.keyword}
            onChange={handleChange}
          />
        </div>
        
        <div className="filter-group">
          <label htmlFor="location">Location</label>
          <select id="location" name="location" value={filters.location} onChange={handleChange}>
            <option value="">All Locations</option>
            <option value="remote">Remote</option>
            <option value="hybrid">Hybrid</option>
            <option value="onsite">On-site</option>
          </select>
        </div>
        
        <div className="filter-group">
          <label htmlFor="mode">Mode</label>
          <select id="mode" name="mode" value={filters.mode} onChange={handleChange}>
            <option value="">All Modes</option>
            <option value="full-time">Full-time</option>
            <option value="part-time">Part-time</option>
            <option value="contract">Contract</option>
            <option value="internship">Internship</option>
          </select>
        </div>
        
        <div className="filter-group">
          <label htmlFor="experience">Experience</label>
          <select id="experience" name="experience" value={filters.experience} onChange={handleChange}>
            <option value="">All Levels</option>
            <option value="entry">Entry Level</option>
            <option value="mid">Mid Level</option>
            <option value="senior">Senior Level</option>
          </select>
        </div>
        
        <div className="filter-group">
          <label htmlFor="source">Source</label>
          <select id="source" name="source" value={filters.source} onChange={handleChange}>
            <option value="">All Sources</option>
            <option value="linkedin">LinkedIn</option>
            <option value="indeed">Indeed</option>
            <option value="company">Company Website</option>
            <option value="referral">Referral</option>
          </select>
        </div>
        
        <div className="filter-group">
          <label htmlFor="matchThreshold">Match Threshold</label>
          <select id="matchThreshold" name="matchThreshold" value={filters.matchThreshold} onChange={handleChange}>
            <option value="">All Matches</option>
            <option value="90">90%+ Match</option>
            <option value="75">75%+ Match</option>
            <option value="50">50%+ Match</option>
          </select>
        </div>
        
        <div className="filter-group">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" value={filters.status} onChange={handleChange}>
            <option value="">All Statuses</option>
            <option value="Not Applied">Not Applied</option>
            <option value="Applied">Applied</option>
            <option value="Rejected">Rejected</option>
            <option value="Selected">Selected</option>
          </select>
        </div>
      </div>
      
      <div className="filter-actions">
        <button 
          className="btn btn-secondary" 
          onClick={handleClear}
          disabled={!hasActiveFilters}
        >
          Clear Filters
        </button>
      </div>
    </section>
  )
}

export default Filters
