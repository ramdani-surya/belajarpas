<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import IntroView from './components/IntroView.vue'
import LeadFormView from './components/LeadFormView.vue'
import QuizView from './components/QuizView.vue'
import ResultView from './components/ResultView.vue'
import { QUIZ_QUESTIONS } from './data/quizData'
import type {
  LeadFormErrors,
  LeadFormInput,
  LearningStyle,
  QuizAnswers,
  QuizResult,
} from './types/quiz'
import { calculateQuizResult, isQuizComplete } from './utils/scoring'
import { validateLeadForm } from './utils/validation'

type Step = 'intro' | 'quiz' | 'form' | 'result'

const step = ref<Step>('intro')
const currentQuestionIndex = ref(0)
const answers = ref<QuizAnswers>({})
const leadInput = ref<LeadFormInput>({ name: '', email: '' })
const leadErrors = ref<LeadFormErrors>({})
const quizResult = ref<QuizResult | null>(null)
const submittedName = ref('')

const currentQuestion = computed(
  () => QUIZ_QUESTIONS[currentQuestionIndex.value] ?? QUIZ_QUESTIONS[0],
)

const currentSelectedStyle = computed(() =>
  currentQuestion.value ? answers.value[currentQuestion.value.id] : undefined,
)

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

watch([step, currentQuestionIndex], () => {
  scrollToTop()
})

function startQuiz() {
  if (step.value !== 'intro') return
  step.value = 'quiz'
  currentQuestionIndex.value = 0
}

function selectAnswer(style: LearningStyle) {
  if (step.value !== 'quiz' || !currentQuestion.value) return
  answers.value = {
    ...answers.value,
    [currentQuestion.value.id]: style,
  }
}

function goPrevQuestion() {
  if (step.value !== 'quiz') return
  if (currentQuestionIndex.value > 0) {
    currentQuestionIndex.value -= 1
  }
}

function goNextQuestion() {
  if (
    step.value !== 'quiz' ||
    !currentQuestion.value ||
    !answers.value[currentQuestion.value.id]
  ) {
    return
  }

  if (currentQuestionIndex.value < QUIZ_QUESTIONS.length - 1) {
    currentQuestionIndex.value += 1
    return
  }

  // Guard: hanya izinkan transisi quiz -> form jika seluruh 8 soal terjawab valid
  if (isQuizComplete(answers.value, QUIZ_QUESTIONS)) {
    leadErrors.value = {}
    step.value = 'form'
  }
}

function backToQuizLastQuestion() {
  if (step.value !== 'form') return
  currentQuestionIndex.value = QUIZ_QUESTIONS.length - 1
  step.value = 'quiz'
}

function clearLeadError(field: keyof LeadFormInput) {
  if (!leadErrors.value[field]) return
  const nextErrors: LeadFormErrors = { ...leadErrors.value }
  delete nextErrors[field]
  leadErrors.value = nextErrors
}

function handleFormSubmit() {
  if (step.value !== 'form') return
  const validation = validateLeadForm(leadInput.value)

  if (!validation.isValid) {
    leadErrors.value = validation.errors
    return
  }

  leadErrors.value = {}
  leadInput.value = validation.sanitized

  // Guard: pastikan kuis lengkap & scoring berhasil sebelum pindah ke result
  if (!isQuizComplete(answers.value, QUIZ_QUESTIONS)) {
    currentQuestionIndex.value = 0
    step.value = 'quiz'
    return
  }

  try {
    quizResult.value = calculateQuizResult(answers.value, QUIZ_QUESTIONS)
    submittedName.value = validation.sanitized.name
    step.value = 'result'
  } catch {
    quizResult.value = null
    step.value = 'intro'
  }
}

function restartQuiz() {
  answers.value = {}
  currentQuestionIndex.value = 0
  leadInput.value = { name: '', email: '' }
  leadErrors.value = {}
  quizResult.value = null
  submittedName.value = ''
  step.value = 'intro'
}
</script>

<template>
  <div class="min-h-screen overflow-x-clip bg-gradient-to-b from-indigo-50 via-white to-sky-50 text-slate-900">
    <div class="mx-auto max-w-xl px-4 py-6 sm:px-6 sm:py-10">
      <header class="mb-6 flex items-center justify-between">
        <button
          type="button"
          class="inline-flex items-center gap-2.5 text-left rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 cursor-pointer"
          @click="step === 'intro' ? undefined : restartQuiz()"
        >
          <span
            class="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm"
            aria-hidden="true"
          >
            <svg
              class="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
          </span>
          <span class="text-lg font-extrabold tracking-tight text-slate-900">
            Belajar<span class="text-indigo-600">Pas</span>
          </span>
        </button>

        <span
          v-if="step !== 'intro'"
          class="rounded-full bg-white/90 border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600"
        >
          {{
            step === 'quiz'
              ? 'Kuis'
              : step === 'form'
                ? 'Data Diri'
                : 'Hasil'
          }}
        </span>
      </header>

      <main>
        <IntroView
          v-if="step === 'intro'"
          @start="startQuiz"
        />

        <QuizView
          v-else-if="step === 'quiz' && currentQuestion"
          :question="currentQuestion"
          :question-index="currentQuestionIndex"
          :total-questions="QUIZ_QUESTIONS.length"
          :selected-style="currentSelectedStyle"
          @select="selectAnswer"
          @prev="goPrevQuestion"
          @next="goNextQuestion"
        />

        <LeadFormView
          v-else-if="step === 'form'"
          v-model="leadInput"
          :errors="leadErrors"
          @clear-error="clearLeadError"
          @back="backToQuizLastQuestion"
          @submit="handleFormSubmit"
        />

        <ResultView
          v-else-if="step === 'result' && quizResult"
          :user-name="submittedName"
          :result="quizResult"
          @restart="restartQuiz"
        />

        <!-- Fallback aman jika state tidak valid -->
        <IntroView
          v-else
          @start="startQuiz"
        />
      </main>
    </div>
  </div>
</template>
