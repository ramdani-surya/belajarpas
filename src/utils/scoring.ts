import {
  LEARNING_STYLES,
  LEARNING_STYLE_PROFILES,
  QUIZ_QUESTIONS,
} from '../data/quizData'
import type {
  LearningStyle,
  QuizAnswers,
  QuizQuestion,
  QuizResult,
} from '../types/quiz'

function isValidLearningStyle(value: unknown): value is LearningStyle {
  return (
    value === 'visual' ||
    value === 'auditory' ||
    value === 'kinesthetic'
  )
}

export function isQuizComplete(
  answers: QuizAnswers,
  questions: readonly QuizQuestion[] = QUIZ_QUESTIONS,
): boolean {
  if (questions.length === 0) {
    return false
  }

  return questions.every((question) => isValidLearningStyle(answers[question.id]))
}

export function calculateQuizResult(
  answers: QuizAnswers,
  questions: readonly QuizQuestion[] = QUIZ_QUESTIONS,
): QuizResult {
  if (!isQuizComplete(answers, questions)) {
    throw new Error(
      'Semua pertanyaan kuis harus dijawab dengan valid sebelum menghitung hasil.',
    )
  }

  const scores: Record<LearningStyle, number> = {
    visual: 0,
    auditory: 0,
    kinesthetic: 0,
  }

  for (const question of questions) {
    const selectedStyle = answers[question.id]
    scores[selectedStyle] += 1
  }

  const totalQuestions = questions.length
  const percentages: Record<LearningStyle, number> = {
    visual: Math.round((scores.visual / totalQuestions) * 100),
    auditory: Math.round((scores.auditory / totalQuestions) * 100),
    kinesthetic: Math.round((scores.kinesthetic / totalQuestions) * 100),
  }

  const maxScore = Math.max(
    ...LEARNING_STYLES.map((style) => scores[style]),
  )

  const topStyles = LEARNING_STYLES.filter(
    (style) => scores[style] === maxScore,
  )

  const primaryStyle = topStyles[0]
  const isTie = topStyles.length === 2
  const secondaryStyle = isTie ? topStyles[1] : null

  return {
    primaryStyle,
    secondaryStyle,
    isTie,
    scores,
    percentages,
    profile: LEARNING_STYLE_PROFILES[primaryStyle],
    secondaryProfile: secondaryStyle
      ? LEARNING_STYLE_PROFILES[secondaryStyle]
      : null,
  }
}
