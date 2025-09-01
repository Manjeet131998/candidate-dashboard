
import React from 'react'

export type TabKey = 'ALL_DETAILS' | 'ASSIGNED_JOBS' | 'RELATED_EMAILS' | 'CANDIDATE_QUESTIONS' | 'HOTLISTS' | 'RELATED_DEALS' | 'CONTACTS_PITCHED'

const tabLabels: Record<TabKey, string> = {
  ALL_DETAILS: 'All Details',
  ASSIGNED_JOBS: 'Assigned Jobs',
  RELATED_EMAILS: 'Related Emails',
  CANDIDATE_QUESTIONS: 'Candidate Questions',
  HOTLISTS: 'Hotlists',
  RELATED_DEALS: 'Related Deals',
  CONTACTS_PITCHED: 'Contact(s) Pitched'
}

export const Tabs: React.FC<{ active: TabKey; onChange: (t: TabKey) => void }> = ({ active, onChange }) => {
  const keys = Object.keys(tabLabels) as TabKey[]
  return (
    <div className="tabs">
      {keys.map(k => (
        <button key={k} className={['tab', active === k && 'active'].filter(Boolean).join(' ')} onClick={() => onChange(k)}>
          {tabLabels[k]}
        </button>
      ))}
    </div>
  )
}
