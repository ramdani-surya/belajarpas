<script setup lang="ts">
import { computed } from 'vue'
import type { LearningStyle, QuizQuestion } from '../types/quiz'

const props = defineProps<{
  question: QuizQuestion
  questionIndex: number
  totalQuestions: number
  selectedStyle?: LearningStyle
}>()

const emit = defineEmits<{
  select: [style: LearningStyle]
  prev: []
  next: []
}>()

const isFirstQuestion = computed(() => props.questionIndex === 0)
const isLastQuestion = computed(
  () => props.questionIndex === props.totalQuestions - 1,
)
const progressPercent = computed(() =>
  Math.round(((props.questionIndex + 1) / props.totalQuestions) * 100),
)
</script>

<template>
  <section class="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-5 sm:p-8">
    <div class="flex items-center justify-between text-xs sm:text-sm font-medium text-slate-600">
      <span>Pertanyaan {{ questionIndex + 1 }} dari {{ totalQuestions }}</span>
      <span class="font-semibold text-indigo-600">{{ progressPercent }}%</span>
    </div>

    <div
      class="mt-2.5 h-2.5 w-full rounded-full bg-slate-100 overflow-hidden"
      role="progressbar"
      :aria-valuenow="questionIndex + 1"
      :aria-valuemin="1"
      :aria-valuemax="totalQuestions"
      :aria-label="`Progres kuis: pertanyaan ${questionIndex + 1} dari ${totalQuestions}`"
    >
      <div
        class="h-full rounded-full bg-indigo-600 transition-all duration-300 ease-out"
        :style="{ width: `${progressPercent}%` }"
      />
    </div>

    <fieldset class="mt-6">
      <legend class="text-lg sm:text-xl font-bold leading-snug text-slate-900">
        {{ question.prompt }}
      </legend>

      <div class="mt-5 space-y-3">
        <button
          v-for="option in question.options"
          :key="option.id"
          type="button"
          class="w-full min-h-12 flex items-start gap-3.5 rounded-2xl border p-4 text-left transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          :class="
            selectedStyle === option.style
              ? 'border-indigo-600 bg-indigo-50/70 text-slate-900 shadow-xs'
              : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-slate-50/80'
          "
          :aria-pressed="selectedStyle === option.style"
          @click="emit('select', option.style)"
        >
          <span
            class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition"
            :class="
              selectedStyle === option.style
                ? 'border-indigo-600 bg-indigo-600 text-white'
                : 'border-slate-300 bg-white'
            "
            aria-hidden="true"
          >
            <svg
              v-if="selectedStyle === option.style"
              class="h-3 w-3"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="3.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M5 13l4 4L19 7" />
            </svg>
          </span>
          <span class="text-sm sm:text-base leading-relaxed font-medium">
            {{ option.label }}
          </span>
        </button>
      </div>
    </fieldset>

    <div class="mt-7 flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
      <button
        type="button"
        class="min-h-12 px-5 rounded-2xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        :class="isFirstQuestion ? 'invisible pointer-events-none' : 'cursor-pointer'"
        :disabled="isFirstQuestion"
        @click="emit('prev')"
      >
        Sebelumnya
      </button>

      <button
        type="button"
        class="min-h-12 px-6 rounded-2xl bg-indigo-600 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-500 disabled:shadow-none disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 cursor-pointer"
        :disabled="!selectedStyle"
        @click="emit('next')"
      >
        {{ isLastQuestion ? 'Lanjut ke Data Diri' : 'Lanjut' }}
      </button>
    </div>
  </section>
</template>
