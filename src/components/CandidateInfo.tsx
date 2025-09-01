
import React, { useState } from 'react'
import { useCandidateState, useCandidateDispatch } from '../context/CandidateContext'
import EditCandidateModal from './EditCandidateModal'

export const CandidateInfo: React.FC = () => {
  const { candidate } = useCandidateState()
  const dispatch = useCandidateDispatch()
  const [open, setOpen] = useState(false)
  if (!candidate) return null

  const initials = candidate.name.split(' ').map(n => n[0]).slice(0,2).join('')

  return (
    <div className="panel content">
      <div className="candidate-header">
        <div>
          <div className="candidate-title">
            <div className="avatar">{initials}</div>
            <div>
              <div style={{display:'flex', alignItems:'center', gap:8}}>
                <h2 style={{margin:0}}>{candidate.name}</h2>
                <button className="icon-btn" title="Edit details" onClick={() => setOpen(true)}>
                  <i className='bx bx-pencil'></i>
                </button>
              </div>
              <div className="candidate-meta">
                <span className="chip">{candidate.title}</span>
                <span>{candidate.country}</span>
                <span>•</span>
                <span>{candidate.city}</span>
                <span style={{display:'flex', gap:8, marginLeft:8}}>
                  {candidate.socials.map(s => <a key={s.url} href={s.url} target="_blank" rel="noreferrer"><i className={`bx bxl-${s.platform}`}></i></a>)}
                </span>
              </div>
            </div>
          </div>

          <div className="candidate-meta" style={{marginTop:12}}>
            <a href={`mailto:${candidate.email}`}>{candidate.email}</a>
            <span>•</span>
            <a href={`tel:${candidate.phone}`}>{candidate.phone}</a>
          </div>
        </div>
        <div style={{display:'flex', gap:8, alignItems:'start'}}>
          <button className="btn">Request Profile Update</button>
          <button className="btn">Previous</button>
        </div>
      </div>

      <div className="candidate-grid">
        <div className="info-card">
          <Row label="Current Organization" value={candidate.currentOrganization} />
          <Row label="Skills" value={candidate.skills.join(', ')} />
          <Row label="Available From" value={candidate.availableFrom} />
          <Row label="Current Salary" value={`$${candidate.currentSalary}`} />
          <Row label="Notice Period" value={`${candidate.noticePeriodDays} Days`} />
          <Row label="Full Address" value={candidate.fullAddress} />
          <Row label="Resume" value="Resume" />
          <Row label="Total Experience" value={`${candidate.experienceYears} Years`} />
        </div>
        <div className="info-card">
          <Row label="Summary" value={candidate.summary} />
          <Row label="Current Employment Status" value={candidate.currentEmploymentStatus} />
          <Row label="Date of Birth" value={new Date(candidate.dob).toDateString()} />
          <Row label="Relevant Experience" value={`${candidate.relevantExperienceYears} Years`} />
          <Row label="Salary Expectation" value={`$${candidate.expectedSalary}`} />
          <Row label="Status" value={candidate.status} />
          <Row label="Salary Type" value={candidate.salaryType} />
          <Row label="Language Skills" value={candidate.languageSkills} />
        </div>
      </div>

      {open && (
        <EditCandidateModal
          initial={candidate}
          onClose={() => setOpen(false)}
          onSave={(data) => {
            dispatch({ type: 'UPDATE_CANDIDATE', payload: data })
            setOpen(false)
          }}
        />
      )}
    </div>
  )
}

const Row: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
  <div className="info-row">
    <div className="label">{label}</div>
    <div className="value">{value}</div>
  </div>
)
