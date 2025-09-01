
import React, { createContext, useContext, useReducer } from 'react'
import type { Candidate } from '../types/types'

type State = {
  candidate: Candidate | null
  loading: boolean
}

type Action =
  | { type: 'SET_CANDIDATE'; payload: Candidate }
  | { type: 'UPDATE_CANDIDATE'; payload: Partial<Candidate> }
  | { type: 'SET_LOADING'; payload: boolean }

const CandidateStateContext = createContext<State | undefined>(undefined)
const CandidateDispatchContext = createContext<React.Dispatch<Action> | undefined>(undefined)

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'SET_CANDIDATE':
      return { ...state, candidate: action.payload }
    case 'UPDATE_CANDIDATE':
      return state.candidate
        ? { ...state, candidate: { ...state.candidate, ...action.payload } as Candidate }
        : state
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    default:
      return state
  }
}

const initialState: State = { candidate: null, loading: false }

export function CandidateProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  return (
    <CandidateDispatchContext.Provider value={dispatch}>
      <CandidateStateContext.Provider value={state}>
        {children}
      </CandidateStateContext.Provider>
    </CandidateDispatchContext.Provider>
  )
}

export function useCandidateState() {
  const ctx = useContext(CandidateStateContext)
  if (!ctx) throw new Error('useCandidateState must be used within CandidateProvider')
  return ctx
}

export function useCandidateDispatch() {
  const ctx = useContext(CandidateDispatchContext)
  if (!ctx) throw new Error('useCandidateDispatch must be used within CandidateProvider')
  return ctx
}
