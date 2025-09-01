
import React from 'react'
import type { JobAssignment } from '../types/types'

export const AssignedJobs: React.FC<{ jobs: JobAssignment[] }> = ({ jobs }) => {
  return (
    <div className="jobs-list">
      {jobs.map(job => (
        <div className="job-card" key={job.id}>
          <div>
            <div style={{fontWeight:600}}>{job.title}</div>
            <div style={{color:'var(--muted)', fontSize:12}}>{job.company}</div>
            <div style={{display:'flex', gap:8, marginTop:6, color:'var(--muted)', fontSize:12}}>
              <span><i className='bx bx-time-five'></i> {new Date(job.assignedOn).toDateString()}</span>
              <span>•</span>
              <span><i className='bx bx-user'></i> {job.assignedTo}</span>
            </div>
          </div>
          <div className="job-actions">
            <button className="btn">View Files</button>
            <label style={{display:'flex', alignItems:'center', gap:6}}>
              <input type="checkbox" defaultChecked />
              <span>Toggle</span>
            </label>
          </div>
        </div>
      ))}
    </div>
  )
}
