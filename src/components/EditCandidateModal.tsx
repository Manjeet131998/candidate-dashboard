
import React, { useState } from 'react'
import type { Candidate } from '../types/types'

type Props = {
  initial: Candidate
  onClose: () => void
  onSave: (data: Partial<Candidate>) => void
}

const EditCandidateModal: React.FC<Props> = ({ initial, onClose, onSave }) => {
  const [form, setForm] = useState({
    name: initial.name,
    title: initial.title,
    email: initial.email,
    phone: initial.phone,
    city: initial.city,
    country: initial.country,
    currentOrganization: initial.currentOrganization,
    fullAddress: initial.fullAddress,
    currentSalary: initial.currentSalary,
    expectedSalary: initial.expectedSalary,
    noticePeriodDays: initial.noticePeriodDays,
  })

  const change = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: name.includes('Salary') || name.includes('notice') ? Number(value) : value }))
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(form as Partial<Candidate>)
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <h3>Edit Candidate Details</h3>
          <button className="icon-btn" onClick={onClose}><i className='bx bx-x'></i></button>
        </div>
        <form onSubmit={submit} className="form-grid">
          <div className="field">
            <label>Name</label>
            <input name="name" value={form.name} onChange={change} required />
          </div>
          <div className="field">
            <label>Title</label>
            <input name="title" value={form.title} onChange={change} />
          </div>
          <div className="field">
            <label>Email</label>
            <input name="email" type="email" value={form.email} onChange={change} />
          </div>
          <div className="field">
            <label>Phone</label>
            <input name="phone" value={form.phone} onChange={change} />
          </div>
          <div className="field">
            <label>City</label>
            <input name="city" value={form.city} onChange={change} />
          </div>
          <div className="field">
            <label>Country</label>
            <input name="country" value={form.country} onChange={change} />
          </div>
          <div className="field">
            <label>Current Organization</label>
            <input name="currentOrganization" value={form.currentOrganization} onChange={change} />
          </div>
          <div className="field">
            <label>Address</label>
            <input name="fullAddress" value={form.fullAddress} onChange={change} />
          </div>
          <div className="field">
            <label>Current Salary</label>
            <input name="currentSalary" type="number" value={form.currentSalary} onChange={change} />
          </div>
          <div className="field">
            <label>Expected Salary</label>
            <input name="expectedSalary" type="number" value={form.expectedSalary} onChange={change} />
          </div>
          <div className="field">
            <label>Notice Period (days)</label>
            <input name="noticePeriodDays" type="number" value={form.noticePeriodDays} onChange={change} />
          </div>
          <div style={{gridColumn:'1 / -1', display:'flex', justifyContent:'flex-end', gap:8}}>
            <button type="button" className="btn" onClick={onClose}>Cancel</button>
            <button className="btn primary" type="submit">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditCandidateModal
