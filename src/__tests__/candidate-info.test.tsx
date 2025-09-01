
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import React from 'react'
import { CandidateProvider } from '../context/CandidateContext'
import { CandidateInfo } from '../components/CandidateInfo'

describe('CandidateInfo', () => {
  it('renders nothing when no candidate loaded', () => {
    render(<CandidateProvider><CandidateInfo /></CandidateProvider>)
    expect(screen.queryByText(/Current Organization/i)).toBeNull()
  })
})
