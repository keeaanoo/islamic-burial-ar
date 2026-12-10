import { Link } from 'react-router-dom'
import { ChevronLeft, ExternalLink, BookMarked } from 'lucide-react'
import Layout from '../components/Layout'
import { referensiPenguburanList } from '../data/referenceData'

export default function Referensi() {
  return (
    <Layout maxWidth="max-w-3xl">
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-3">
          <Link
            to="/materi"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#595959] hover:text-[#3C3C3C]"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Kembali ke Materi</span>
          </Link>
        </div>

        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1CB0F6]/15 text-[#1CB0F6] text-xs font-extrabold uppercase">
            <BookMarked className="w-3.5 h-3.5" />
            <span>Sumber & Rujukan</span>
          </span>
          <h1 className="text-2xl md:text-3xl font-black text-[#3C3C3C]">
            Referensi Materi Penguburan
          </h1>
          <p className="text-sm md:text-base text-[#595959]">
            Daftar artikel fikih, panduan organisasi, dan video kajian yang menjadi rujukan penyusunan materi pembelajaran.
          </p>
        </div>

        <div className="space-y-3">
          {referensiPenguburanList.map((ref) => (
            <article
              key={ref.id}
              className="bg-white border-2 border-[#E5E5E5] rounded-2xl p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-[#58CC02]/15 text-[#58CC02]">
                  {ref.type}
                </span>
                <span className="text-xs font-bold text-[#595959]">{ref.publisher}</span>
              </div>

              <div className="space-y-1">
                <h2 className="font-extrabold text-base md:text-lg text-[#3C3C3C]">
                  {ref.title}
                </h2>
                <p className="text-xs md:text-sm text-[#595959] leading-relaxed">
                  {ref.description}
                </p>
              </div>

              <a
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-duo-secondary inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold text-[#1CB0F6]"
              >
                <span>Buka Sumber</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </Layout>
  )
}
