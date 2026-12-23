export type LearningStyle = 'visual' | 'auditory' | 'kinesthetic'

export interface QuizOption {
  id: string
  label: string
  style: LearningStyle
}

export interface QuizQuestion {
  id: number
  prompt: string
  options: [QuizOption, QuizOption, QuizOption]
}

export type QuizAnswers = Record<number, LearningStyle>

export interface LearningStyleProfile {
  style: LearningStyle
  title: string
  tagline: string
  description: string
  tips: string[]
}

export interface QuizResult {
  primaryStyle: LearningStyle
  secondaryStyle: LearningStyle | null
  isTie: boolean
  scores: Record<LearningStyle, number>
  percentages: Record<LearningStyle, number>
  profile: LearningStyleProfile
  secondaryProfile: LearningStyleProfile | null
}

export interface LeadFormInput {
  name: string
  email: string
}

export interface LeadFormErrors {
  name?: string
  email?: string
}

export interface LeadFormValidationResult {
  isValid: boolean
  errors: LeadFormErrors
  sanitized: LeadFormInput
}
