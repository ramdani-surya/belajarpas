import { describe, expect, it } from 'vitest'
import {
  LEARNING_STYLES,
  LEARNING_STYLE_PROFILES,
  QUIZ_QUESTIONS,
} from '../data/quizData'
import type { QuizAnswers } from '../types/quiz'
import { calculateQuizResult, isQuizComplete } from '../utils/scoring'

describe('quiz data integrity', () => {
  it('contains exactly 8 questions with 3 unique options covering all learning styles', () => {
    expect(QUIZ_QUESTIONS).toHaveLength(8)

    const optionIds = new Set<string>()
    const questionIds = new Set<number>()

    for (const question of QUIZ_QUESTIONS) {
      expect(question.prompt.trim().length).toBeGreaterThan(0)
      expect(questionIds.has(question.id)).toBe(false)
      questionIds.add(question.id)

      expect(question.options).toHaveLength(3)

      const styles = question.options.map((option) => option.style)
      expect(new Set(styles)).toEqual(new Set(LEARNING_STYLES))

      for (const option of question.options) {
        expect(option.label.trim().length).toBeGreaterThan(0)
        expect(optionIds.has(option.id)).toBe(false)
        optionIds.add(option.id)
      }
    }
  })

  it('varies learning style ordering across questions', () => {
    const orderPatterns = QUIZ_QUESTIONS.map((question) =>
      question.options.map((option) => option.style).join(','),
    )
    expect(new Set(orderPatterns).size).toBeGreaterThan(1)
  })

  it('defines complete learning style profiles with at least 3 non-empty tips', () => {
    for (const style of LEARNING_STYLES) {
      const profile = LEARNING_STYLE_PROFILES[style]
      expect(profile.style).toBe(style)
      expect(profile.title.trim().length).toBeGreaterThan(0)
      expect(profile.tagline.trim().length).toBeGreaterThan(0)
      expect(profile.description.trim().length).toBeGreaterThan(0)
      expect(profile.tips.length).toBeGreaterThanOrEqual(3)

      for (const tip of profile.tips) {
        expect(tip.trim().length).toBeGreaterThan(0)
      }
    }
  })
})

describe('isQuizComplete', () => {
  it('returns false for empty answers', () => {
    expect(isQuizComplete({})).toBe(false)
  })

  it('returns false when only 7 of 8 questions are answered', () => {
    const partialAnswers: QuizAnswers = {
      1: 'visual',
      2: 'auditory',
      3: 'kinesthetic',
      4: 'visual',
      5: 'auditory',
      6: 'kinesthetic',
      7: 'visual',
    }
    expect(isQuizComplete(partialAnswers)).toBe(false)
  })

  it('returns true when all 8 questions have valid answers', () => {
    const completeAnswers: QuizAnswers = {
      1: 'visual',
      2: 'visual',
      3: 'auditory',
      4: 'auditory',
      5: 'kinesthetic',
      6: 'kinesthetic',
      7: 'visual',
      8: 'auditory',
    }
    expect(isQuizComplete(completeAnswers)).toBe(true)
  })
})

describe('calculateQuizResult', () => {
  it('identifies visual as the clear winner', () => {
    const answers: QuizAnswers = {
      1: 'visual',
      2: 'visual',
      3: 'visual',
      4: 'visual',
      5: 'visual',
      6: 'auditory',
      7: 'auditory',
      8: 'kinesthetic',
    }

    const result = calculateQuizResult(answers)

    expect(result.primaryStyle).toBe('visual')
    expect(result.secondaryStyle).toBeNull()
    expect(result.isTie).toBe(false)
    expect(result.scores).toEqual({ visual: 5, auditory: 2, kinesthetic: 1 })
    expect(result.percentages).toEqual({ visual: 63, auditory: 25, kinesthetic: 13 })
    expect(result.profile).toEqual(LEARNING_STYLE_PROFILES.visual)
    expect(result.secondaryProfile).toBeNull()
  })

  it('identifies auditory as the clear winner', () => {
    const answers: QuizAnswers = {
      1: 'auditory',
      2: 'auditory',
      3: 'auditory',
      4: 'auditory',
      5: 'visual',
      6: 'visual',
      7: 'kinesthetic',
      8: 'kinesthetic',
    }

    const result = calculateQuizResult(answers)

    expect(result.primaryStyle).toBe('auditory')
    expect(result.secondaryStyle).toBeNull()
    expect(result.isTie).toBe(false)
    expect(result.scores).toEqual({ visual: 2, auditory: 4, kinesthetic: 2 })
    expect(result.percentages).toEqual({ visual: 25, auditory: 50, kinesthetic: 25 })
    expect(result.profile).toEqual(LEARNING_STYLE_PROFILES.auditory)
    expect(result.secondaryProfile).toBeNull()
  })

  it('identifies kinesthetic as the clear winner', () => {
    const answers: QuizAnswers = {
      1: 'kinesthetic',
      2: 'kinesthetic',
      3: 'kinesthetic',
      4: 'kinesthetic',
      5: 'kinesthetic',
      6: 'kinesthetic',
      7: 'visual',
      8: 'auditory',
    }

    const result = calculateQuizResult(answers)

    expect(result.primaryStyle).toBe('kinesthetic')
    expect(result.secondaryStyle).toBeNull()
    expect(result.isTie).toBe(false)
    expect(result.scores).toEqual({ visual: 1, auditory: 1, kinesthetic: 6 })
    expect(result.percentages).toEqual({ visual: 13, auditory: 13, kinesthetic: 75 })
    expect(result.profile).toEqual(LEARNING_STYLE_PROFILES.kinesthetic)
    expect(result.secondaryProfile).toBeNull()
  })

  it('handles a 4-4-0 two-way tie deterministically using priority order', () => {
    const answers: QuizAnswers = {
      1: 'auditory',
      2: 'visual',
      3: 'auditory',
      4: 'visual',
      5: 'auditory',
      6: 'visual',
      7: 'auditory',
      8: 'visual',
    }

    const result = calculateQuizResult(answers)

    expect(result.isTie).toBe(true)
    expect(result.primaryStyle).toBe('visual')
    expect(result.secondaryStyle).toBe('auditory')
    expect(result.scores).toEqual({ visual: 4, auditory: 4, kinesthetic: 0 })
    expect(result.percentages).toEqual({ visual: 50, auditory: 50, kinesthetic: 0 })
    expect(result.profile).toEqual(LEARNING_STYLE_PROFILES.visual)
    expect(result.secondaryProfile).toEqual(LEARNING_STYLE_PROFILES.auditory)
  })

  it('handles a 3-3-2 two-way tie deterministically using priority order', () => {
    const answers: QuizAnswers = {
      1: 'kinesthetic',
      2: 'auditory',
      3: 'kinesthetic',
      4: 'auditory',
      5: 'kinesthetic',
      6: 'auditory',
      7: 'visual',
      8: 'visual',
    }

    const result = calculateQuizResult(answers)

    expect(result.isTie).toBe(true)
    expect(result.primaryStyle).toBe('auditory')
    expect(result.secondaryStyle).toBe('kinesthetic')
    expect(result.scores).toEqual({ visual: 2, auditory: 3, kinesthetic: 3 })
    expect(result.percentages).toEqual({ visual: 25, auditory: 38, kinesthetic: 38 })
    expect(result.profile).toEqual(LEARNING_STYLE_PROFILES.auditory)
    expect(result.secondaryProfile).toEqual(LEARNING_STYLE_PROFILES.kinesthetic)
  })

  it('throws an error when answers are empty or incomplete', () => {
    expect(() => calculateQuizResult({})).toThrowError()

    const partialAnswers: QuizAnswers = {
      1: 'visual',
      2: 'visual',
      3: 'auditory',
      4: 'auditory',
      5: 'kinesthetic',
      6: 'kinesthetic',
      7: 'visual',
    }
    expect(() => calculateQuizResult(partialAnswers)).toThrowError()
  })

  it('ignores foreign question IDs not present in the question list', () => {
    const answersWithExtraKeys: QuizAnswers = {
      1: 'visual',
      2: 'visual',
      3: 'visual',
      4: 'visual',
      5: 'auditory',
      6: 'auditory',
      7: 'kinesthetic',
      8: 'kinesthetic',
      99: 'kinesthetic',
      100: 'kinesthetic',
    }

    const result = calculateQuizResult(answersWithExtraKeys)

    expect(result.scores).toEqual({ visual: 4, auditory: 2, kinesthetic: 2 })
    expect(result.primaryStyle).toBe('visual')
    expect(result.isTie).toBe(false)
  })
})
