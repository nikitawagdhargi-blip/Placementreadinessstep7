import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { jobsData } from '../data/jobs'

const JobContext = createContext()

const STORAGE_KEYS = {
  JOB_STATUS: 'jobTrackerStatus',
  SAVED_JOBS: 'jobTrackerSaved',
  STATUS_HISTORY: 'jobTrackerHistory'
}

export function JobProvider({ children }) {
  const [jobStatuses, setJobStatuses] = useState({})
  const [savedJobs, setSavedJobs] = useState([])
  const [statusHistory, setStatusHistory] = useState([])
  const [toasts, setToasts] = useState([])

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const storedStatuses = localStorage.getItem(STORAGE_KEYS.JOB_STATUS)
      const storedSaved = localStorage.getItem(STORAGE_KEYS.SAVED_JOBS)
      const storedHistory = localStorage.getItem(STORAGE_KEYS.STATUS_HISTORY)

      if (storedStatuses) setJobStatuses(JSON.parse(storedStatuses))
      if (storedSaved) setSavedJobs(JSON.parse(storedSaved))
      if (storedHistory) setStatusHistory(JSON.parse(storedHistory))
    } catch (error) {
      console.warn('Error loading from localStorage:', error)
    }
  }, [])

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.JOB_STATUS, JSON.stringify(jobStatuses))
    } catch (error) {
      console.warn('Error saving job statuses:', error)
    }
  }, [jobStatuses])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SAVED_JOBS, JSON.stringify(savedJobs))
    } catch (error) {
      console.warn('Error saving saved jobs:', error)
    }
  }, [savedJobs])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.STATUS_HISTORY, JSON.stringify(statusHistory))
    } catch (error) {
      console.warn('Error saving status history:', error)
    }
  }, [statusHistory])

  const getJobStatus = useCallback((jobId) => {
    return jobStatuses[jobId] || 'Not Applied'
  }, [jobStatuses])

  const setJobStatus = useCallback((jobId, status) => {
    const job = jobsData.find(j => j.id === jobId)
    if (!job) return

    setJobStatuses(prev => ({ ...prev, [jobId]: status }))

    // Add to history if not "Not Applied"
    if (status !== 'Not Applied') {
      setStatusHistory(prev => {
        const newEntry = {
          jobId,
          title: job.title,
          company: job.company,
          status,
          timestamp: new Date().toISOString()
        }
        const updated = [newEntry, ...prev].slice(0, 50)
        return updated
      })
      showToast(`Status updated: ${status}`, 'success')
    }
  }, [])

  const toggleSavedJob = useCallback((jobId) => {
    setSavedJobs(prev => {
      const isSaved = prev.includes(jobId)
      if (isSaved) {
        showToast('Job removed from saved', 'info')
        return prev.filter(id => id !== jobId)
      } else {
        showToast('Job saved', 'success')
        return [...prev, jobId]
      }
    })
  }, [])

  const isJobSaved = useCallback((jobId) => {
    return savedJobs.includes(jobId)
  }, [savedJobs])

  const showToast = useCallback((message, type = 'info') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 3000)
  }, [])

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  const getStats = useCallback(() => {
    const stats = {
      total: jobsData.length,
      applied: 0,
      selected: 0,
      rejected: 0,
      notApplied: 0
    }

    jobsData.forEach(job => {
      const status = jobStatuses[job.id] || 'Not Applied'
      switch (status) {
        case 'Applied': stats.applied++; break
        case 'Selected': stats.selected++; break
        case 'Rejected': stats.rejected++; break
        default: stats.notApplied++; break
      }
    })

    return stats
  }, [jobStatuses])

  const filterJobs = useCallback((filters) => {
    return jobsData.filter(job => {
      if (filters.keyword) {
        const keyword = filters.keyword.toLowerCase()
        const matches = job.title.toLowerCase().includes(keyword) ||
                       job.company.toLowerCase().includes(keyword) ||
                       job.description.toLowerCase().includes(keyword)
        if (!matches) return false
      }

      if (filters.location && job.location !== filters.location) return false
      if (filters.mode && job.mode !== filters.mode) return false
      if (filters.experience && job.experience !== filters.experience) return false
      if (filters.source && job.source !== filters.source) return false
      if (filters.matchThreshold && job.matchScore < parseInt(filters.matchThreshold)) return false
      if (filters.status) {
        const jobStatus = getJobStatus(job.id)
        if (jobStatus !== filters.status) return false
      }

      return true
    })
  }, [getJobStatus])

  const getSavedJobsData = useCallback(() => {
    return jobsData.filter(job => savedJobs.includes(job.id))
  }, [savedJobs])

  const getStatusHistoryData = useCallback(() => {
    return statusHistory.filter(h => h.status !== 'Not Applied')
  }, [statusHistory])

  const value = {
    jobs: jobsData,
    jobStatuses,
    savedJobs,
    statusHistory,
    toasts,
    getJobStatus,
    setJobStatus,
    toggleSavedJob,
    isJobSaved,
    showToast,
    removeToast,
    getStats,
    filterJobs,
    getSavedJobsData,
    getStatusHistoryData
  }

  return <JobContext.Provider value={value}>{children}</JobContext.Provider>
}

export function useJobs() {
  const context = useContext(JobContext)
  if (!context) {
    throw new Error('useJobs must be used within a JobProvider')
  }
  return context
}
