import { Link } from 'react-router-dom'
import { Bot, Server, ShieldAlert, BookOpen, HeartHandshake } from 'lucide-react'
import Layout from '../components/Layout'

export default function Asisten() {
  return (
    <Layout maxWidth="max-w-3xl">
      <div className="space-y-6">
        <div className="space-y-2">
          <span className="inline-block px-3 py-1 rounded-full bg-[#1CB0F6]/15 text-[#1CB0F6] text-xs font-extrabold uppercase">
            Fase 3 • Arsitektur Asisten AI
          </span>
          <h1 className="text-2xl md:text-3xl font-black">Asisten Belajar AI</h1>
          <p className="text-sm md:text-base text-[#777777]">
            Asisten tanya jawab untuk membantu memahami materi penguburan jenazah, istilah fikih, dan langkah AR.
          </p>
        </div>

        {/* Status Card */}
        <div className="bg-[#FFB020]/10 border-2 border-[#FFB020]/40 rounded-2xl p-5 flex items-start gap-3">
          <ShieldAlert className="w-6 h-6 text-[#D98200] shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <h2 className="font-extrabold text-sm text-[#3C3C3C]">
              Konfigurasi Backend Diperlukan
            </h2>
            <p className="text-xs md:text-sm text-[#3C3C3C]/80 leading-relaxed">
              Aplikasi ini berjalan sebagai frontend statis (Vite + GitHub Pages). Untuk menjaga keamanan API key dan akurasi jawaban keagamaan, layanan Asisten AI memerlukan endpoint backend/serverless tersendiri sebelum dapat digunakan secara langsung.
            </p>
          </div>
        </div>

        {/* Architecture Overview */}
        <div className="bg-white border-2 border-[#E5E5E5] rounded-2xl p-5 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#1CB0F6]/15 text-[#1CB0F6] flex items-center justify-center">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-base">Rancangan Arsitektur</h2>
              <p className="text-xs text-[#777777]">Siap dihubungkan ke backend API</p>
            </div>
          </div>

          <ul className="space-y-2 text-sm text-[#3C3C3C] list-disc pl-5">
            <li>
              <strong>Sumber Pengetahuan Terverifikasi:</strong> Menggunakan 7 bab pada <code>lessonsData.js</code> dan <code>doaData.js</code> sebagai konteks utama.
            </li>
            <li>
              <strong>Keamanan API Key:</strong> Permintaan ke model AI dikirim melalui backend proxy (misalnya Cloudflare Workers / Vercel Functions), bukan langsung dari browser.
            </li>
            <li>
              <strong>Batasan Jawaban:</strong> Selalu menyertakan referensi bab terkait dan tidak mengarang dalil atau fatwa baru.
            </li>
          </ul>
        </div>

        {/* Alternative Navigation */}
        <div className="bg-[#F7F7F7] border-2 border-[#E5E5E5] rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2 font-extrabold text-sm">
            <Server className="w-4 h-4 text-[#777777]" />
            <span>Sambil menunggu konfigurasi backend, Anda dapat belajar melalui:</span>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/materi"
              className="btn-duo-primary px-5 py-2.5 rounded-xl text-sm font-extrabold flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4" />
              <span>Buka Materi Pembelajaran</span>
            </Link>
            <Link
              to="/doa"
              className="btn-duo-secondary px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2"
            >
              <HeartHandshake className="w-4 h-4 text-[#CE82FF]" />
              <span>Lihat Doa & Niat</span>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  )
}
