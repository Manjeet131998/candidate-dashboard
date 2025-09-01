
import React, { useEffect, useState } from 'react'
import { Sidebar } from './layout/Sidebar'
import { Header } from './layout/Header'
import { CandidateInfo } from './components/CandidateInfo'
import { Tabs, type TabKey } from './components/Tabs'
import { AssignedJobs } from './components/AssignedJobs'
import { NotesList } from './components/NotesList'
import { useCandidateDispatch, useCandidateState } from './context/CandidateContext'
import { getCandidateById } from './api/candidates'

const App: React.FC = () => {
  const dispatch = useCandidateDispatch()
  const { candidate } = useCandidateState()
  const [active, setActive] = useState<TabKey>('ASSIGNED_JOBS')

  useEffect(() => {
    (async () => {
      dispatch({ type: 'SET_LOADING', payload: true })
    })()
  }, [dispatch])

  useEffect(() => {
    // load candidate
    getCandidateById(231).then(c => {
      dispatch({ type: 'SET_CANDIDATE', payload: c })
      dispatch({ type: 'SET_LOADING', payload: false })
    })
  }, [dispatch])

  return (
    <div className="container">
      <Sidebar />
      <main className="main">
        <Header />
        <section className="panel">
          <CandidateInfo />
          <Tabs active={active} onChange={setActive} />
          <div className="section">
            {active === 'ASSIGNED_JOBS' && candidate && <AssignedJobs jobs={(candidate as any).assignedJobs} />}
            {active !== 'ASSIGNED_JOBS' && <div style={{color:'var(--muted)'}}>Only the active tab needs content per assignment. Other tabs are placeholders.</div>}
          </div>
        </section>
      </main>
      <aside className="panel right-panel">
        <div className="notes-header">
          <div className="notes-tabs">
            <button className="tab active">All</button>
            <button className="tab">Notes & Calls</button>
            <button className="tab">Tasks</button>
            <button className="tab">Meeting</button>
            <button className="tab">Files</button>
          </div>
        </div>
        <div style={{overflow:'auto'}}>
          {candidate && <NotesList notes={(candidate as any).notes} />}
        </div>
      </aside>
    </div>
  )
}

export default App
