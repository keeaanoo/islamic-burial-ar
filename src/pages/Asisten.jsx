import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Bot, BookOpen, RotateCcw, ShieldAlert, UserRound } from 'lucide-react'
import Layout from '../components/Layout'

const initialMessage = {
  role: 'assistant',
  text: 'Assalamu’alaikum! Saya Asisten Belajar versi demo. Pilih salah satu pertanyaan di bawah untuk melihat jawaban dari materi yang tersedia.',
}

const questionOptions = [
  {
    id: 'lahad-syaqq',
    question: 'Apa perbedaan liang lahad dan syaqq?',
    answer:
      'Liang lahad dibuat sebagai ceruk di sisi dinding kubur yang mengarah ke kiblat, sedangkan liang syaqq berupa parit di tengah dasar kubur. Lahad lebih utama jika tanahnya kokoh; syaqq dapat digunakan pada tanah yang gembur atau labil.',
    source: 'Teknis Pembuatan Liang Kubur',
    path: '/materi/persiapan-liang-kubur',
  },
  {
    id: 'posisi-jenazah',
    question: 'Bagaimana posisi jenazah di dalam liang?',
    answer:
      'Menurut materi, jenazah dibaringkan miring ke sisi kanan dengan wajah menghadap kiblat. Tali kafan dilepas dan posisi tubuh disangga agar tetap miring.',
    source: 'Menata Posisi Jenazah di Dalam Liang Lahad',
    path: '/materi/meletakkan-jenazah',
  },
  {
    id: 'doa-menurunkan',
    question: 'Apa bacaan saat meletakkan jenazah?',
    answer:
      'Bacaan yang dicantumkan dalam materi: “Bismillāhi wa ‘alā millati Rasūlillāh” — Dengan nama Allah dan di atas agama Rasulullah.',
    source: 'Prosedur Penurunan Jenazah ke Liang Lahad',
    path: '/materi/menurunkan-jenazah',
  },
  {
    id: 'setelah-pemakaman',
    question: 'Apa yang dianjurkan setelah pemakaman?',
    answer:
      'Materi menganjurkan untuk sejenak mendoakan ampunan dan keteguhan bagi jenazah setelah pemakaman. Jaga ketenangan dan hindari meratap.',
    source: 'Adab, Doa, dan Amalan Pasca Pemakaman',
    path: '/materi/adab-setelah-penguburan',
  },
  {
    id: 'mulai-ar',
    question: 'Bagaimana cara memulai pengalaman AR?',
    answer:
      'Buka Panduan AR, izinkan akses kamera saat diminta, pastikan pencahayaan cukup, lalu arahkan kamera ke marker sampai model 3D terdeteksi.',
    source: 'Panduan Sebelum Memulai AR',
    path: '/petunjuk',
  },
]

export default function Asisten() {
  const [messages, setMessages] = useState([initialMessage])

  const handleSelectQuestion = (option) => {
    setMessages((currentMessages) => [
      ...currentMessages,
      { role: 'user', text: option.question },
      {
        role: 'assistant',
        text: option.answer,
        source: option.source,
        path: option.path,
      },
    ])
  }

  const handleReset = () => setMessages([initialMessage])

  return (
    <Layout maxWidth="max-w-3xl">
      <div className="space-y-6">
        <header className="space-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1CB0F6]/15 px-3 py-1 text-xs font-extrabold uppercase text-[#1CB0F6]">
            <Bot className="h-4 w-4" aria-hidden="true" />
            AI AI AI
          </span>
          <h1 className="text-2xl font-black md:text-3xl">Asisten Belajar</h1>
          <p className="text-sm text-[#595959] md:text-base">
            Pilih pertanyaan untuk mencoba demo tanya jawab seputar materi penguburan dan panduan AR.
          </p>
        </header>

        <aside
          className="flex items-start gap-3 rounded-2xl border-2 border-[#FFB020]/40 bg-[#FFB020]/10 p-4"
          aria-label="Batasan prototipe"
        >
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#D98200]" aria-hidden="true" />
          <div className="space-y-1">
            <h2 className="text-sm font-extrabold text-[#3C3C3C]">
              Fitur masih dalam tahap pengembangan
            </h2>
            <p className="text-sm leading-relaxed text-[#3C3C3C]">
              Tampilan di bawah adalah prototipe dengan jawaban tetap berdasarkan materi
              aplikasi, bukan AI. Sambil menunggu fitur dikembangkan, pelajari materi di{' '}
              <Link
                to="/materi"
                className="font-extrabold text-[#347A00] underline decoration-2 underline-offset-2"
              >
                halaman Materi
              </Link>
              .
            </p>
          </div>
        </aside>

        <section
          className="overflow-hidden rounded-3xl border-2 border-[#E5E5E5] bg-white shadow-sm"
          aria-label="Demo percakapan asisten"
        >
          <div className="flex items-center justify-between gap-3 border-b-2 border-[#E5E5E5] px-4 py-3 md:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1CB0F6]/15 text-[#1CB0F6]">
                <Bot className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 className="truncate font-extrabold">Asisten Belajar</h2>
                <p className="text-xs text-[#595959]">Demo</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleReset}
              disabled={messages.length === 1}
              className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-xl border-2 border-[#E5E5E5] px-3 text-sm font-bold text-[#595959] transition-colors hover:bg-[#F7F7F7] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Ulangi</span>
              <span className="sr-only sm:hidden">Ulangi percakapan</span>
            </button>
          </div>

          <div
            className="max-h-[min(50vh,28rem)] min-h-64 space-y-4 overflow-y-auto bg-[#FAFAFA] p-4 md:p-5"
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            aria-label="Percakapan"
          >
            {messages.map((message, index) => {
              const isAssistant = message.role === 'assistant'

              return (
                <div
                  key={`${message.role}-${index}`}
                  className={`flex items-start gap-2.5 ${isAssistant ? '' : 'flex-row-reverse'}`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                      isAssistant
                        ? 'bg-[#1CB0F6]/15 text-[#1CB0F6]'
                        : 'bg-[#58CC02]/15 text-[#46A302]'
                    }`}
                    aria-hidden="true"
                  >
                    {isAssistant
                      ? <Bot className="h-4 w-4" />
                      : <UserRound className="h-4 w-4" />}
                  </span>
                  <div
                    className={`max-w-[85%] space-y-2 rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      isAssistant
                        ? 'rounded-tl-sm border-2 border-[#E5E5E5] bg-white text-[#3C3C3C]'
                        : 'rounded-tr-sm bg-[#58CC02]/15 text-[#3C3C3C]'
                    }`}
                  >
                    <p>{message.text}</p>
                    {message.source && (
                      <Link
                        to={message.path}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#347A00] underline decoration-2 underline-offset-2"
                      >
                        <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        Sumber: {message.source}
                      </Link>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          <div className="space-y-3 border-t-2 border-[#E5E5E5] p-4 md:p-5">
            <h3 className="text-sm font-extrabold">Pilih pertanyaan</h3>
            <div className="flex flex-wrap gap-2">
              {questionOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleSelectQuestion(option)}
                  className="rounded-xl border-2 border-[#E5E5E5] bg-white px-3 py-2 text-left text-sm font-bold text-[#3C3C3C] transition-colors hover:border-[#1CB0F6] hover:bg-[#1CB0F6]/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006DA8]"
                >
                  {option.question}
                </button>
              ))}
            </div>
            <p className="text-xs text-[#595959]">
              Demo ini hanya merespons pilihan pertanyaan yang tersedia.
            </p>
          </div>
        </section>
      </div>
    </Layout>
  )
}
