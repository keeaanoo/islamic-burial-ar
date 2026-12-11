import { Link, useNavigate } from 'react-router-dom'
import { Camera, Sun, Scan, AlertTriangle, ChevronRight, BookOpen } from 'lucide-react'
import Layout from '../components/Layout'

const guideSteps = [
  {
    icon: Camera,
    title: 'Izinkan Akses Kamera',
    desc: 'Saat masuk ke tampilan AR, browser akan meminta izin kamera. Pilih "Izinkan" agar kamera dapat mendeteksi marker.',
    color: 'bg-[#1CB0F6]/15 text-[#1CB0F6]',
  },
  {
    icon: Sun,
    title: 'Pastikan Pencahayaan Cukup',
    desc: 'Gunakan aplikasi di ruangan yang terang. Hindari bayangan gelap atau pantulan cahaya berlebih pada permukaan marker.',
    color: 'bg-[#FFB020]/15 text-[#D98200]',
  },
  {
    icon: Scan,
    title: 'Arahkan Kamera ke Marker',
    desc: 'Posisikan marker (QR) pada jarak sekitar 20–40 cm di depan kamera hingga model 3D muncul secara otomatis.',
    color: 'bg-[#58CC02]/15 text-[#46A302]',
  },
]

const troubleshootingTips = [
  {
    id: 'camera',
    icon: Camera,
    text: 'Jika kamera tidak muncul, periksa pengaturan izin kamera pada browser Anda dan muat ulang halaman.',
  },
  {
    id: 'marker',
    icon: Scan,
    text: 'Jika model 3D tidak terdeteksi, pastikan seluruh bagian marker terlihat jelas dan tidak terpotong.',
  },
  {
    id: 'materi',
    icon: BookOpen,
    text: <>Jika perangkat tidak mendukung WebAR, pelajari seluruh tahapan melalui halaman <strong>Materi</strong>.</>,
  },
]

export default function ARGuide() {
  const navigate = useNavigate()

  return (
    <Layout maxWidth="max-w-3xl">
      <div className="space-y-6">
        <div className="space-y-2">
          <span className="inline-block px-3 py-1 rounded-full bg-[#1CB0F6]/15 text-[#1CB0F6] text-xs font-extrabold uppercase">
            Persiapan WebAR
          </span>
          <h1 className="text-2xl md:text-3xl font-black">Panduan Sebelum Memulai AR</h1>
          <p className="text-sm md:text-base text-[#595959]">
            Ikuti langkah berikut agar pengalaman visualisasi 3D berjalan lancar. Kamera baru akan aktif setelah Anda menekan tombol mulai.
          </p>
        </div>

        {/* Guide Cards */}
        <div className="space-y-3">
          {guideSteps.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.title}
                className="bg-white border-2 border-[#E5E5E5] rounded-2xl p-4 md:p-5 flex items-start gap-3 md:gap-4"
              >
                <div className={`w-10 h-10 md:w-11 md:h-11 rounded-xl shrink-0 flex items-center justify-center ${step.color}`}>
                  <Icon className="w-5 h-5 md:w-6 md:h-6" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <h2 className="font-extrabold text-base leading-snug">{step.title}</h2>
                  <p className="text-sm text-[#595959] leading-relaxed">{step.desc}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Troubleshooting */}
        <div className="bg-[#F7F7F7] border-2 border-[#E5E5E5] rounded-2xl p-5 space-y-2">
          <div className="flex items-center gap-2 font-extrabold text-sm text-[#3C3C3C]">
            <AlertTriangle className="w-4 h-4 text-[#FFB020]" />
            <span>Jika Mengalami Kendala (Troubleshooting)</span>
          </div>
          <div className="space-y-3 pt-1">
            {troubleshootingTips.map((tip) => {
              const Icon = tip.icon
              return (
                <div key={tip.id} className="flex items-start gap-2.5">
                  <Icon className="w-4 h-4 mt-0.5 shrink-0 text-[#595959]" aria-hidden="true" />
                  <p className="min-w-0 text-xs md:text-sm text-[#595959] leading-relaxed">{tip.text}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            onClick={() => navigate('/ar')}
            className="btn-duo-primary px-7 py-3.5 rounded-2xl text-base font-extrabold flex items-center gap-2 cursor-pointer"
          >
            <span>Mulai Pengalaman AR</span>
            <ChevronRight className="w-5 h-5" />
          </button>
          <Link
            to="/materi"
            className="btn-duo-secondary px-5 py-3.5 rounded-2xl text-sm font-bold flex items-center gap-2"
          >
            <BookOpen className="w-4 h-4 text-[#58CC02]" />
            <span>Baca Materi Dulu</span>
          </Link>
        </div>
      </div>
    </Layout>
  )
}
