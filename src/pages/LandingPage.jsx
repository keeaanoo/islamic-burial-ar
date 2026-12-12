import { useNavigate } from 'react-router-dom'
import { BookOpen, Scan, HeartHandshake, Trophy, ChevronRight, ShieldCheck } from 'lucide-react'
import ContrastSettings from '../components/ContrastSettings'

const features = [
  {
    icon: BookOpen,
    title: 'Materi Terstruktur',
    desc: '7 bab pembelajaran runtut dari persiapan hingga adab setelah penguburan.',
    color: 'bg-[#58CC02]/15 text-[#46A302]',
  },
  {
    icon: Scan,
    title: 'Visualisasi WebAR 3D',
    desc: 'Simulasi interaktif tahapan penguburan langsung melalui kamera perangkat.',
    color: 'bg-[#1CB0F6]/15 text-[#1CB0F6]',
  },
  {
    icon: HeartHandshake,
    title: 'Doa & Niat Lengkap',
    desc: 'Teks Arab, latin, dan terjemahan bahasa Indonesia yang mudah dibaca.',
    color: 'bg-[#CE82FF]/15 text-[#9B51E0]',
  },
  {
    icon: Trophy,
    title: 'Kuis Interaktif',
    desc: 'Uji pemahaman dengan soal pilihan ganda, benar/salah, dan urutkan langkah.',
    color: 'bg-[#FFB020]/15 text-[#D98200]',
  },
]

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-white text-[#3C3C3C] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] btn-duo-primary rounded-xl px-4 py-2 font-bold"
      >
        Lewati ke konten utama
      </a>

      {/* Header */}
      <header className="border-b-2 border-[#E5E5E5] bg-white">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 font-extrabold text-lg">
            <img
              src={`${import.meta.env.BASE_URL}logo.svg`}
              alt="Islamic Burial AR"
              className="w-9 h-9 object-contain"
            />
            <span>Islamic Burial AR</span>
          </div>
          <ContrastSettings compact />
        </div>
      </header>

      {/* Hero Section */}
      <main id="main-content" tabIndex="-1" className="flex-1 max-w-5xl mx-auto px-4 py-10 md:py-16 space-y-14">
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-5">
            {/* <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#58CC02]/15 text-[#2E6B00] text-xs font-extrabold uppercase tracking-wide">
              Platform Edukasi WebAR Islami
            </span> */}
            <h1 className="text-3xl md:text-5xl font-black leading-tight text-[#3C3C3C]">
              Pelajari Tata Cara Penguburan Jenazah Secara Interaktif
            </h1>
            <p className="text-base md:text-lg text-[#595959] leading-relaxed">
              Islamic Burial AR menggabungkan materi terstruktur, visualisasi 3D Augmented Reality, kumpulan doa, dan kuis interaktif agar proses belajar lebih jelas dan mudah dipahami.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => navigate('/beranda')}
                className="btn-duo-primary px-7 py-3.5 rounded-2xl text-base font-extrabold flex items-center gap-2 cursor-pointer"
              >
                <span>Mulai Belajar</span>
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => navigate('/petunjuk')}
                className="btn-duo-secondary px-6 py-3.5 rounded-2xl text-base font-bold cursor-pointer"
              >
                Lihat Panduan AR
              </button>
            </div>
          </div>

          {/* Visual Preview Card */}
          {/* <div className="bg-[#F7F7F7] border-2 border-[#E5E5E5] rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#595959]">
                Pratinjau Pengalaman Belajar
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[#58CC02] text-white text-xs font-bold">
                7 Bab • 5 Tahap AR
              </span>
            </div>
            <div className="space-y-3">
              <div className="bg-white border-2 border-[#E5E5E5] rounded-2xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#58CC02]/15 text-[#2E6B00] flex items-center justify-center font-black">
                  1
                </div>
                <div className="flex-1">
                  <p className="font-bold text-sm">Baca Materi Terstruktur</p>
                  <p className="text-xs text-[#595959]">Pahami dasar hukum, ukuran liang, hingga adab.</p>
                </div>
              </div>
              <div className="bg-white border-2 border-[#E5E5E5] rounded-2xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#1CB0F6]/15 text-[#1CB0F6] flex items-center justify-center font-black">
                  2
                </div>
                <div className="flex-1">
                  <p className="font-bold text-sm">Simulasi 3D dengan WebAR</p>
                  <p className="text-xs text-[#595959]">Arahkan kamera ke marker untuk melihat model 3D.</p>
                </div>
              </div>
              <div className="bg-white border-2 border-[#E5E5E5] rounded-2xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FFB020]/15 text-[#D98200] flex items-center justify-center font-black">
                  3
                </div>
                <div className="flex-1">
                  <p className="font-bold text-sm">Uji Pemahaman Lewat Kuis</p>
                  <p className="text-xs text-[#595959]">Dapatkan umpan balik langsung dan penjelasan.</p>
                </div>
              </div>
            </div>
          </div> */}
        </section>

        {/* Features Grid */}
        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl md:text-3xl font-black">Metode Belajar Lengkap</h2>
            <p className="text-sm md:text-base text-[#595959]">
              Dirancang agar mudah diikuti oleh pelajar, mahasiswa, pengajar, maupun masyarakat umum.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="bg-white border-2 border-[#E5E5E5] rounded-2xl p-5 space-y-3"
                >
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${item.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-extrabold text-base">{item.title}</h3>
                  <p className="text-sm text-[#595959] leading-relaxed">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Educational Disclaimer */}
        <section className="bg-[#F7F7F7] border-2 border-[#E5E5E5] rounded-2xl p-5 flex items-start gap-3">
          <ShieldCheck className="w-6 h-6 text-[#1CB0F6] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h3 className="font-extrabold text-sm">Catatan</h3>
            <p className="text-xs md:text-sm text-[#595959] leading-relaxed">
              Platform ini merupakan media bantu pembelajaran. Materi keagamaan di dalamnya tidak menggantikan bimbingan langsung dari ustadz, guru agama, atau otoritas keagamaan setempat.
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}
