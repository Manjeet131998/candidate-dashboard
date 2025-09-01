
export type Social = {
  platform: 'facebook' | 'twitter' | 'linkedin' | 'github' | 'website'
  url: string
}

export type Candidate = {
  id: number
  name: string
  title: string
  country: string
  city: string
  email: string
  phone: string
  avatarUrl?: string
  skills: string[]
  availableFrom: string
  currentSalary: number
  expectedSalary: number
  noticePeriodDays: number
  dob: string
  experienceYears: number
  relevantExperienceYears: number
  summary: string
  status: string
  salaryType: 'Annual' | 'Monthly'
  currentEmploymentStatus: 'Employed' | 'Unemployed' | 'Freelancing'
  languageSkills: string
  currentOrganization: string
  fullAddress: string
  socials: Social[]
}

export type Note = {
  id: string
  author: string
  datetime: string
  text: string
  associationsCount: number
}

export type JobAssignment = {
  id: string
  title: string
  company: string
  assignedTo: string
  assignedOn: string
}
