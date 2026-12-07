export const quizTopics = [
  {
    id: 'semua',
    title: 'Semua Materi Penguburan',
    description: 'Evaluasi menyeluruh dari persiapan hingga adab setelah pemakaman.',
  },
  {
    id: 'persiapan',
    title: 'Persiapan & Penurunan Jenazah',
    description: 'Fokus pada ukuran liang kubur, Lahad vs Shaqq, dan cara menurunkan jenazah.',
  },
  {
    id: 'posisi-penutupan',
    title: 'Posisi, Penutupan & Adab',
    description: 'Fokus pada posisi menghadap kiblat, penutupan lahat, dan adab setelahnya.',
  },
]

export const quizQuestions = [
  {
    id: 'q1',
    topicId: 'persiapan',
    type: 'multiple-choice',
    question: 'Model galian kubur berupa ceruk di dinding sisi kiblat untuk kondisi tanah yang keras disebut...',
    options: ['Liang Shaqq', 'Liang Lahad', 'Liang Qiblat', 'Liang Turab'],
    correctAnswer: 'Liang Lahad',
    explanation:
      'Liang Lahad adalah ceruk di dinding kubur sisi kiblat yang digunakan ketika tanahnya keras dan kokoh. Sedangkan Shaqq digunakan untuk tanah yang gembur.',
  },
  {
    id: 'q2',
    topicId: 'persiapan',
    type: 'true-false',
    question: 'Benar atau Salah: Kedalaman liang kubur yang dianjurkan adalah sekitar 2 meter (setinggi orang berdiri dengan tangan terangkat).',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Benar',
    explanation:
      'Benar. Kedalaman ±2 meter bertujuan melindungi jenazah dari bau serta gangguan hewan atau alam.',
  },
  {
    id: 'q3',
    topicId: 'persiapan',
    type: 'multiple-choice',
    question: 'Dari arah mana jenazah dimasukkan ke dalam liang lahat?',
    options: [
      'Dari arah samping kuburan',
      'Dari arah kepala kuburan (utara)',
      'Dari arah kaki kuburan (selatan)',
      'Dari arah mana saja yang mudah',
    ],
    correctAnswer: 'Dari arah kaki kuburan (selatan)',
    explanation:
      'Jenazah dimasukkan perlahan ke liang lahat dengan kepala lebih dulu dari arah kaki kuburan (selatan).',
  },
  {
    id: 'q4',
    topicId: 'posisi-penutupan',
    type: 'multiple-choice',
    question: 'Bagaimana posisi jenazah yang benar di dalam liang lahat?',
    options: [
      'Terlentang menghadap ke atas',
      'Miring ke kiri menghadap kiblat',
      'Miring ke kanan menghadap kiblat',
      'Tengkurap menghadap tanah',
    ],
    correctAnswer: 'Miring ke kanan menghadap kiblat',
    explanation:
      'Jenazah diletakkan miring ke kanan (lambung kanan di bawah) dan wajib menghadap ke arah Kiblat.',
  },
  {
    id: 'q5',
    topicId: 'posisi-penutupan',
    type: 'true-false',
    question: 'Benar atau Salah: Tali pengikat kain kafan tetap dibiarkan terikat erat setelah jenazah diletakkan di liang lahat.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Salah',
    explanation:
      'Salah. Semua tali pengikat kain kafan harus dilepas setelah jenazah diletakkan di dalam liang lahat.',
  },
  {
    id: 'q6',
    topicId: 'posisi-penutupan',
    type: 'multiple-choice',
    question: 'Berapa genggaman tanah yang disunahkan ditaburkan oleh hadirin dari arah kepala sebelum kubur ditimbun penuh?',
    options: ['1 genggam', '3 genggam', '5 genggam', '7 genggam'],
    correctAnswer: '3 genggam',
    explanation:
      'Para hadirin disunahkan menaburkan 3 genggam tanah dari arah kepala sebelum liang kubur ditimbun hingga penuh.',
  },
  {
    id: 'q7',
    topicId: 'semua',
    type: 'order-steps',
    question: 'Urutkan tahapan penguburan jenazah berikut dari awal hingga akhir:',
    steps: [
      'Persiapan dan penggalian liang kubur',
      'Menurunkan jenazah ke liang lahat',
      'Memiringkan jenazah ke kanan menghadap kiblat & melepas tali kafan',
      'Menutup liang lahat dengan papan/bambu dan menimbun tanah',
    ],
    explanation:
      'Urutan yang tepat adalah: menggali liang kubur → menurunkan jenazah → memposisikan miring ke kanan menghadap kiblat & melepas tali → menutup dan menimbun.',
  },
  {
    id: 'q8',
    topicId: 'semua',
    type: 'true-false',
    question: 'Benar atau Salah: Setelah pemakaman selesai, hadirin dianjurkan mendoakan ampunan dan keteguhan bagi jenazah.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Benar',
    explanation:
      'Benar. Rasulullah SAW menganjurkan untuk memohonkan ampunan dan keteguhan hati bagi jenazah setelah selesai dikuburkan.',
  },
]
