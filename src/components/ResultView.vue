<script setup lang="ts">
import { computed } from 'vue'
import { LEARNING_STYLES, LEARNING_STYLE_PROFILES } from '../data/quizData'
import type { LearningStyle, QuizResult } from '../types/quiz'

const props = defineProps<{
  userName: string
  result: QuizResult
}>()

const emit = defineEmits<{
  restart: []
}>()

const STYLE_COLORS: Record<
  LearningStyle,
  { bar: string; badge: string; dot: string }
> = {
  visual: {
    bar: 'bg-indigo-600',
    badge: 'bg-indigo-50 border-indigo-200 text-indigo-700',
    dot: 'bg-indigo-600',
  },
  auditory: {
    bar: 'bg-teal-600',
    badge: 'bg-teal-50 border-teal-200 text-teal-700',
    dot: 'bg-teal-600',
  },
  kinesthetic: {
    bar: 'bg-amber-500',
    badge: 'bg-amber-50 border-amber-200 text-amber-700',
    dot: 'bg-amber-500',
  },
}

const scoreRows = computed(() =>
  LEARNING_STYLES.map((style) => ({
    style,
    title: LEARNING_STYLE_PROFILES[style].title,
    score: props.result.scores[style],
    percentage: props.result.percentages[style],
    barClass: STYLE_COLORS[style].bar,
    dotClass: STYLE_COLORS[style].dot,
  })),
)

const isCombination = computed(
  () => props.result.isTie && props.result.secondaryProfile !== null,
)
</script>

<template>
  <section class="space-y-5">
    <div class="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8">
      <p class="text-sm font-medium text-slate-600 break-words">
        Halo, <span class="font-bold text-slate-900">{{ userName }}</span>! Ini hasil gaya belajar kamu
      </p>

      <div class="mt-4">
        <span
          class="inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold"
          :class="
            isCombination
              ? 'bg-violet-50 border-violet-200 text-violet-700'
              : STYLE_COLORS[result.primaryStyle].badge
          "
        >
          {{ isCombination ? 'Gaya Belajar Kombinasi' : 'Gaya Belajar Dominan' }}
        </span>

        <h1 class="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
          <template v-if="isCombination && result.secondaryProfile">
            {{ result.profile.title }} &amp; {{ result.secondaryProfile.title }}
          </template>
          <template v-else>
            {{ result.profile.title }}
          </template>
        </h1>

        <p class="mt-2 text-sm sm:text-base font-medium text-indigo-700">
          <template v-if="isCombination && result.secondaryProfile">
            Skormu seimbang antara gaya {{ result.profile.title }} dan {{ result.secondaryProfile.title }} — kamu fleksibel menggabungkan keduanya!
          </template>
          <template v-else>
            {{ result.profile.tagline }}
          </template>
        </p>

        <div
          v-if="isCombination && result.secondaryProfile"
          class="mt-4 grid grid-cols-1 gap-3"
        >
          <div class="rounded-2xl bg-slate-50 border border-slate-200/70 p-4">
            <p class="text-sm font-bold text-slate-900">{{ result.profile.title }}</p>
            <p class="mt-1 text-sm leading-relaxed text-slate-600">
              {{ result.profile.description }}
            </p>
          </div>
          <div class="rounded-2xl bg-slate-50 border border-slate-200/70 p-4">
            <p class="text-sm font-bold text-slate-900">{{ result.secondaryProfile.title }}</p>
            <p class="mt-1 text-sm leading-relaxed text-slate-600">
              {{ result.secondaryProfile.description }}
            </p>
          </div>
        </div>
        <p v-else class="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
          {{ result.profile.description }}
        </p>
      </div>
    </div>

    <div class="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8">
      <h2 class="text-base sm:text-lg font-bold text-slate-900">
        Ringkasan Skor Kamu
      </h2>
      <div class="mt-4 space-y-4">
        <div v-for="row in scoreRows" :key="row.style">
          <div class="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm">
            <span class="flex items-center gap-2 font-semibold text-slate-800">
              <span class="h-2.5 w-2.5 rounded-full" :class="row.dotClass" aria-hidden="true" />
              {{ row.title }}
            </span>
            <span class="font-medium text-slate-600">
              {{ row.score }} jawaban · <strong class="text-slate-900">{{ row.percentage }}%</strong>
            </span>
          </div>
          <div class="mt-1.5 h-3 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              class="h-full rounded-full transition-all duration-500 ease-out"
              :class="row.barClass"
              :style="{ width: `${row.percentage}%` }"
            />
          </div>
        </div>
      </div>
    </div>

    <div class="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8">
      <h2 class="text-base sm:text-lg font-bold text-slate-900">
        Tips Belajar Praktis untuk Kamu
      </h2>

      <p v-if="isCombination" class="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
        Dari gaya {{ result.profile.title }}
      </p>
      <ul class="mt-3 space-y-2.5">
        <li
          v-for="(tip, index) in result.profile.tips"
          :key="`primary-${index}`"
          class="flex items-start gap-3 rounded-2xl bg-slate-50 border border-slate-200/60 p-3.5 text-sm leading-relaxed text-slate-700"
        >
          <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
            {{ index + 1 }}
          </span>
          <span>{{ tip }}</span>
        </li>
      </ul>

      <template v-if="isCombination && result.secondaryProfile">
        <p class="mt-5 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Tambahan dari gaya {{ result.secondaryProfile.title }}
        </p>
        <ul class="mt-2.5 space-y-2.5">
          <li
            v-for="(tip, index) in result.secondaryProfile.tips.slice(0, 2)"
            :key="`secondary-${index}`"
            class="flex items-start gap-3 rounded-2xl bg-slate-50 border border-slate-200/60 p-3.5 text-sm leading-relaxed text-slate-700"
          >
            <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-100 text-xs font-bold text-violet-700">
              {{ index + 1 }}
            </span>
            <span>{{ tip }}</span>
          </li>
        </ul>
      </template>

      <div class="mt-7 pt-5 border-t border-slate-100">
        <button
          type="button"
          class="w-full sm:w-auto min-h-12 px-7 rounded-2xl bg-indigo-600 text-sm sm:text-base font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 cursor-pointer"
          @click="emit('restart')"
        >
          Ulangi Kuis
        </button>
      </div>
    </div>
  </section>
</template>
