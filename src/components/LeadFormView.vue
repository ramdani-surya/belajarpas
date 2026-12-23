<script setup lang="ts">
import type { LeadFormErrors, LeadFormInput } from '../types/quiz'

const props = defineProps<{
  modelValue: LeadFormInput
  errors: LeadFormErrors
}>()

const emit = defineEmits<{
  'update:modelValue': [value: LeadFormInput]
  clearError: [field: keyof LeadFormInput]
  back: []
  submit: []
}>()

function onNameInput(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', { ...props.modelValue, name: target.value })
  if (props.errors.name) {
    emit('clearError', 'name')
  }
}

function onEmailInput(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', { ...props.modelValue, email: target.value })
  if (props.errors.email) {
    emit('clearError', 'email')
  }
}
</script>

<template>
  <section class="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8">
    <div class="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200/70 px-3 py-1 text-xs font-semibold text-emerald-700">
      <svg
        class="h-3.5 w-3.5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M5 13l4 4L19 7" />
      </svg>
      Semua 8 pertanyaan sudah terjawab
    </div>

    <h2 class="mt-4 text-2xl font-bold tracking-tight text-slate-900">
      Satu langkah lagi!
    </h2>
    <p class="mt-1.5 text-sm sm:text-base text-slate-600">
      Masukkan nama dan emailmu untuk melihat hasil profil gaya belajar BelajarPas.
    </p>

    <form class="mt-6 space-y-5" novalidate @submit.prevent="emit('submit')">
      <div>
        <label
          for="lead-name"
          class="block text-sm font-semibold text-slate-800"
        >
          Nama Lengkap
        </label>
        <input
          id="lead-name"
          type="text"
          autocomplete="name"
          placeholder="Contoh: Budi Santoso"
          :value="modelValue.name"
          :aria-invalid="Boolean(errors.name)"
          :aria-describedby="errors.name ? 'lead-name-error' : undefined"
          class="mt-1.5 w-full min-h-12 rounded-2xl border px-4 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1"
          :class="
            errors.name
              ? 'border-rose-400 bg-rose-50/40 focus-visible:ring-rose-500'
              : 'border-slate-300 bg-white focus-visible:border-indigo-500 focus-visible:ring-indigo-500'
          "
          @input="onNameInput"
        />
        <p
          v-if="errors.name"
          id="lead-name-error"
          class="mt-1.5 text-xs sm:text-sm font-medium text-rose-600"
          role="alert"
        >
          {{ errors.name }}
        </p>
      </div>

      <div>
        <label
          for="lead-email"
          class="block text-sm font-semibold text-slate-800"
        >
          Email
        </label>
        <input
          id="lead-email"
          type="email"
          autocomplete="email"
          inputmode="email"
          placeholder="Contoh: budi@kampus.ac.id"
          :value="modelValue.email"
          :aria-invalid="Boolean(errors.email)"
          :aria-describedby="errors.email ? 'lead-email-error' : undefined"
          class="mt-1.5 w-full min-h-12 rounded-2xl border px-4 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1"
          :class="
            errors.email
              ? 'border-rose-400 bg-rose-50/40 focus-visible:ring-rose-500'
              : 'border-slate-300 bg-white focus-visible:border-indigo-500 focus-visible:ring-indigo-500'
          "
          @input="onEmailInput"
        />
        <p
          v-if="errors.email"
          id="lead-email-error"
          class="mt-1.5 text-xs sm:text-sm font-medium text-rose-600"
          role="alert"
        >
          {{ errors.email }}
        </p>
      </div>

      <div class="pt-2 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
        <button
          type="button"
          class="min-h-12 px-5 rounded-2xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 cursor-pointer"
          @click="emit('back')"
        >
          Kembali ke Kuis
        </button>

        <button
          type="submit"
          class="min-h-12 px-6 rounded-2xl bg-indigo-600 text-sm sm:text-base font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 cursor-pointer"
        >
          Lihat Hasil Saya
        </button>
      </div>
    </form>

    <p class="mt-5 rounded-2xl bg-slate-50 border border-slate-200/70 px-4 py-3 text-xs leading-relaxed text-slate-600">
      Catatan: Data nama dan email hanya bersifat dummy untuk menampilkan hasil kuis secara personal dan
      <strong class="font-semibold text-slate-700">tidak disimpan</strong> ke server atau database mana pun.
    </p>
  </section>
</template>
