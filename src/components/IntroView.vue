<script setup lang="ts">
const emit = defineEmits<{
  start: []
}>()
</script>

<template>
  <section class="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 text-center">
    <div class="inline-flex items-center gap-2 rounded-full bg-indigo-50 border border-indigo-100 px-3.5 py-1.5 text-xs font-semibold text-indigo-700">
      <svg
        class="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3l1.912 5.813a2 2 0 001.275 1.275L21 12l-5.813 1.912a2 2 0 00-1.275 1.275L12 21l-1.912-5.813a2 2 0 00-1.275-1.275L3 12l5.813-1.912a2 2 0 001.275-1.275L12 3z" />
      </svg>
      Untuk siswa SMA &amp; mahasiswa
    </div>

    <h1 class="mt-5 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
      BelajarPas
    </h1>
    <p class="mt-1.5 text-base sm:text-lg font-semibold text-indigo-600">
      Kuis Gaya Belajar
    </p>

    <p class="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 max-w-md mx-auto">
      Kenali apakah kamu lebih cocok belajar secara <strong class="font-semibold text-slate-800">Visual</strong>,
      <strong class="font-semibold text-slate-800">Auditori</strong>, atau
      <strong class="font-semibold text-slate-800">Kinestetik</strong> agar waktu belajarmu jadi lebih efektif dan tidak cepat bosan.
    </p>

    <ul class="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
      <li class="rounded-2xl bg-slate-50 border border-slate-200/70 p-3.5">
        <p class="text-sm font-bold text-slate-900">8 Pertanyaan</p>
        <p class="mt-0.5 text-xs text-slate-600">Situasi belajar harian yang dekat dengan keseharianmu.</p>
      </li>
      <li class="rounded-2xl bg-slate-50 border border-slate-200/70 p-3.5">
        <p class="text-sm font-bold text-slate-900">±2 Menit</p>
        <p class="mt-0.5 text-xs text-slate-600">Singkat, tanpa login, dan langsung bisa diisi dari HP.</p>
      </li>
      <li class="rounded-2xl bg-slate-50 border border-slate-200/70 p-3.5">
        <p class="text-sm font-bold text-slate-900">Hasil &amp; Tips</p>
        <p class="mt-0.5 text-xs text-slate-600">Langsung dapat profil belajar dan tips praktis siap pakai.</p>
      </li>
    </ul>

    <div class="mt-8">
      <button
        type="button"
        class="w-full sm:w-auto min-h-12 px-8 rounded-2xl bg-indigo-600 text-white font-semibold text-base shadow-sm transition hover:bg-indigo-700 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 cursor-pointer"
        @click="emit('start')"
      >
        Mulai Kuis
      </button>
    </div>
  </section>
</template>
