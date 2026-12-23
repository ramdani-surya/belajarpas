import type {
  LearningStyle,
  LearningStyleProfile,
  QuizQuestion,
} from '../types/quiz'

export const LEARNING_STYLES: readonly LearningStyle[] = [
  'visual',
  'auditory',
  'kinesthetic',
] as const

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    prompt: 'Saat pertama kali mempelajari materi baru di kelas atau kuliah, kamu paling cepat paham kalau...',
    options: [
      {
        id: 'q1-1',
        label: 'Melihat diagram, grafik, mind map, atau slide yang terstruktur.',
        style: 'visual',
      },
      {
        id: 'q1-2',
        label: 'Mendengarkan penjelasan guru/dosen atau diskusi langsung.',
        style: 'auditory',
      },
      {
        id: 'q1-3',
        label: 'Langsung mencoba latihan soal, simulasi, atau praktik sendiri.',
        style: 'kinesthetic',
      },
    ],
  },
  {
    id: 2,
    prompt: 'Ketika bersiap menghadapi ujian minggu depan, strategi favoritmu adalah...',
    options: [
      {
        id: 'q2-1',
        label: 'Menjelaskan ulang materi dengan suara lantang atau rekaman audio.',
        style: 'auditory',
      },
      {
        id: 'q2-2',
        label: 'Mengerjakan banyak paket latihan soal sambil membuat simulasi waktu.',
        style: 'kinesthetic',
      },
      {
        id: 'q2-3',
        label: 'Merangkum materi dalam catatan warna-warni, tabel, atau bagan alur.',
        style: 'visual',
      },
    ],
  },
  {
    id: 3,
    prompt: 'Bagaimana caramu mencatat materi saat pelajaran atau kuliah berlangsung?',
    options: [
      {
        id: 'q3-1',
        label: 'Menulis poin singkat lalu langsung menandai bagian yang bisa dipraktikkan.',
        style: 'kinesthetic',
      },
      {
        id: 'q3-2',
        label: 'Menggunakan highlighter, simbol, panah, dan tata letak yang rapi.',
        style: 'visual',
      },
      {
        id: 'q3-3',
        label: 'Fokus menyimak penjelasan lisan sambil mencatat kata kunci penting saja.',
        style: 'auditory',
      },
    ],
  },
  {
    id: 4,
    prompt: 'Kalau menemukan konsep yang rumit dan susah diingat, biasanya kamu akan...',
    options: [
      {
        id: 'q4-1',
        label: 'Membayangkan gambaran visualnya atau mencari ilustrasi/infografis terkait.',
        style: 'visual',
      },
      {
        id: 'q4-2',
        label: 'Mengaitkannya dengan contoh nyata, eksperimen, atau proyek kecil.',
        style: 'kinesthetic',
      },
      {
        id: 'q4-3',
        label: 'Mendiskusikannya dengan teman atau menonton video penjelasan tanpa henti fokus pada suaranya.',
        style: 'auditory',
      },
    ],
  },
  {
    id: 5,
    prompt: 'Saat belajar mandiri di rumah atau perpustakaan, suasana yang paling membantumu adalah...',
    options: [
      {
        id: 'q5-1',
        label: 'Sambil membaca ringkasan dengan suara pelan atau mendengarkan podcast materi.',
        style: 'auditory',
      },
      {
        id: 'q5-2',
        label: 'Meja rapi dengan catatan, sticky notes, atau layar berisi materi visual yang jelas.',
        style: 'visual',
      },
      {
        id: 'q5-3',
        label: 'Sambil sesekali bergerak, menulis ulang poin di kertas buram, atau memakai flashcard fisik.',
        style: 'kinesthetic',
      },
    ],
  },
  {
    id: 6,
    prompt: 'Dalam tugas kerja kelompok, peran mana yang paling terasa cocok untukmu?',
    options: [
      {
        id: 'q6-1',
        label: 'Membuat prototipe, melakukan uji coba, atau langsung mengeksekusi tugas teknis.',
        style: 'kinesthetic',
      },
      {
        id: 'q6-2',
        label: 'Memimpin sesi brainstorming lisan, presentasi, atau sesi tanya jawab.',
        style: 'auditory',
      },
      {
        id: 'q6-3',
        label: 'Mendesain slide presentasi, infografis, atau merapikan struktur dokumen kelompok.',
        style: 'visual',
      },
    ],
  },
  {
    id: 7,
    prompt: 'Ketika mulai bosan dan kehilangan fokus saat belajar, cara ampuhmu untuk kembali semangat adalah...',
    options: [
      {
        id: 'q7-1',
        label: 'Mengobrol singkat soal materi dengan teman atau mengganti penjelasan ke format audio.',
        style: 'auditory',
      },
      {
        id: 'q7-2',
        label: 'Berdiri sebentar, berjalan kecil, atau beralih ke tugas praktik yang lebih interaktif.',
        style: 'kinesthetic',
      },
      {
        id: 'q7-3',
        label: 'Menggambar ulang ringkasan menjadi peta konsep atau menonton animasi singkat.',
        style: 'visual',
      },
    ],
  },
  {
    id: 8,
    prompt: 'Sehari sebelum kuis atau presentasi, bagaimana caramu mereview materi?',
    options: [
      {
        id: 'q8-1',
        label: 'Membaca sekilas bagan, stabilo, dan catatan ringkas yang sudah dibuat.',
        style: 'visual',
      },
      {
        id: 'q8-2',
        label: 'Berlatih menjelaskan poin utama seolah-olah sedang mengajar orang lain.',
        style: 'auditory',
      },
      {
        id: 'q8-3',
        label: 'Melakukan simulasi langsung, mengurutkan kartu materi, atau mengulang soal penting.',
        style: 'kinesthetic',
      },
    ],
  },
]

export const LEARNING_STYLE_PROFILES: Record<LearningStyle, LearningStyleProfile> = {
  visual: {
    style: 'visual',
    title: 'Visual',
    tagline: 'Kamu paling mudah menangkap dan mengingat informasi lewat gambar, pola, dan struktur yang terlihat jelas.',
    description:
      'Pelajar visual menyerap materi lebih cepat saat ide abstrak diubah menjadi bentuk yang bisa dilihat, seperti diagram, tabel, atau mind map. Tata letak catatan yang rapi dan penggunaan warna membantu otakmu memetakan hubungan antar konsep. Saat mengingat jawaban ujian, kamu sering kali teringat posisi teks atau ilustrasi di halaman catatanmu.',
    tips: [
      'Ubah bab materi menjadi mind map, flowchart, atau tabel perbandingan sederhana.',
      'Gunakan kode warna konsisten untuk definisi, rumus, dan contoh penting.',
      'Tempelkan sticky notes berisi poin kunci di area belajar yang sering terlihat.',
      'Manfaatkan video animasi, infografis, atau slide ringkas sebelum membaca buku tebal.',
    ],
  },
  auditory: {
    style: 'auditory',
    title: 'Auditori',
    tagline: 'Kamu paling cepat memahami pelajaran melalui penjelasan lisan, diskusi, dan ritme suara.',
    description:
      'Pelajar auditori memproses informasi secara efektif saat mendengar dan membicarakan ide secara aktif. Kamu biasanya mudah mengingat isi penjelasan guru atau dosen serta menikmati sesi belajar bersama yang interaktif. Mengucapkan ulang konsep dengan kalimatmu sendiri membantu memperkuat ingatan jangka panjang.',
    tips: [
      'Jelaskan ulang materi yang baru dipelajari dengan suara lantang (teknik Feynman).',
      'Rekam ringkasan singkat di ponsel lalu dengarkan kembali saat bersantai atau di perjalanan.',
      'Bentuk kelompok belajar kecil untuk saling melempar pertanyaan dan berdiskusi.',
      'Gunakan jembatan keledai atau irama singkat untuk menghafal daftar istilah penting.',
    ],
  },
  kinesthetic: {
    style: 'kinesthetic',
    title: 'Kinestetik',
    tagline: 'Kamu belajar paling efektif ketika terlibat langsung melalui praktik, eksperimen, dan aktivitas nyata.',
    description:
      'Pelajar kinestetik membutuhkan pengalaman langsung agar sebuah konsep benar-benar terasa masuk akal. Duduk diam terlalu lama sambil membaca teori murni sering terasa membosankan dibandingkan langsung mencoba latihan atau proyek kecil. Gerakan sederhana dan simulasi membantu menjaga fokus serta mengunci pemahamanmu.',
    tips: [
      'Prioritaskan latihan soal, studi kasus, atau proyek mini daripada sekadar membaca ulang teori.',
      'Gunakan metode belajar Pomodoro (25 menit fokus, 5 menit bergerak atau peregangan singkat).',
      'Pakai flashcard fisik untuk mencocokkan istilah dan definisi sambil berpindah posisi.',
      'Tulis ulang rumus atau poin penting dengan tangan di kertas buram saat menghafal.',
    ],
  },
}
