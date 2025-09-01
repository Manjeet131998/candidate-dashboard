
import type { Candidate } from '../types/types'
import data from '../mocks/candidate.json'

// Simulate network latency
const sleep = (ms: number) => new Promise(res => setTimeout(res, ms))

export async function getCandidateById(id: number): Promise<Candidate> {
  await sleep(300)
  // In a real app, we'd fetch(`/api/candidates/${id}`)
  return data as unknown as Candidate
}

export async function updateCandidate(updated: Candidate): Promise<Candidate> {
  await sleep(300)
  // Here we would PUT to server; for demo return the candidate
  return updated
}
