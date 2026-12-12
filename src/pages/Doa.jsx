import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Copy, Check, BookOpen, Home } from 'lucide-react'
import Layout from '../components/Layout'
import { doaData } from '../data/doaData'

export default function Doa() {
  const [copiedId, setCopiedId] = useState(null)

  const handleCopy = async (item) => {
    const text = `${item.title}\n\n${item.arabic}\n${item.latin}\nArtinya: "${item.translation}"`
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(item.id)
      setTimeout(() => setCopiedId(null), 2000)
    } catch {
      // Ignore clipboard error
    }
  }

  return (
    <Layout maxWidth="max-w-3xl">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl md:text-3xl font-black">Doa & Niat Penguburan</h1>
            <p className="text-sm text-[#595959]">
              Kumpulan bacaan doa dan niat yang berkaitan dengan proses penguburan jenazah.
            </p>
          </div>
          <div className="flex gap-2">
            <Link
              to="/materi"
              className="btn-duo-secondary px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
            >
              <BookOpen className="w-4 h-4 text-[#58CC02]" />
              <span>Materi</span>
            </Link>
            <Link
              to="/beranda"
              className="btn-duo-secondary px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
            >
              <Home className="w-4 h-4 text-[#1CB0F6]" />
              <span>Beranda</span>
            </Link>
          </div>
        </div>

        <div className="space-y-4">
          {doaData.map((item) => {
            const isCopied = copiedId === item.id
            return (
              <article
                key={item.id}
                className="bg-white border-2 border-[#E5E5E5] rounded-2xl p-5 md:p-6 space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <h2 className="font-extrabold text-base md:text-lg text-[#3C3C3C]">
                      {item.title}
                    </h2>
                    <p className="text-xs text-[#595959]">{item.context}</p>
                  </div>
                  <button
                    onClick={() => handleCopy(item)}
                    className="btn-duo-secondary px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer"
                    aria-label={`Salin ${item.title}`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#58CC02]" />
                        <span className="text-[#2E6B00]">Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>

                <p
                  lang="ar"
                  dir="rtl"
                  className="text-right text-xl md:text-2xl leading-loose font-semibold text-[#3C3C3C] bg-[#F7F7F7] rounded-xl p-4"
                >
                  {item.arabic}
                </p>

                <div className="space-y-2 text-sm">
                  <p className="italic font-semibold text-[#46A302]">{item.latin}</p>
                  <p className="text-[#3C3C3C] leading-relaxed">
                    <span className="font-bold">Artinya: </span>"{item.translation}"
                  </p>
                  {item.note && (
                    <p className="text-xs text-[#595959] pt-1 border-t border-[#E5E5E5]">
                      Catatan: {item.note}
                    </p>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </Layout>
  )
}
