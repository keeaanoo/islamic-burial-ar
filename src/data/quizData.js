export const quizTopics = [
  {
    id: 'pengantar-penguburan',
    title: 'Dasar Syariat, Hukum & Kebijakan Penguburan',
    description: 'Fokus pada hukum fardhu kifayah, dalil, tiga waktu terlarang, dan lokasi pemakaman.',
  },
  {
    id: 'persiapan-liang-kubur',
    title: 'Teknis Pembuatan Liang Kubur',
    description: 'Fokus pada ukuran liang kubur serta perbedaan Liang Lahad dan Liang Syaqq.',
  },
  {
    id: 'menurunkan-jenazah',
    title: 'Prosedur Penurunan Jenazah',
    description: 'Fokus pada pihak yang berhak menurunkan jenazah, syarat petugas, arah masuk, dan doa penurunan.',
  },
  {
    id: 'meletakkan-jenazah',
    title: 'Posisi Jenazah di Liang Lahad',
    description: 'Fokus pada posisi miring ke kanan menghadap kiblat, pelepasan tali kafan, dan penyangga tubuh.',
  },
  {
    id: 'menutup-liang-lahat',
    title: 'Penutupan, Penimbunan & Penandaan Kubur',
    description: 'Fokus pada penutup lahad, tabur tanah tiga kali, bentuk musannam, nisan, dan kondisi darurat.',
  },
  {
    id: 'adab-setelah-penguburan',
    title: 'Adab, Doa & Amalan Pasca Pemakaman',
    description: 'Fokus pada adab pengiring, doa ampunan dan keteguhan, larangan meratap, dan ziarah kubur.',
  },
  {
    id: 'larangan-penguburan',
    title: 'Larangan Syariat dalam Penguburan',
    description: 'Fokus pada larangan menyemen, membangun, menduduki, menulis di atas kubur, dan menjadikannya tempat ibadah.',
  },
  {
    id: 'semua',
    title: 'Semua Materi Penguburan',
    description: 'Evaluasi menyeluruh dari dasar hukum, teknis penguburan, hingga adab dan larangan.',
  },
]

export const quizQuestions = [
  {
    id: 'q1',
    topicId: 'pengantar-penguburan',
    type: 'multiple-choice',
    question: 'Hukum menguburkan jenazah seorang Muslim adalah...',
    options: [
      'Fardhu \'ain',
      'Fardhu kifayah',
      'Sunnah muakkadah',
      'Mubah',
    ],
    correctAnswer: 'Fardhu kifayah',
    explanation:
      'Menguburkan jenazah Muslim berstatus fardhu kifayah bagi seluruh kaum Muslimin di kawasan tersebut.',
  },
  {
    id: 'q2',
    topicId: 'pengantar-penguburan',
    type: 'true-false',
    question: 'Benar atau Salah: Jika sebagian kaum Muslimin telah menguburkan jenazah dengan mencukupi, maka gugurlah dosa dari yang lainnya.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Benar',
    explanation:
      'Benar. Itulah ciri fardhu kifayah: kewajiban gugur dari yang lain bila sebagian telah melaksanakannya dengan mencukupi.',
  },
  {
    id: 'q3',
    topicId: 'pengantar-penguburan',
    type: 'true-false',
    question: 'Benar atau Salah: Jika tidak ada satu pun yang menguburkan jenazah Muslim, hanya keluarga terdekat yang menanggung dosa.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Salah',
    explanation:
      'Salah. Apabila tidak ada yang mengurus dan menguburkan, seluruh penduduk Muslim di daerah tersebut menanggung dosa.',
  },
  {
    id: 'q4',
    topicId: 'pengantar-penguburan',
    type: 'multiple-choice',
    question: 'Ayat Al-Qur\'an yang menceritakan burung gagak memperlihatkan cara menguburkan mayat saudara Qabil terdapat pada...',
    options: [
      'QS. \'Abasa: 21',
      'QS. Al-Maidah: 31',
      'QS. Al-Anfal: 75',
      'QS. Al-Mursalat: 25–26',
    ],
    correctAnswer: 'QS. Al-Maidah: 31',
    explanation:
      'QS. Al-Maidah: 31 menjelaskan Allah mengutus burung gagak menggali tanah untuk memperlihatkan cara menguburkan mayat.',
  },
  {
    id: 'q5',
    topicId: 'pengantar-penguburan',
    type: 'multiple-choice',
    question: 'Ayat "Bukankah Kami menjadikan bumi (tempat) berkumpul, bagi orang-orang hidup dan orang-orang mati?" terdapat pada...',
    options: [
      'QS. Al-Baqarah: 156',
      'QS. Al-Mursalat: 25–26',
      'QS. Al-Maidah: 31',
      'QS. \'Abasa: 21',
    ],
    correctAnswer: 'QS. Al-Mursalat: 25–26',
    explanation:
      'Ayat tersebut adalah QS. Al-Mursalat: 25–26 yang menjadi salah satu landasan syariat penguburan.',
  },
  {
    id: 'q6',
    topicId: 'pengantar-penguburan',
    type: 'multiple-choice',
    question: 'Siapakah yang menegaskan adanya ijma\' (kesepakatan ulama) bahwa menguburkan mayit adalah kewajiban?',
    options: [
      'Ibnul Mundzir',
      'Imam Syafi\'i',
      'Imam Muslim',
      'Asy-Syaukani',
    ],
    correctAnswer: 'Ibnul Mundzir',
    explanation:
      'Ibnul Mundzir menegaskan adanya ijma\' bahwa menguburkan mayit wajib selama kondisi memungkinkan.',
  },
  {
    id: 'q7',
    topicId: 'pengantar-penguburan',
    type: 'true-false',
    question: 'Benar atau Salah: Pemakaman jenazah hanya boleh dilakukan pada siang hari.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Salah',
    explanation:
      'Salah. Pemakaman boleh siang maupun malam hari. Rasulullah SAW pernah menyalati dan menguburkan jenazah pada kegelapan malam (HR. Bukhari dan Muslim dari Ibnu Abbas RA).',
  },
  {
    id: 'q8',
    topicId: 'pengantar-penguburan',
    type: 'multiple-choice',
    question: 'Manakah yang BUKAN termasuk tiga waktu terlarang untuk menguburkan jenazah?',
    options: [
      'Saat matahari hampir tenggelam hingga terbenam',
      'Saat matahari tepat di tengah langit (istiwa/zawal)',
      'Saat matahari baru terbit hingga meninggi',
      'Waktu malam hari',
    ],
    correctAnswer: 'Waktu malam hari',
    explanation:
      'Tiga waktu terlarang adalah saat terbit, saat istiwa, dan saat hampir terbenam. Malam hari boleh digunakan untuk menguburkan jenazah.',
  },
  {
    id: 'q9',
    topicId: 'pengantar-penguburan',
    type: 'multiple-choice',
    question: 'Hadits tentang tiga waktu terlarang menguburkan jenazah diriwayatkan oleh Imam Muslim dari sahabat...',
    options: [
      'Jabir RA',
      '\'Uqbah bin \'Amir RA',
      'Ibnu Abbas RA',
      'Anas bin Malik RA',
    ],
    correctAnswer: '\'Uqbah bin \'Amir RA',
    explanation:
      'Larangan menguburkan pada tiga waktu tersebut diriwayatkan Imam Muslim dari \'Uqbah bin \'Amir RA.',
  },
  {
    id: 'q10',
    topicId: 'pengantar-penguburan',
    type: 'multiple-choice',
    question: 'Tempat yang paling utama untuk memakamkan jenazah seorang Muslim adalah...',
    options: [
      'Di dalam rumah almarhum',
      'Di pemakaman non-Muslim yang dekat',
      'Pemakaman umum kaum Muslimin',
      'Di halaman masjid',
    ],
    correctAnswer: 'Pemakaman umum kaum Muslimin',
    explanation:
      'Tempat utama adalah pemakaman umum kaum Muslimin, seperti Baqi\' di Madinah pada zaman Rasulullah SAW.',
  },
  {
    id: 'q11',
    topicId: 'pengantar-penguburan',
    type: 'multiple-choice',
    question: 'Manakah hikmah memakamkan jenazah di pemakaman kaum Muslimin?',
    options: [
      'Jenazah tidak perlu dikafani',
      'Makam menjadi lebih megah dan mudah dikenali',
      'Mayit mendapat doa dari kaum Muslimin yang berziarah atau melewati area pemakaman',
      'Biaya pemakaman menjadi lebih murah',
    ],
    correctAnswer: 'Mayit mendapat doa dari kaum Muslimin yang berziarah atau melewati area pemakaman',
    explanation:
      'Salah satu hikmahnya adalah mayit mendapatkan doa dari setiap Muslim yang berziarah atau melewati area pemakaman.',
  },
  {
    id: 'q12',
    topicId: 'pengantar-penguburan',
    type: 'true-false',
    question: 'Benar atau Salah: Dalam kondisi normal, memakamkan jenazah Muslim di pemakaman non-Muslim diperbolehkan.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Salah',
    explanation:
      'Salah. Para fuqaha sepakat hal tersebut diharamkan, kecuali dalam kondisi darurat seperti ketiadaan lahan atau tekanan pemerintah.',
  },
  {
    id: 'q13',
    topicId: 'pengantar-penguburan',
    type: 'multiple-choice',
    question: 'Pemakaman Rasulullah SAW, Abu Bakar, dan Umar RA di dalam rumah Aisyah RA dipahami jumhur ulama sebagai...',
    options: [
      'Kewajiban memakamkan tokoh agama di rumah',
      'Pengkhususan (khash) dan ijtihad sahabat untuk menjaga kehormatan makam Nabi SAW',
      'Kebiasaan umum seluruh sahabat',
      'Dalil bolehnya memakamkan jenazah di dalam rumah',
    ],
    correctAnswer: 'Pengkhususan (khash) dan ijtihad sahabat untuk menjaga kehormatan makam Nabi SAW',
    explanation:
      'Hal tersebut merupakan pengkhususan dan ijtihad sahabat, sehingga bukan dalil umum bolehnya memakamkan jenazah di rumah.',
  },
  {
    id: 'q14',
    topicId: 'pengantar-penguburan',
    type: 'true-false',
    question: 'Benar atau Salah: Rasulullah SAW bersabda, "Jangan jadikan rumah kalian sebagai kuburan." (HR. Muslim)',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Benar',
    explanation:
      'Benar. Hadits ini menjadi dalil bahwa tempat asal pemakaman adalah pemakaman kaum Muslimin, bukan rumah.',
  },
  {
    id: 'q15',
    topicId: 'pengantar-penguburan',
    type: 'multiple-choice',
    question: 'Jenazah yang gugur sebagai syahid dalam pertempuran, seperti syuhada Perang Uhud, sunnahnya dimakamkan di...',
    options: [
      'Di rumah keluarganya',
      'TPU umum di kota terdekat',
      'Dekat masjid utama',
      'Lokasi tempat mereka gugur',
    ],
    correctAnswer: 'Lokasi tempat mereka gugur',
    explanation:
      'Nabi SAW bersabda, "Kuburkanlah orang-orang yang terbunuh di tempat mereka berperang." (HR. Abu Dawud dan At-Tirmidzi dari Jabir RA).',
  },
  {
    id: 'q16',
    topicId: 'persiapan-liang-kubur',
    type: 'multiple-choice',
    question: 'Model galian kubur berupa ceruk di dinding sisi kiblat yang digunakan pada tanah yang keras disebut...',
    options: [
      'Liang Turab',
      'Liang Syaqq',
      'Liang Lahad',
      'Liang Qiblat',
    ],
    correctAnswer: 'Liang Lahad',
    explanation:
      'Liang Lahad adalah ceruk di dinding kubur sisi kiblat yang digunakan ketika tanahnya keras, padat, dan kokoh.',
  },
  {
    id: 'q17',
    topicId: 'persiapan-liang-kubur',
    type: 'true-false',
    question: 'Benar atau Salah: Kedalaman liang kubur yang disunnahkan sekitar 2 hingga 2,25 meter (setinggi orang berdiri dengan tangan terangkat).',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Benar',
    explanation:
      'Benar. Kedalaman ini bertujuan mencegah keluarnya bau serta melindungi jasad dari binatang buas.',
  },
  {
    id: 'q18',
    topicId: 'persiapan-liang-kubur',
    type: 'multiple-choice',
    question: 'Berapa kira-kira lebar galian liang kubur yang disebutkan dalam materi?',
    options: [
      '± 1 meter',
      '± 3 meter',
      '± 50 cm',
      '± 2 meter',
    ],
    correctAnswer: '± 1 meter',
    explanation:
      'Lebar galian sekitar 1 meter, sedangkan panjangnya disesuaikan dengan tinggi tubuh jenazah.',
  },
  {
    id: 'q19',
    topicId: 'persiapan-liang-kubur',
    type: 'multiple-choice',
    question: 'Liang Syaqq ditujukan untuk kondisi tanah yang...',
    options: [
      'Keras, padat, dan kokoh',
      'Gembur, berpasir, basah, atau labil',
      'Kering dan berdebu',
      'Berbatu besar',
    ],
    correctAnswer: 'Gembur, berpasir, basah, atau labil',
    explanation:
      'Syaqq dipakai pada tanah gembur atau labil yang berisiko longsor bila diceruk.',
  },
  {
    id: 'q20',
    topicId: 'persiapan-liang-kubur',
    type: 'true-false',
    question: 'Benar atau Salah: Liang Lahad disunnahkan untuk tanah yang gembur dan berpasir.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Salah',
    explanation:
      'Salah. Lahad disunnahkan untuk tanah keras dan kokoh agar ceruk di dinding tidak runtuh. Tanah gembur menggunakan Syaqq.',
  },
  {
    id: 'q21',
    topicId: 'persiapan-liang-kubur',
    type: 'true-false',
    question: 'Benar atau Salah: Para ulama empat madzhab sepakat bahwa Liang Lahad lebih utama (afdhal) daripada Liang Syaqq.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Benar',
    explanation:
      'Benar, merujuk pada perbuatan para sahabat saat menguburkan Rasulullah SAW.',
  },
  {
    id: 'q22',
    topicId: 'persiapan-liang-kubur',
    type: 'multiple-choice',
    question: 'Dalil keutamaan Liang Lahad merujuk pada riwayat dalam Sahih Muslim dari sahabat...',
    options: [
      'Abu Sa\'id Al-Khudri RA',
      'Abu Hurairah RA',
      'Anas bin Malik RA',
      'Sa\'ad bin Abi Waqqash RA',
    ],
    correctAnswer: 'Sa\'ad bin Abi Waqqash RA',
    explanation:
      'Riwayat Sa\'ad bin Abi Waqqash RA dalam Sahih Muslim tentang penguburan Rasulullah SAW menjadi rujukan keutamaan Lahad.',
  },
  {
    id: 'q23',
    topicId: 'persiapan-liang-kubur',
    type: 'multiple-choice',
    question: 'Pada Liang Syaqq, galian dibuat di...',
    options: [
      'Dinding sisi kiblat membentuk ceruk',
      'Bagian tengah dasar kuburan berbentuk parit/saluran lurus ke bawah',
      'Dinding sisi timur membentuk kamar',
      'Permukaan tanah berbentuk gundukan',
    ],
    correctAnswer: 'Bagian tengah dasar kuburan berbentuk parit/saluran lurus ke bawah',
    explanation:
      'Syaqq digali di tengah dasar kuburan berbentuk saluran, lalu ditutup papan/bambu di atasnya.',
  },
  {
    id: 'q24',
    topicId: 'persiapan-liang-kubur',
    type: 'multiple-choice',
    question: 'Manakah yang merupakan tujuan utama kedalaman dan kerapatan galian liang kubur?',
    options: [
      'Mencegah bau pembusukan keluar dan melindungi jasad dari binatang buas',
      'Agar mudah digali kembali',
      'Agar kubur tampak megah',
      'Menghemat tanah timbunan',
    ],
    correctAnswer: 'Mencegah bau pembusukan keluar dan melindungi jasad dari binatang buas',
    explanation:
      'Kedalaman dan kerapatan galian mencegah bau ke permukaan dan melindungi jasad dari binatang buas.',
  },
  {
    id: 'q25',
    topicId: 'persiapan-liang-kubur',
    type: 'multiple-choice',
    question: 'Hukum membuat Liang Syaqq adalah...',
    options: [
      'Wajib untuk semua jenis tanah',
      'Haram dalam kondisi apa pun',
      'Lebih utama daripada Lahad',
      'Boleh (rukhsah) jika kondisi tanah tidak memungkinkan dibuat Lahad',
    ],
    correctAnswer: 'Boleh (rukhsah) jika kondisi tanah tidak memungkinkan dibuat Lahad',
    explanation:
      'Syaqq termasuk rukhsah (keringanan) ketika tanah tidak memungkinkan dibuat Lahad.',
  },
  {
    id: 'q26',
    topicId: 'persiapan-liang-kubur',
    type: 'true-false',
    question: 'Benar atau Salah: Panjang galian disesuaikan dengan tinggi tubuh jenazah dan disediakan ruang yang cukup bagi petugas yang menurunkan jenazah.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Benar',
    explanation:
      'Benar. Ruang yang cukup memudahkan petugas menurunkan dan menata jenazah.',
  },
  {
    id: 'q27',
    topicId: 'persiapan-liang-kubur',
    type: 'multiple-choice',
    question: 'Hal yang perlu dipastikan sebelum penggalian liang kubur dimulai adalah...',
    options: [
      'Cuaca dalam keadaan cerah',
      'Arah kiblat sudah ditentukan dengan tepat',
      'Nisan sudah tersedia',
      'Seluruh tetangga sudah hadir',
    ],
    correctAnswer: 'Arah kiblat sudah ditentukan dengan tepat',
    explanation:
      'Arah kiblat harus tepat sejak awal karena menentukan posisi ceruk Lahad dan arah hadap jenazah.',
  },
  {
    id: 'q28',
    topicId: 'persiapan-liang-kubur',
    type: 'true-false',
    question: 'Benar atau Salah: Pada Liang Lahad, jenazah dimasukkan ke ceruk samping lalu ditutup papan atau batu sebelum tanah ditimbun.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Benar',
    explanation:
      'Benar. Penutup mencegah tanah timbunan langsung menimpa jasad.',
  },
  {
    id: 'q29',
    topicId: 'menurunkan-jenazah',
    type: 'multiple-choice',
    question: 'Dari arah mana jenazah dimasukkan ke dalam liang lahat?',
    options: [
      'Dari arah kaki kuburan (selatan)',
      'Dari arah samping kuburan',
      'Dari arah mana saja yang mudah',
      'Dari arah kepala kuburan (utara)',
    ],
    correctAnswer: 'Dari arah kaki kuburan (selatan)',
    explanation:
      'Jenazah dimasukkan perlahan dari arah kaki kubur dengan kepala lebih dulu. Ini sunnah menurut Abdullah bin Zaid RA (HR. Abu Dawud).',
  },
  {
    id: 'q30',
    topicId: 'menurunkan-jenazah',
    type: 'true-false',
    question: 'Benar atau Salah: Kaum wanita boleh turun ke liang kubur untuk menurunkan jenazah.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Salah',
    explanation:
      'Salah. Tugas menurunkan jenazah menjadi tanggung jawab laki-laki berdasarkan praktik para sahabat.',
  },
  {
    id: 'q31',
    topicId: 'menurunkan-jenazah',
    type: 'multiple-choice',
    question: 'Dua pertimbangan utama tugas menurunkan jenazah dibebankan kepada laki-laki adalah...',
    options: [
      'Faktor kedekatan rumah dan waktu luang',
      'Faktor kekuatan fisik dan penjagaan aurat',
      'Faktor jabatan dan kekayaan',
      'Faktor usia dan tingkat pendidikan',
    ],
    correctAnswer: 'Faktor kekuatan fisik dan penjagaan aurat',
    explanation:
      'Mengangkat jenazah membutuhkan kekuatan fisik, dan penjagaan aurat wanita dari khalayak laki-laki juga menjadi pertimbangan.',
  },
  {
    id: 'q32',
    topicId: 'menurunkan-jenazah',
    type: 'multiple-choice',
    question: 'Siapakah yang memiliki hak utama menurunkan jenazah wanita?',
    options: [
      'Tetangga terdekat',
      'Anak laki-laki saja',
      'Tokoh agama setempat',
      'Suami almarhumah',
    ],
    correctAnswer: 'Suami almarhumah',
    explanation:
      'Suami memiliki hak utama (HR. Bukhari), kemudian mahram laki-laki, dengan syarat tidak berhubungan suami-istri pada malam sebelumnya.',
  },
  {
    id: 'q33',
    topicId: 'menurunkan-jenazah',
    type: 'multiple-choice',
    question: 'Syarat khusus bagi laki-laki yang turun menguburkan jenazah wanita adalah...',
    options: [
      'Telah berhaji',
      'Tidak berhubungan suami-istri pada malam sebelum penguburan',
      'Berusia di atas 40 tahun',
      'Hafal seluruh Al-Qur\'an',
    ],
    correctAnswer: 'Tidak berhubungan suami-istri pada malam sebelum penguburan',
    explanation:
      'Syarat ini bersumber dari riwayat Sahih Bukhari dari Anas bin Malik RA tentang wafatnya Ummu Kultsum RA.',
  },
  {
    id: 'q34',
    topicId: 'menurunkan-jenazah',
    type: 'multiple-choice',
    question: 'Siapakah sahabat yang diperintahkan Nabi SAW turun ke liang lahad menguburkan putri beliau, Ummu Kultsum RA?',
    options: [
      'Utsman bin Affan RA',
      'Abu Thalhah RA',
      'Umar bin Khattab RA',
      'Abu Bakar RA',
    ],
    correctAnswer: 'Abu Thalhah RA',
    explanation:
      'Abu Thalhah RA diperintahkan turun karena beliau tidak berhubungan suami-istri pada malam sebelumnya.',
  },
  {
    id: 'q35',
    topicId: 'menurunkan-jenazah',
    type: 'true-false',
    question: 'Benar atau Salah: Utsman bin Affan RA, suami Ummu Kultsum RA, turun menguburkan istrinya karena suami selalu paling berhak tanpa syarat apa pun.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Salah',
    explanation:
      'Salah. Utsman RA tidak turun karena baru berhubungan suami-istri pada malam sebelumnya, sehingga Nabi SAW memerintahkan Abu Thalhah RA.',
  },
  {
    id: 'q36',
    topicId: 'menurunkan-jenazah',
    type: 'multiple-choice',
    question: 'Hikmah syarat khusus bagi petugas pengubur jenazah wanita adalah...',
    options: [
      'Agar proses penguburan lebih cepat',
      'Agar suasana tampak lebih formal',
      'Agar petugas memiliki kesucian pikiran dan fokus penuh pada keinsafan kematian',
      'Agar jumlah petugas lebih sedikit',
    ],
    correctAnswer: 'Agar petugas memiliki kesucian pikiran dan fokus penuh pada keinsafan kematian',
    explanation:
      'Ketentuan ini menjaga kesucian pikiran dan fokus petugas pada keinsafan akan kematian.',
  },
  {
    id: 'q37',
    topicId: 'menurunkan-jenazah',
    type: 'true-false',
    question: 'Benar atau Salah: Untuk jenazah wanita, disunnahkan membentangkan kain penutup di atas liang lahad selama penurunan jasad.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Benar',
    explanation:
      'Benar. Hal ini untuk menjaga kehormatan dan aurat almarhumah.',
  },
  {
    id: 'q38',
    topicId: 'menurunkan-jenazah',
    type: 'multiple-choice',
    question: 'Doa yang dianjurkan dibaca oleh orang yang meletakkan jenazah ke dalam liang lahad adalah...',
    options: [
      'Innaa lillaahi wa innaa ilaihi raaji\'uun',
      'Allaahumma shalli \'ala Muhammad',
      'Astaghfirullaahal \'azhiim',
      'Bismillaahi wa \'ala millati Rasuulillaah',
    ],
    correctAnswer: 'Bismillaahi wa \'ala millati Rasuulillaah',
    explanation:
      'Doa penurunan jenazah: "Bismillaahi wa \'ala millati Rasuulillaah" (HR. Abu Dawud, At-Tirmidzi, dan Ibnu Majah).',
  },
  {
    id: 'q39',
    topicId: 'menurunkan-jenazah',
    type: 'multiple-choice',
    question: 'Arti dari doa penurunan jenazah "Bismillaahi wa \'ala millati Rasuulillaah" adalah...',
    options: [
      'Kami milik Allah dan kepada-Nya kami kembali',
      'Dengan nama Allah dan di atas agama/sunnah Rasulullah',
      'Ya Allah, ampunilah dia dan rahmatilah dia',
      'Segala puji bagi Allah Tuhan semesta alam',
    ],
    correctAnswer: 'Dengan nama Allah dan di atas agama/sunnah Rasulullah',
    explanation:
      'Artinya: "Dengan nama Allah dan di atas agama/sunnah Rasulullah."',
  },
  {
    id: 'q40',
    topicId: 'menurunkan-jenazah',
    type: 'true-false',
    question: 'Benar atau Salah: Saat menurunkan jenazah dari arah kaki kubur, bagian kepala jenazah masuk terlebih dahulu.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Benar',
    explanation:
      'Benar. Kepala jenazah masuk lebih dulu secara perlahan.',
  },
  {
    id: 'q41',
    topicId: 'menurunkan-jenazah',
    type: 'multiple-choice',
    question: 'Untuk jenazah laki-laki, pihak yang paling berhak menurunkan adalah...',
    options: [
      'Kerabat perempuan terdekat',
      'Hanya petugas penggali kubur',
      'Siapa saja tanpa urutan prioritas',
      'Wali dan kerabat dekat laki-laki (ayah, anak, saudara, paman) atau orang yang ditunjuk wali',
    ],
    correctAnswer: 'Wali dan kerabat dekat laki-laki (ayah, anak, saudara, paman) atau orang yang ditunjuk wali',
    explanation:
      'Prioritas mengacu pada wali dan kerabat dekat laki-laki, berdasarkan QS. Al-Anfal: 75, atau orang yang ditunjuk keluarga.',
  },
  {
    id: 'q42',
    topicId: 'meletakkan-jenazah',
    type: 'multiple-choice',
    question: 'Bagaimana posisi jenazah yang benar di dalam liang lahad?',
    options: [
      'Terlentang menghadap ke atas',
      'Miring ke kiri menghadap kiblat',
      'Tengkurap menghadap tanah',
      'Miring ke kanan menghadap kiblat',
    ],
    correctAnswer: 'Miring ke kanan menghadap kiblat',
    explanation:
      'Jenazah dibaringkan di atas rusuk kanan dengan seluruh bagian depan tubuh dan wajah menghadap kiblat.',
  },
  {
    id: 'q43',
    topicId: 'meletakkan-jenazah',
    type: 'true-false',
    question: 'Benar atau Salah: Tali pengikat kain kafan tetap dibiarkan terikat erat setelah jenazah diletakkan di liang lahad.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Salah',
    explanation:
      'Salah. Seluruh simpul tali pengikat kain kafan harus dilepas.',
  },
  {
    id: 'q44',
    topicId: 'meletakkan-jenazah',
    type: 'true-false',
    question: 'Benar atau Salah: Meletakkan jenazah dalam posisi terlentang di liang lahad diharamkan.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Benar',
    explanation:
      'Benar. Posisi yang benar adalah miring ke kanan menghadap kiblat.',
  },
  {
    id: 'q45',
    topicId: 'meletakkan-jenazah',
    type: 'multiple-choice',
    question: 'Bagian wajah jenazah yang ditempelkan langsung ke tanah atau bata mentah adalah...',
    options: [
      'Dahi',
      'Pipi kiri',
      'Dagu',
      'Pipi kanan',
    ],
    correctAnswer: 'Pipi kanan',
    explanation:
      'Kain kafan di wajah disingkapkan secukupnya agar pipi kanan menempel pada tanah atau bata mentah.',
  },
  {
    id: 'q46',
    topicId: 'meletakkan-jenazah',
    type: 'multiple-choice',
    question: 'Apa yang dilakukan pada kain kafan di bagian wajah jenazah?',
    options: [
      'Dijahit rapat',
      'Dilapisi kain tambahan',
      'Disingkapkan secukupnya',
      'Diikat lebih kencang',
    ],
    correctAnswer: 'Disingkapkan secukupnya',
    explanation:
      'Penyingkapan dilakukan agar pipi kanan dapat menempel langsung pada tanah.',
  },
  {
    id: 'q47',
    topicId: 'meletakkan-jenazah',
    type: 'multiple-choice',
    question: 'Bagian tubuh jenazah yang disangga dengan gumpalan tanah atau batu bata mentah adalah...',
    options: [
      'Kedua tangan',
      'Punggung dan bagian belakang tubuh',
      'Kepala dan leher saja',
      'Perut',
    ],
    correctAnswer: 'Punggung dan bagian belakang tubuh',
    explanation:
      'Punggung disangga agar jenazah tidak terguling kembali ke posisi terlentang.',
  },
  {
    id: 'q48',
    topicId: 'meletakkan-jenazah',
    type: 'multiple-choice',
    question: 'Tujuan menyangga punggung jenazah dengan gumpalan tanah atau batu bata mentah adalah...',
    options: [
      'Agar kain kafan tidak kotor',
      'Agar kubur lebih tinggi',
      'Agar jenazah mudah diangkat kembali',
      'Agar posisi miring menghadap kiblat tetap stabil dan tidak terguling',
    ],
    correctAnswer: 'Agar posisi miring menghadap kiblat tetap stabil dan tidak terguling',
    explanation:
      'Penyangga menjaga posisi miring ke kanan menghadap kiblat tetap stabil.',
  },
  {
    id: 'q49',
    topicId: 'meletakkan-jenazah',
    type: 'true-false',
    question: 'Benar atau Salah: Ujung kaki jenazah juga ditempelkan ke tanah.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Benar',
    explanation:
      'Benar. Selain pipi kanan, ujung kaki juga ditempelkan ke tanah.',
  },
  {
    id: 'q50',
    topicId: 'meletakkan-jenazah',
    type: 'true-false',
    question: 'Benar atau Salah: Selama jenazah dimiringkan, arah hadap tubuhnya boleh bebas ke arah mana saja.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Salah',
    explanation:
      'Salah. Seluruh bagian depan tubuh dan wajah jenazah harus menghadap kiblat.',
  },
  {
    id: 'q51',
    topicId: 'meletakkan-jenazah',
    type: 'multiple-choice',
    question: 'Jenazah dibaringkan di atas rusuk sebelah...',
    options: [
      'Belakang saja',
      'Kiri',
      'Depan saja',
      'Kanan',
    ],
    correctAnswer: 'Kanan',
    explanation:
      'Jenazah dibaringkan di atas rusuk kanan dan menghadap kiblat.',
  },
  {
    id: 'q52',
    topicId: 'meletakkan-jenazah',
    type: 'order-steps',
    question: 'Urutkan penataan jenazah di dalam liang lahad berikut dari awal hingga akhir:',
    steps: [
      'Membaringkan jenazah miring di atas rusuk kanan menghadap kiblat',
      'Melepas seluruh simpul tali pengikat kain kafan',
      'Menyingkap kain kafan di wajah agar pipi kanan menempel ke tanah',
      'Menyangga punggung jenazah dengan gumpalan tanah atau bata mentah',
    ],
    explanation:
      'Urutannya: membaringkan miring ke kanan menghadap kiblat → melepas tali kafan → menyingkap wajah dan menempelkan pipi kanan ke tanah → menyangga punggung agar tidak terguling.',
  },
  {
    id: 'q53',
    topicId: 'menutup-liang-lahat',
    type: 'multiple-choice',
    question: 'Ceruk lahad ditutup rapat dengan menggunakan...',
    options: [
      'Papan kayu, bambu, atau susunan batu bata (labin)',
      'Kain tebal',
      'Beton cor',
      'Plastik dan terpal',
    ],
    correctAnswer: 'Papan kayu, bambu, atau susunan batu bata (labin)',
    explanation:
      'Penutup berupa papan, bambu, atau labin melindungi jasad dari tanah timbunan.',
  },
  {
    id: 'q54',
    topicId: 'menutup-liang-lahat',
    type: 'multiple-choice',
    question: 'Celah-celah di antara papan penutup lahad disumbat dengan...',
    options: [
      'Gumpalan tanah liat',
      'Kain perca',
      'Daun kering',
      'Semen',
    ],
    correctAnswer: 'Gumpalan tanah liat',
    explanation:
      'Celah disumbat tanah liat agar tanah timbunan tidak merusak atau menimpa jasad.',
  },
  {
    id: 'q55',
    topicId: 'menutup-liang-lahat',
    type: 'multiple-choice',
    question: 'Berapa genggaman tanah yang disunnahkan ditaburkan oleh hadirin dari arah kepala sebelum kubur ditimbun penuh?',
    options: [
      '1 genggam',
      '7 genggam',
      '5 genggam',
      '3 genggam',
    ],
    correctAnswer: '3 genggam',
    explanation:
      'Hadirin disunnahkan menaburkan tiga genggam tanah ke arah kepala jenazah sebelum penimbunan utama.',
  },
  {
    id: 'q56',
    topicId: 'menutup-liang-lahat',
    type: 'multiple-choice',
    question: 'Hadits tentang Rasulullah SAW menaburkan tanah ke arah kepala mayit tiga kali diriwayatkan oleh...',
    options: [
      'Muslim dari \'Uqbah bin \'Amir RA',
      'Ibnu Majah dari Abu Hurairah RA',
      'Bukhari dari Anas RA',
      'Abu Dawud dari Jabir RA',
    ],
    correctAnswer: 'Ibnu Majah dari Abu Hurairah RA',
    explanation:
      'Riwayat Ibnu Majah dari Abu Hurairah RA menjelaskan hal tersebut.',
  },
  {
    id: 'q57',
    topicId: 'menutup-liang-lahat',
    type: 'true-false',
    question: 'Benar atau Salah: Tanah yang ditaburkan hadirin dilemparkan ke arah bagian kepala jenazah.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Benar',
    explanation:
      'Benar. Tanah ditaburkan ke arah kepala sebanyak tiga kali.',
  },
  {
    id: 'q58',
    topicId: 'menutup-liang-lahat',
    type: 'multiple-choice',
    question: 'Ketinggian permukaan kuburan setelah ditimbun kira-kira...',
    options: [
      'Rata dengan tanah',
      'Satu jengkal (± 15–20 cm) dari tanah sekitarnya',
      'Satu meter',
      'Sebatas lutut orang dewasa',
    ],
    correctAnswer: 'Satu jengkal (± 15–20 cm) dari tanah sekitarnya',
    explanation:
      'Kubur ditinggikan sekitar satu jengkal; meninggikan secara berlebihan dilarang.',
  },
  {
    id: 'q59',
    topicId: 'menutup-liang-lahat',
    type: 'multiple-choice',
    question: 'Bentuk timbunan kuburan yang sesuai sunnah disebut...',
    options: [
      'Mukhayyam (berkubah)',
      'Musaththah (rata)',
      'Mustathil (persegi panjang datar)',
      'Musannam (gundukan seperti punuk unta)',
    ],
    correctAnswer: 'Musannam (gundukan seperti punuk unta)',
    explanation:
      'Musannam berarti cembung seperti punuk unta, sebagaimana kuburan Nabi SAW (Sahih Bukhari).',
  },
  {
    id: 'q60',
    topicId: 'menutup-liang-lahat',
    type: 'true-false',
    question: 'Benar atau Salah: Permukaan kuburan sebaiknya dibuat rata datar dengan tanah sekitarnya.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Salah',
    explanation:
      'Salah. Bentuk sunnahnya adalah musannam, yaitu cembung seperti punuk unta.',
  },
  {
    id: 'q61',
    topicId: 'menutup-liang-lahat',
    type: 'multiple-choice',
    question: 'Salah satu tujuan bentuk musannam adalah...',
    options: [
      'Agar tanah timbunan lebih hemat',
      'Agar mudah dibangun kijing',
      'Agar kubur terlihat megah',
      'Agar air hujan mengalir turun dan makam dikenali serta tidak terinjak',
    ],
    correctAnswer: 'Agar air hujan mengalir turun dan makam dikenali serta tidak terinjak',
    explanation:
      'Bentuk cembung membuat air hujan tidak menggenang dan menjadi penanda agar makam dihormati.',
  },
  {
    id: 'q62',
    topicId: 'menutup-liang-lahat',
    type: 'multiple-choice',
    question: 'Kesaksian bahwa kuburan Nabi SAW berbentuk musannam diriwayatkan oleh...',
    options: [
      'Ibnul Mundzir (Al-Awsath)',
      'Abu Thalhah (Sahih Muslim)',
      'Sufyan At-Tammar (Sahih Bukhari)',
      'Asy-Syaukani (Nailul Authar)',
    ],
    correctAnswer: 'Sufyan At-Tammar (Sahih Bukhari)',
    explanation:
      'Sufyan At-Tammar melihat kuburan Nabi SAW berbentuk gundukan punuk unta.',
  },
  {
    id: 'q63',
    topicId: 'menutup-liang-lahat',
    type: 'multiple-choice',
    question: 'Batu nisan sederhana disunnahkan diletakkan pada...',
    options: [
      'Di luar area pemakaman',
      'Tepat di tengah dan tinggi menjulang',
      'Sisi searah kepala jenazah',
      'Sisi searah kaki jenazah',
    ],
    correctAnswer: 'Sisi searah kepala jenazah',
    explanation:
      'Penanda berupa batu nisan sederhana diletakkan di sisi kepala jenazah (HR. Abu Dawud).',
  },
  {
    id: 'q64',
    topicId: 'menutup-liang-lahat',
    type: 'true-false',
    question: 'Benar atau Salah: Dalam kondisi normal, satu liang kubur hanya diperuntukkan bagi satu jenazah.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Benar',
    explanation:
      'Benar. Menggabungkan beberapa jenazah dalam satu kubur haram dalam kondisi normal, kecuali darurat.',
  },
  {
    id: 'q65',
    topicId: 'menutup-liang-lahat',
    type: 'multiple-choice',
    question: 'Dalam penguburan massal karena darurat, jenazah yang didahulukan ke arah kiblat adalah...',
    options: [
      'Yang paling tua',
      'Yang paling dahulu wafat',
      'Yang paling kaya',
      'Yang lebih banyak hafalan Al-Qur\'annya',
    ],
    correctAnswer: 'Yang lebih banyak hafalan Al-Qur\'annya',
    explanation:
      'Hal ini sebagaimana dilakukan Nabi SAW pada syuhada Uhud (HR. Bukhari).',
  },
  {
    id: 'q66',
    topicId: 'menutup-liang-lahat',
    type: 'multiple-choice',
    question: 'Jika terpaksa menggabungkan jenazah laki-laki dan wanita non-mahram dalam satu liang, penataannya adalah...',
    options: [
      'Keduanya berdampingan tanpa pembatas',
      'Laki-laki paling dekat kiblat, wanita di belakangnya dengan pembatas dinding tanah',
      'Wanita paling dekat kiblat',
      'Wanita diletakkan di atas jenazah laki-laki',
    ],
    correctAnswer: 'Laki-laki paling dekat kiblat, wanita di belakangnya dengan pembatas dinding tanah',
    explanation:
      'Penjelasan Imam Syafi\'i dalam Al-Umm: laki-laki di depan, wanita di belakang dengan pembatas tanah.',
  },
  {
    id: 'q67',
    topicId: 'menutup-liang-lahat',
    type: 'true-false',
    question: 'Benar atau Salah: Meninggikan kuburan secara berlebihan termasuk hal yang dilarang.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Benar',
    explanation:
      'Benar. Kuburan cukup ditinggikan sekitar satu jengkal.',
  },
  {
    id: 'q68',
    topicId: 'menutup-liang-lahat',
    type: 'order-steps',
    question: 'Urutkan tahapan penutupan dan penandaan kubur berikut dari awal hingga akhir:',
    steps: [
      'Menutup ceruk lahad dengan papan/bambu/labin dan menyumbat celahnya',
      'Hadirin menaburkan tiga genggam tanah ke arah kepala jenazah',
      'Menimbun kubur hingga setinggi ± satu jengkal berbentuk musannam',
      'Memasang batu nisan sederhana di sisi kepala jenazah',
    ],
    explanation:
      'Urutannya: menutup lahad → menabur tanah tiga kali → menimbun membentuk musannam → memasang nisan sederhana.',
  },
  {
    id: 'q69',
    topicId: 'adab-setelah-penguburan',
    type: 'true-false',
    question: 'Benar atau Salah: Setelah pemakaman selesai, hadirin dianjurkan mendoakan ampunan dan keteguhan bagi jenazah.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Benar',
    explanation:
      'Benar. Rasulullah SAW menganjurkan memohonkan ampunan dan keteguhan setelah jenazah selesai dikuburkan (HR. Abu Dawud).',
  },
  {
    id: 'q70',
    topicId: 'adab-setelah-penguburan',
    type: 'multiple-choice',
    question: 'Dua materi pokok doa bagi jenazah setelah pemakaman adalah...',
    options: [
      'Syukur dan sabar',
      'Taubat dan zuhud',
      'Istighfar (ampunan) dan tsabat (keteguhan)',
      'Tahmid dan takbir',
    ],
    correctAnswer: 'Istighfar (ampunan) dan tsabat (keteguhan)',
    explanation:
      'Doa difokuskan pada permohonan ampunan dan keteguhan dalam menjawab pertanyaan Malaikat Munkar dan Nakir.',
  },
  {
    id: 'q71',
    topicId: 'adab-setelah-penguburan',
    type: 'multiple-choice',
    question: 'Mengapa disunnahkan memohonkan keteguhan (tatsbit) bagi jenazah setelah dikuburkan?',
    options: [
      'Karena keluarga belum ikhlas',
      'Karena ia sedang menunggu hari kiamat',
      'Karena ia sedang ditanya oleh Malaikat Munkar dan Nakir',
      'Karena kubur akan segera dibongkar',
    ],
    correctAnswer: 'Karena ia sedang ditanya oleh Malaikat Munkar dan Nakir',
    explanation:
      'Sabda Nabi SAW: "...mintakanlah keteguhan untuknya, karena sesungguhnya dia sekarang sedang ditanya."',
  },
  {
    id: 'q72',
    topicId: 'adab-setelah-penguburan',
    type: 'multiple-choice',
    question: 'Hadits "Istaghfiruu li-akhiikum wa saluu lahut-tatsbiit..." diriwayatkan oleh...',
    options: [
      'Bukhari',
      'Abu Dawud',
      'Ibnu Majah',
      'At-Tirmidzi',
    ],
    correctAnswer: 'Abu Dawud',
    explanation:
      'Tuntunan mendoakan mayit pasca pemakaman diriwayatkan oleh Abu Dawud.',
  },
  {
    id: 'q73',
    topicId: 'adab-setelah-penguburan',
    type: 'multiple-choice',
    question: 'Apa arti dari "Istaghfiruu li-akhiikum wa saluu lahut-tatsbiita..."?',
    options: [
      'Segeralah pulang karena pemakaman telah selesai',
      'Doakanlah keluarga yang ditinggalkan agar bersabar',
      'Mohonkanlah ampunan untuk saudara kalian dan mintakanlah keteguhan untuknya',
      'Bacalah Al-Qur\'an sebanyak-banyaknya di kubur',
    ],
    correctAnswer: 'Mohonkanlah ampunan untuk saudara kalian dan mintakanlah keteguhan untuknya',
    explanation:
      'Itulah arti hadits tentang mendoakan ampunan dan keteguhan bagi jenazah.',
  },
  {
    id: 'q74',
    topicId: 'adab-setelah-penguburan',
    type: 'true-false',
    question: 'Benar atau Salah: Pengiring jenazah boleh duduk di area pemakaman sebelum jenazah diletakkan di liang lahad.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Salah',
    explanation:
      'Salah. Nabi SAW bersabda, "Jika kalian mengiringi jenazah, janganlah duduk sampai jenazah diletakkan." (HR. Bukhari dan Muslim dari Abu Sa\'id Al-Khudri RA).',
  },
  {
    id: 'q75',
    topicId: 'adab-setelah-penguburan',
    type: 'multiple-choice',
    question: 'Hadits larangan duduk sebelum jenazah diletakkan diriwayatkan Bukhari dan Muslim dari sahabat...',
    options: [
      'Jabir RA',
      'Ibnu Abbas RA',
      'Abu Sa\'id Al-Khudri RA',
      'Abu Hurairah RA',
    ],
    correctAnswer: 'Abu Sa\'id Al-Khudri RA',
    explanation:
      'Larangan duduk sebelum jenazah diletakkan bersumber dari Abu Sa\'id Al-Khudri RA.',
  },
  {
    id: 'q76',
    topicId: 'adab-setelah-penguburan',
    type: 'multiple-choice',
    question: 'Sikap yang disunnahkan bagi hadirin setelah penimbunan tanah selesai adalah...',
    options: [
      'Membongkar kembali sebagian timbunan',
      'Berdiri sejenak di samping makam untuk mendoakan almarhum',
      'Duduk berkumpul di atas gundukan kubur',
      'Langsung pulang tanpa berdoa',
    ],
    correctAnswer: 'Berdiri sejenak di samping makam untuk mendoakan almarhum',
    explanation:
      'Hadirin tidak langsung beranjak, melainkan berdiri sejenak guna mendoakan almarhum.',
  },
  {
    id: 'q77',
    topicId: 'adab-setelah-penguburan',
    type: 'multiple-choice',
    question: 'Apa yang disunnahkan dilakukan pada permukaan tanah kuburan setelah ditimbun?',
    options: [
      'Menanam pohon besar',
      'Menaburkan semen',
      'Memasang lampu penerangan khusus',
      'Menyiramkan air bersih atau menaruh pelepah tanaman yang masih basah',
    ],
    correctAnswer: 'Menyiramkan air bersih atau menaruh pelepah tanaman yang masih basah',
    explanation:
      'Disunnahkan menyiramkan air bersih atau menaruh pelepah basah di atas kubur.',
  },
  {
    id: 'q78',
    topicId: 'adab-setelah-penguburan',
    type: 'true-false',
    question: 'Benar atau Salah: Islam membolehkan keluarga menangis secara wajar atau mencium kening jenazah sebagai tanda kasih sayang.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Benar',
    explanation:
      'Benar. Yang dilarang adalah ekspresi duka berlebihan seperti meratap.',
  },
  {
    id: 'q79',
    topicId: 'adab-setelah-penguburan',
    type: 'multiple-choice',
    question: 'Meratap histeris, menjerit-jerit, menampar pipi, dan merobek pakaian karena kematian disebut...',
    options: [
      'Niyahah',
      'Istirja\'',
      'Tidhkarul maut',
      'Tatsbit',
    ],
    correctAnswer: 'Niyahah',
    explanation:
      'Niyahah (meratap) hukumnya haram.',
  },
  {
    id: 'q80',
    topicId: 'adab-setelah-penguburan',
    type: 'multiple-choice',
    question: 'Manakah yang termasuk perbuatan yang diharamkan saat berduka?',
    options: [
      'Merobek-robek pakaian dan menjerit-jerit',
      'Mendoakan almarhum',
      'Menangis secara wajar',
      'Mencium kening jenazah',
    ],
    correctAnswer: 'Merobek-robek pakaian dan menjerit-jerit',
    explanation:
      'Menangis wajar dan mencium kening diperbolehkan, sedangkan meratap dan merobek pakaian diharamkan.',
  },
  {
    id: 'q81',
    topicId: 'adab-setelah-penguburan',
    type: 'multiple-choice',
    question: 'Tujuan utama ziarah kubur menurut syariat adalah...',
    options: [
      'Mengingat kematian dan mendoakan keselamatan ahli kubur',
      'Meminta pertolongan kepada penghuni kubur',
      'Menggelar perayaan tahunan',
      'Mencari nomor keberuntungan',
    ],
    correctAnswer: 'Mengingat kematian dan mendoakan keselamatan ahli kubur',
    explanation:
      'Ziarah disyariatkan untuk tidhkarul maut dan mendoakan ahli kubur, dengan menjauhi syirik dan bid\'ah.',
  },
  {
    id: 'q82',
    topicId: 'adab-setelah-penguburan',
    type: 'true-false',
    question: 'Benar atau Salah: Ziarah kubur disyariatkan bagi kaum Muslimin dengan menjauhi praktik syirik dan bid\'ah.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Benar',
    explanation:
      'Benar. Ziarah dianjurkan untuk mengingat kematian dan mendoakan ahli kubur.',
  },
  {
    id: 'q83',
    topicId: 'larangan-penguburan',
    type: 'multiple-choice',
    question: 'Manakah yang BUKAN termasuk larangan dalam hadits shahih tentang perlakuan terhadap kuburan?',
    options: [
      'Menaburkan tiga genggam tanah ke arah kepala jenazah',
      'Membangun bangunan di atas kuburan',
      'Mengapur atau menyemen kuburan',
      'Menduduki kuburan',
    ],
    correctAnswer: 'Menaburkan tiga genggam tanah ke arah kepala jenazah',
    explanation:
      'Menaburkan tanah tiga genggam adalah sunnah. Yang dilarang: mengapur, menduduki, membangun, dan menulis di atas kuburan.',
  },
  {
    id: 'q84',
    topicId: 'larangan-penguburan',
    type: 'multiple-choice',
    question: 'Istilah Tajshish dalam larangan penguburan berarti...',
    options: [
      'Mengapur, menyemen, mengecor, atau mempaving kuburan',
      'Menulis di batu nisan',
      'Menduduki kuburan',
      'Menjadikan kuburan masjid',
    ],
    correctAnswer: 'Mengapur, menyemen, mengecor, atau mempaving kuburan',
    explanation:
      'Tajshish adalah melapisi kuburan dengan kapur, semen, cor, atau paving.',
  },
  {
    id: 'q85',
    topicId: 'larangan-penguburan',
    type: 'multiple-choice',
    question: 'Membangun kubah, rumah, tembok permanen, atau kijing di atas kuburan disebut...',
    options: [
      'Al-Ittikhad',
      'Al-Bina\'',
      'Al-Qu\'ud',
      'Al-Kitabah',
    ],
    correctAnswer: 'Al-Bina\'',
    explanation:
      'Al-Bina\' berarti membangun sesuatu di atas kuburan.',
  },
  {
    id: 'q86',
    topicId: 'larangan-penguburan',
    type: 'multiple-choice',
    question: 'Menduduki, menginjak, melangkahi, atau melintasi gundukan kubur termasuk larangan...',
    options: [
      'Al-Kitabah',
      'Tajshish',
      'Al-Qu\'ud',
      'Al-Bina\'',
    ],
    correctAnswer: 'Al-Qu\'ud',
    explanation:
      'Al-Qu\'ud berkaitan dengan menduduki atau menginjak kuburan.',
  },
  {
    id: 'q87',
    topicId: 'larangan-penguburan',
    type: 'true-false',
    question: 'Benar atau Salah: Hadits larangan mengapur, menduduki, membangun, dan menulis di atas kuburan tercantum antara lain dalam HR. Muslim no. 970.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Benar',
    explanation:
      'Benar. Hadits tersebut juga diriwayatkan oleh Abu Dawud no. 3225.',
  },
  {
    id: 'q88',
    topicId: 'larangan-penguburan',
    type: 'multiple-choice',
    question: 'Pendapat yang menyatakan menulis di atas kuburan haram mutlak dipegang oleh...',
    options: [
      'Al-Utsaimin',
      'Hanafiyah',
      'Asy-Syaukani dan Ibnu Baz',
      'Jumhur ulama',
    ],
    correctAnswer: 'Asy-Syaukani dan Ibnu Baz',
    explanation:
      'Mereka berpegang pada keumuman larangan hadits Jabir RA.',
  },
  {
    id: 'q89',
    topicId: 'larangan-penguburan',
    type: 'multiple-choice',
    question: 'Menurut jumhur ulama, hukum menulis di atas kuburan adalah...',
    options: [
      'Makruh',
      'Haram mutlak',
      'Wajib',
      'Sunnah',
    ],
    correctAnswer: 'Makruh',
    explanation:
      'Jumhur memandang larangan bersifat tanzih (penyucian) agar tidak menyerupai tradisi kemegahan.',
  },
  {
    id: 'q90',
    topicId: 'larangan-penguburan',
    type: 'true-false',
    question: 'Benar atau Salah: Menurut pendapat rajih (Hanafiyah, As-Subki, Al-Utsaimin), menuliskan nama jenazah seperlunya sebagai penanda makam diperbolehkan.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Benar',
    explanation:
      'Benar. Tujuannya agar makam dikenali keluarga dan tidak hilang atau terinjak.',
  },
  {
    id: 'q91',
    topicId: 'larangan-penguburan',
    type: 'multiple-choice',
    question: 'Menurut pendapat rajih, tulisan di atas nisan yang tetap diharamkan adalah...',
    options: [
      'Pujian-pujian jahiliyah atau bait puisi',
      'Nama jenazah beserta tanggal wafat saja',
      'Nama jenazah seperlunya',
      'Penanda sederhana agar makam dikenali',
    ],
    correctAnswer: 'Pujian-pujian jahiliyah atau bait puisi',
    explanation:
      'Tulisan yang diharamkan adalah pujian jahiliyah dan bait puisi yang berlebihan.',
  },
  {
    id: 'q92',
    topicId: 'larangan-penguburan',
    type: 'true-false',
    question: 'Benar atau Salah: Mendirikan masjid di atas kuburan diperbolehkan jika bertujuan untuk memuliakan almarhum.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Salah',
    explanation:
      'Salah. Mendirikan masjid di atas kuburan diharamkan, begitu pula shalat menghadap kuburan dan thawaf mengelilinginya.',
  },
  {
    id: 'q93',
    topicId: 'larangan-penguburan',
    type: 'multiple-choice',
    question: 'Manakah yang termasuk menjadikan kuburan sebagai tempat ibadah yang diharamkan?',
    options: [
      'Mendoakan jenazah dengan khusyuk',
      'Menyiramkan air di atas kubur',
      'Melakukan thawaf mengelilingi kuburan',
      'Berziarah untuk mengingat kematian',
    ],
    correctAnswer: 'Melakukan thawaf mengelilingi kuburan',
    explanation:
      'Thawaf, shalat menghadap kuburan, penerangan khusus, dan perayaan tahunan di kuburan termasuk perbuatan terlarang.',
  },
  {
    id: 'q94',
    topicId: 'larangan-penguburan',
    type: 'true-false',
    question: 'Benar atau Salah: Menjadikan kuburan sebagai tempat perayaan tahunan ("\'ied") diharamkan.',
    options: ['Benar', 'Salah'],
    correctAnswer: 'Benar',
    explanation:
      'Benar. Hal ini termasuk bentuk menjadikan kuburan sebagai tempat ibadah.',
  },
  {
    id: 'q95',
    topicId: 'larangan-penguburan',
    type: 'multiple-choice',
    question: 'Menurut hadits riwayat Muslim, hal yang lebih baik daripada duduk di atas kuburan adalah...',
    options: [
      'Duduk di atas batu',
      'Berdiri sambil berzikir',
      'Duduk di atas bara api',
      'Duduk di atas rumput',
    ],
    correctAnswer: 'Duduk di atas bara api',
    explanation:
      'Hadits tersebut menunjukkan beratnya larangan menduduki kuburan.',
  },
  {
    id: 'q96',
    topicId: 'larangan-penguburan',
    type: 'multiple-choice',
    question: 'Cara menandai makam yang sesuai tuntunan syariat adalah...',
    options: [
      'Mengecor seluruh permukaan kubur',
      'Menggunakan batu nisan sederhana tanpa bangunan permanen di atas jasad',
      'Mendirikan kubah di atas makam',
      'Membangun kijing dari keramik',
    ],
    correctAnswer: 'Menggunakan batu nisan sederhana tanpa bangunan permanen di atas jasad',
    explanation:
      'Penanda makam cukup dengan batu nisan sederhana tanpa bangunan permanen.',
  },
]