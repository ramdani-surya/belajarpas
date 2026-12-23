<script setup lang="ts">
import { buildQuizUrl } from './utils/url'

const quizUrl =
  typeof window !== 'undefined' ? buildQuizUrl(window.location.search) : '/'
</script>

<template>
  <div class="min-h-screen overflow-x-clip bg-gradient-to-b from-indigo-50 via-white to-sky-50 text-slate-900">
    <!-- Header Minimalis -->
    <header class="border-b border-slate-200/70 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
      <div class="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="/landing-page"
          class="inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        >
          <span
            class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm"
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
        </a>

        <a
          :href="quizUrl"
          class="inline-flex min-h-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        >
          Mulai Kuis
        </a>
      </div>
    </header>

    <main>
      <!-- Hero -->
      <section id="hero" class="mx-auto max-w-4xl px-4 pt-8 pb-12 sm:px-6 sm:pt-14 sm:pb-16">
        <div class="mx-auto max-w-2xl text-center">
          <p class="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3.5 py-1.5 text-sm font-semibold text-indigo-700">
            <svg
              class="h-4 w-4 shrink-0"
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
          </p>

          <h1 class="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
            Tes Gaya Belajar Gratis dalam 2 Menit: Temukan Cara Belajar Paling Pas Buat Kamu
          </h1>

          <p class="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Ikuti kuis singkat BelajarPas untuk siswa SMA dan mahasiswa guna mengenali gaya belajar
            <strong class="font-semibold text-slate-800">Visual</strong>,
            <strong class="font-semibold text-slate-800">Auditori</strong>, atau
            <strong class="font-semibold text-slate-800">Kinestetik</strong>
            lengkap dengan tips belajar praktis siap pakai.
          </p>

          <div class="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
            <a
              :href="quizUrl"
              class="inline-flex min-h-12 w-full items-center justify-center rounded-2xl bg-indigo-600 px-7 text-base font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 sm:w-auto"
            >
              Mulai Kuis Gratis Sekarang →
            </a>
            <a
              href="#cara-kerja"
              class="inline-flex min-h-12 w-full items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 text-base font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 sm:w-auto"
            >
              Lihat cara kerjanya ↓
            </a>
          </div>

          <p class="mt-4 text-sm font-medium text-slate-500">
            100% Gratis • Cuma 8 pertanyaan singkat • Tanpa bikin akun/login.
          </p>
        </div>
      </section>

      <!-- Masalah -->
      <section id="masalah" class="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <div class="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
          <h2 class="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Sudah Belajar Keras, Tapi Kenapa Hasilnya Belum Maksimal?
          </h2>
          <p class="mt-2 text-base text-slate-600">
            Sering kali masalahnya bukan kurang usaha, tapi metode belajarmu belum pas dengan cara otakmu menyerap informasi.
          </p>

          <ul class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <li class="rounded-2xl border border-slate-200/70 bg-slate-50 p-5">
              <p class="text-base font-bold text-slate-900">Cepat lupa saat ujian</p>
              <p class="mt-1.5 text-base leading-relaxed text-slate-600">
                Sudah baca materi berulang kali, tapi pas soal keluar malah blank dan susah ingat.
              </p>
            </li>
            <li class="rounded-2xl border border-slate-200/70 bg-slate-50 p-5">
              <p class="text-base font-bold text-slate-900">Ikut-ikutan metode orang lain</p>
              <p class="mt-1.5 text-base leading-relaxed text-slate-600">
                Cara belajar teman yang efektif belum tentu cocok untuk ritme dan kebiasaan belajarmu.
              </p>
            </li>
            <li class="rounded-2xl border border-slate-200/70 bg-slate-50 p-5">
              <p class="text-base font-bold text-slate-900">Gampang bosan &amp; susah fokus</p>
              <p class="mt-1.5 text-base leading-relaxed text-slate-600">
                Baru 15 menit belajar sudah terdistraksi karena format materinya terasa monoton.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <!-- Manfaat & 3 Tipe Gaya Belajar -->
      <section id="manfaat" class="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <div class="text-center">
          <h2 class="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Apa yang Kamu Dapatkan dari Kuis Gaya Belajar BelajarPas?
          </h2>
          <p class="mx-auto mt-2 max-w-2xl text-base text-slate-600">
            Bukan sekadar label umum—kamu langsung dapat gambaran jelas dan langkah praktis yang bisa dicoba hari ini.
          </p>
        </div>

        <ul class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <li class="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <p class="text-base font-bold text-slate-900">Hasil jelas &amp; jujur</p>
            <p class="mt-1.5 text-base leading-relaxed text-slate-600">
              Lengkap dengan persentase ketiga tipe dan deteksi otomatis jika kamu punya tipe kombinasi.
            </p>
          </li>
          <li class="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <p class="text-base font-bold text-slate-900">Tips praktis siap pakai</p>
            <p class="mt-1.5 text-base leading-relaxed text-slate-600">
              Rekomendasi strategi mencatat, menghafal, dan mereview materi sesuai gaya belajarmu.
            </p>
          </li>
          <li class="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <p class="text-base font-bold text-slate-900">Cepat anti ribet</p>
            <p class="mt-1.5 text-base leading-relaxed text-slate-600">
              Hanya 8 pertanyaan pilihan ganda (±2 menit) yang nyaman diisi dari HP maupun laptop.
            </p>
          </li>
        </ul>

        <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <article class="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-5">
            <h3 class="text-lg font-bold text-indigo-900">Gaya Belajar Visual</h3>
            <p class="mt-2 text-base leading-relaxed text-slate-700">
              Paling cepat paham lewat diagram, mind map, warna, tabel, dan tata letak catatan yang rapi.
            </p>
          </article>
          <article class="rounded-2xl border border-teal-200 bg-teal-50/70 p-5">
            <h3 class="text-lg font-bold text-teal-900">Gaya Belajar Auditori</h3>
            <p class="mt-2 text-base leading-relaxed text-slate-700">
              Lebih mudah menyerap materi melalui penjelasan lisan, diskusi, rekaman audio, dan mengucap ulang.
            </p>
          </article>
          <article class="rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
            <h3 class="text-lg font-bold text-amber-900">Gaya Belajar Kinestetik</h3>
            <p class="mt-2 text-base leading-relaxed text-slate-700">
              Paling efektif saat langsung praktik, latihan soal, eksperimen kecil, atau belajar sambil bergerak.
            </p>
          </article>
        </div>
      </section>

      <!-- Cara Kerja -->
      <section id="cara-kerja" class="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <div class="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
          <h2 class="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Cara Kerja BelajarPas: Cuma 3 Langkah Simpel
          </h2>

          <ol class="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <li class="rounded-2xl border border-slate-200/70 bg-slate-50 p-5">
              <span class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                1
              </span>
              <h3 class="mt-3 text-lg font-bold text-slate-900">
                Jawab 8 Pertanyaan Singkat
              </h3>
              <p class="mt-1.5 text-base leading-relaxed text-slate-600">
                Pilih kebiasaan belajar yang paling menggambarkan dirimu di kelas, kuliah, atau saat ujian.
              </p>
            </li>
            <li class="rounded-2xl border border-slate-200/70 bg-slate-50 p-5">
              <span class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                2
              </span>
              <h3 class="mt-3 text-lg font-bold text-slate-900">
                Isi Nama &amp; Email
              </h3>
              <p class="mt-1.5 text-base leading-relaxed text-slate-600">
                Hanya untuk menampilkan hasil personal di layar, tanpa registrasi akun atau verifikasi password.
              </p>
            </li>
            <li class="rounded-2xl border border-slate-200/70 bg-slate-50 p-5">
              <span class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                3
              </span>
              <h3 class="mt-3 text-lg font-bold text-slate-900">
                Langsung Lihat Hasil &amp; Tips Belajar
              </h3>
              <p class="mt-1.5 text-base leading-relaxed text-slate-600">
                Dapatkan skor Visual, Auditori, dan Kinestetik lengkap dengan tips praktis yang langsung bisa diterapkan.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <!-- FAQ -->
      <section id="faq" class="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <h2 class="text-center text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Pertanyaan yang Sering Ditanyakan
        </h2>

        <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <article class="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <h3 class="text-base font-bold text-slate-900">
              Apakah kuis BelajarPas benar-benar gratis?
            </h3>
            <p class="mt-2 text-base leading-relaxed text-slate-600">
              Ya, 100% gratis. Kamu bisa mengerjakan kuis, melihat ringkasan skor, dan membaca seluruh tips belajar tanpa biaya apa pun.
            </p>
          </article>
          <article class="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <h3 class="text-base font-bold text-slate-900">
              Berapa lama waktu pengerjaan kuisnya?
            </h3>
            <p class="mt-2 text-base leading-relaxed text-slate-600">
              Cukup sekitar 2 menit saja karena hanya terdiri dari 8 pertanyaan singkat tentang situasi belajar sehari-hari.
            </p>
          </article>
          <article class="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <h3 class="text-base font-bold text-slate-900">
              Bagaimana jika skor gaya belajarku seimbang?
            </h3>
            <p class="mt-2 text-base leading-relaxed text-slate-600">
              Kalau dua tipe tertinggi memiliki skor yang sama, BelajarPas menampilkannya sebagai Gaya Belajar Kombinasi lengkap dengan deskripsi dan tips dari keduanya.
            </p>
          </article>
          <article class="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <h3 class="text-base font-bold text-slate-900">
              Apakah perlu membuat akun atau login dulu?
            </h3>
            <p class="mt-2 text-base leading-relaxed text-slate-600">
              Tidak perlu. Nama dan email yang diisi sebelum hasil tampil hanya dipakai di sisi browser untuk mempersonalisasi halaman hasil dan tidak disimpan ke server.
            </p>
          </article>
        </div>
      </section>

      <!-- Final CTA -->
      <section id="mulai" class="mx-auto max-w-4xl px-4 pt-6 pb-14 sm:px-6 sm:pb-20">
        <div class="rounded-3xl bg-indigo-600 px-6 py-10 text-center text-white shadow-sm sm:px-10 sm:py-12">
          <h2 class="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Siap Belajar Lebih Efektif Tanpa Buang Waktu?
          </h2>
          <p class="mx-auto mt-3 max-w-xl text-base leading-relaxed text-indigo-100">
            Luangkan 2 menit sekarang untuk tahu cara belajar yang paling pas buat kamu—gratis dan langsung keluar hasilnya.
          </p>
          <div class="mt-7">
            <a
              :href="quizUrl"
              class="inline-flex min-h-12 w-full items-center justify-center rounded-2xl bg-white px-8 text-base font-bold text-indigo-700 shadow-sm transition hover:bg-indigo-50 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-600 sm:w-auto"
            >
              Cek Gaya Belajarku Sekarang →
            </a>
          </div>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="border-t border-slate-200/80 bg-white">
      <div class="mx-auto flex max-w-4xl flex-col items-center justify-between gap-3 px-4 py-6 text-center text-sm text-slate-600 sm:flex-row sm:px-6 sm:text-left">
        <p>© 2026 BelajarPas • Kuis Gaya Belajar untuk Siswa SMA &amp; Mahasiswa</p>
        <a
          :href="quizUrl"
          class="font-semibold text-indigo-600 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 rounded"
        >
          Mulai Kuis
        </a>
      </div>
    </footer>
  </div>
</template>
