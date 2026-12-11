import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  BookOpen,
  CheckCircle2,
  Circle,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Scan,
  HeartHandshake,
  Trophy,
  AlertCircle,
  Clock,
  Info,
} from 'lucide-react'
import Layout from '../components/Layout'
import LessonIllustration from '../components/LessonIllustration'

function renderInline(text) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-extrabold text-[#3C3C3C]">{part.slice(2, -2)}</strong>
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={i} className="italic">{part.slice(1, -1)}</em>
    }
    return part
  })
}

function FormattedContent({ content }) {
  const blocks = content.split(/\n\n+/)

  return (
    <div className="space-y-3 text-sm md:text-base text-[#3C3C3C]/90 leading-relaxed">
      {blocks.map((block, idx) => {
        const trimmed = block.trim()
        if (!trimmed) return null

        // Blockquote
        if (trimmed.startsWith('>')) {
          const lines = trimmed
            .split('\n')
            .map((l) => l.replace(/^>\s?/, ''))
            .join('\n')
          return (
            <blockquote
              key={idx}
              className="border-l-4 border-[#58CC02] bg-[#58CC02]/5 rounded-r-xl px-4 py-3 text-sm text-[#3C3C3C] whitespace-pre-line"
            >
              {renderInline(lines)}
            </blockquote>
          )
        }

        // Table
        if (trimmed.startsWith('|') && trimmed.includes('\n|')) {
          const rows = trimmed.split('\n').filter((r) => r.trim().startsWith('|'))
          const dataRows = rows.filter((r) => !/^\|[\s:-]+\|/.test(r.trim()))
          const [header, ...body] = dataRows
          const parseCells = (row) =>
            row
              .split('|')
              .slice(1, -1)
              .map((c) => c.trim())

          return (
            <div key={idx} className="overflow-x-auto rounded-xl border border-[#E5E5E5]">
              <table className="w-full text-left text-xs md:text-sm border-collapse">
                <thead className="bg-[#F7F7F7] border-b border-[#E5E5E5]">
                  <tr>
                    {parseCells(header).map((cell, ci) => (
                      <th key={ci} className="p-3 font-extrabold text-[#3C3C3C]">
                        {renderInline(cell)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E5E5]">
                  {body.map((row, ri) => (
                    <tr key={ri} className="bg-white">
                      {parseCells(row).map((cell, ci) => (
                        <td key={ci} className="p-3 align-top">
                          {renderInline(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        }

        // Unordered or Ordered List
        const lines = trimmed.split('\n')
        if (lines.every((l) => /^(\*|-)\s+/.test(l.trim()))) {
          return (
            <ul key={idx} className="list-disc pl-5 space-y-1.5">
              {lines.map((l, li) => (
                <li key={li}>{renderInline(l.trim().replace(/^(\*|-)\s+/, ''))}</li>
              ))}
            </ul>
          )
        }
        if (lines.every((l) => /^\d+\.\s+/.test(l.trim()))) {
          return (
            <ol key={idx} className="list-decimal pl-5 space-y-1.5">
              {lines.map((l, li) => (
                <li key={li}>{renderInline(l.trim().replace(/^\d+\.\s+/, ''))}</li>
              ))}
            </ol>
          )
        }

        // Regular paragraph
        return (
          <p key={idx} className="whitespace-pre-line">
            {renderInline(trimmed)}
          </p>
        )
      })}
    </div>
  )
}
import { lessonsData } from '../data/lessonsData'
import {
  getProgress,
  markLessonVisited,
  PROGRESS_RESET_EVENT,
  toggleLessonCompleted,
} from '../lib/progress'

export default function Materi() {
  const { lessonId } = useParams()
  const navigate = useNavigate()
  const [progress, setProgress] = useState(() => getProgress())

  useEffect(() => {
    const handleProgressReset = () => setProgress(getProgress())
    window.addEventListener(PROGRESS_RESET_EVENT, handleProgressReset)
    return () => window.removeEventListener(PROGRESS_RESET_EVENT, handleProgressReset)
  }, [])

  const activeLesson = lessonId
    ? lessonsData.find((l) => l.id === lessonId)
    : null

  useEffect(() => {
    if (activeLesson) {
      markLessonVisited(activeLesson.id)
    }
  }, [activeLesson])

  useEffect(() => {
    if (lessonId) {
      window.scrollTo(0, 0)
    }
  }, [lessonId])

  const handleToggleComplete = (id) => {
    const updated = toggleLessonCompleted(id)
    setProgress(updated)
  }

  // Curriculum List View (/materi)
  if (!lessonId) {
    const completedCount = progress.completedLessons.length
    const percent = Math.round((completedCount / lessonsData.length) * 100)

    return (
      <Layout>
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-black">Materi Pembelajaran</h1>
              <p className="text-sm text-[#595959]">
                Ikuti 7 bab pembelajaran secara berurutan sebelum mencoba simulasi AR dan kuis.
              </p>
            </div>
            <div className="flex items-center gap-2 self-start">
              <Link
                to="/referensi"
                className="btn-duo-secondary w-10 h-10 rounded-xl flex items-center justify-center"
                title="Lihat Referensi Materi"
                aria-label="Lihat Referensi Materi"
              >
                <Info className="w-5 h-5 text-[#1CB0F6]" />
              </Link>
              <Link
                to="/kuis"
                className="btn-duo-secondary px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2"
              >
                <Trophy className="w-4 h-4 text-[#FFB020]" />
                <span>Uji Pemahaman</span>
              </Link>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="bg-[#F7F7F7] border-2 border-[#E5E5E5] rounded-2xl p-4 space-y-2">
            <div className="flex items-center justify-between text-xs font-extrabold">
              <span className="text-[#595959]">PROGRES MATERI</span>
              <span className="text-[#46A302]">
                {completedCount}/{lessonsData.length} Bab ({percent}%)
              </span>
            </div>
            <div
              className="w-full h-3.5 progress-glass border border-[#E5E5E5] rounded-full overflow-hidden"
              role="progressbar"
              aria-label="Progres materi"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full progress-liquid rounded-full transition-all duration-300"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>

          {/* Lesson Cards */}
          <div className="space-y-3">
            {lessonsData.map((lesson) => {
              const isDone = progress.completedLessons.includes(lesson.id)
              return (
                <Link
                  key={lesson.id}
                  to={`/materi/${lesson.id}`}
                  className="bg-white border-2 border-[#E5E5E5] hover:border-[#58CC02] rounded-2xl p-4 md:p-5 flex items-center gap-4 transition-colors"
                >
                  <div
                    className={`w-11 h-11 rounded-2xl shrink-0 flex items-center justify-center font-black text-base ${
                      isDone
                        ? 'bg-[#58CC02] text-white'
                        : 'bg-[#F7F7F7] text-[#3C3C3C] border-2 border-[#E5E5E5]'
                    }`}
                  >
                    {isDone ? <CheckCircle2 className="w-6 h-6" /> : lesson.number}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-extrabold text-[#595959] uppercase">
                        Bab {lesson.number}
                      </span>
                      <span className="text-xs text-[#595959] flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {lesson.duration}
                      </span>
                    </div>
                    <h2 className="font-extrabold text-base md:text-lg text-[#3C3C3C] truncate">
                      {lesson.title}
                    </h2>
                    {/* <p className="text-xs text-[#595959] line-clamp-1">{lesson.summary}</p> */}
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#595959] shrink-0" />
                </Link>
              )
            })}
          </div>
        </div>
      </Layout>
    )
  }

  // Not found fallback
  if (!activeLesson) {
    return (
      <Layout>
        <div className="text-center py-12 space-y-4">
          <BookOpen className="w-12 h-12 text-[#595959] mx-auto" />
          <h1 className="text-xl font-black">Materi tidak ditemukan</h1>
          <Link to="/materi" className="btn-duo-primary inline-block px-5 py-2.5 rounded-xl font-bold text-sm">
            Kembali ke Daftar Materi
          </Link>
        </div>
      </Layout>
    )
  }

  const currentIndex = lessonsData.findIndex((l) => l.id === activeLesson.id)
  const prevLesson = currentIndex > 0 ? lessonsData[currentIndex - 1] : null
  const nextLesson = currentIndex < lessonsData.length - 1 ? lessonsData[currentIndex + 1] : null
  const isCompleted = progress.completedLessons.includes(activeLesson.id)

  return (
    <Layout maxWidth="max-w-3xl">
      <div className="space-y-6">
        {/* Top Breadcrumb */}
        <div className="flex items-center justify-between gap-2">
          <Link
            to="/materi"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#595959] hover:text-[#3C3C3C]"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Semua Materi</span>
          </Link>
          <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#F7F7F7] border border-[#E5E5E5] text-[#595959]">
            Bab {activeLesson.number} dari {lessonsData.length}
          </span>
        </div>

        {/* Lesson Header */}
        <div className="space-y-2">
          <h1 className="text-2xl md:text-3xl font-black text-[#3C3C3C]">{activeLesson.title}</h1>
          <p className="text-xs font-bold text-[#595959] flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            Estimasi baca: {activeLesson.duration}
          </p>
        </div>

        {/* Learning Objectives */}
        <details open className="group rounded-2xl transition-colors open:bg-[#58CC02]/15">
          <summary className="flex items-center justify-between gap-3 cursor-pointer list-none rounded-xl border-2 border-[#58CC02]/40 border-b-4 bg-[#58CC02]/15 px-4 py-3 text-left transition-colors hover:bg-[#58CC02]/20 active:translate-y-0.5 active:border-b-2">
            <h2 className="font-extrabold text-sm text-[#46A302] uppercase tracking-wide">
              Tujuan Pembelajaran
            </h2>
            <ChevronDown className="w-5 h-5 text-[#46A302] shrink-0 transition-transform duration-200 group-open:rotate-180" />
          </summary>
          <ul className="mt-3 rounded-xl border-2 border-[#46A302]/40 border-b-4 bg-white px-4 py-2 text-sm text-[#3C3C3C]">
            {activeLesson.objectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-2.5 py-2 font-semibold">
                <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[#46A302]" aria-hidden="true" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </details>

        {/* Visual Illustration (Non-AR Fallback) */}
        <LessonIllustration lessonId={activeLesson.id} />

        {/* Lesson Sections */}
        <div className="space-y-4">
          {activeLesson.sections.map((sec, idx) => (
            <section
              key={idx}
              className="bg-white border-[#E5E5E5] rounded-2xl p-5 space-y-2"
            >
              <h3 className="font-extrabold text-base md:text-lg text-[#46A302]">{sec.heading}</h3>
              <FormattedContent content={sec.body} />
            </section>
          ))}
        </div>

        <div className="space-y-2">
          {/* Important Notes */}
          {activeLesson.importantNotes?.length > 0 && (
            <details className="group rounded-2xl transition-colors open:bg-[#FFB020]/15">
              <summary className="flex items-center justify-between gap-3 cursor-pointer list-none rounded-xl border-2 border-[#FFB020]/40 border-b-4 bg-[#FFB020]/15 px-4 py-3 text-left transition-colors hover:bg-[#FFB020]/20 active:translate-y-0.5 active:border-b-2">
                <div className="flex items-center gap-2 text-[#B86E00] font-extrabold text-sm">
                  <AlertCircle className="w-4 h-4" />
                  <span>Catatan</span>
                </div>
                <ChevronDown className="w-5 h-5 text-[#B86E00] shrink-0 transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <ul className="mt-3 rounded-xl border-2 border-[#FFB020]/40 border-b-4 bg-white px-4 py-2 text-sm text-[#3C3C3C]">
                {activeLesson.importantNotes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 py-2 font-semibold">
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-[#B86E00]" aria-hidden="true" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </details>
          )}

          {/* Summary */}
          <details className="group rounded-2xl transition-colors open:bg-[#F7F7F7]">
            <summary className="flex items-center justify-between gap-3 cursor-pointer list-none rounded-xl border-2 border-[#E5E5E5] border-b-4 bg-white px-4 py-3 text-left transition-colors hover:bg-[#F7F7F7] active:translate-y-0.5 active:border-b-2">
              <h3 className="font-extrabold text-sm uppercase tracking-wide text-[#595959]">
                Ringkasan Bab
              </h3>
              <ChevronDown className="w-5 h-5 text-[#595959] shrink-0 transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <p className="mt-3 rounded-xl border-2 border-[#E5E5E5] border-b-4 bg-white px-4 py-3 text-sm md:text-base font-semibold text-[#3C3C3C]">
              {activeLesson.summary}
            </p>
          </details>
        </div>

        {/* Prev / Next Lesson */}
        <div className="pt-4 border-t-2 border-[#E5E5E5] flex items-center justify-between gap-3">
          {prevLesson ? (
            <Link
              to={`/materi/${prevLesson.id}`}
              className="btn-duo-secondary px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-1.5"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Bab {prevLesson.number}:</span>
              <span>Sebelumnya</span>
            </Link>
          ) : (
            <div />
          )}

          {nextLesson ? (
            <button
              onClick={() => {
                if (!isCompleted) {
                  handleToggleComplete(activeLesson.id)
                }
                navigate(`/materi/${nextLesson.id}`)
              }}
              className="btn-duo-primary px-5 py-2.5 rounded-xl text-sm font-extrabold flex items-center gap-1.5 cursor-pointer"
            >
              <span>Bab Selanjutnya</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => {
                if (!isCompleted) {
                  handleToggleComplete(activeLesson.id)
                }
                navigate('/kuis')
              }}
              className="btn-duo-primary px-5 py-2.5 rounded-xl text-sm font-extrabold flex items-center gap-2 cursor-pointer"
            >
              <Trophy className="w-4 h-4" />
              <span>Uji Pemahaman</span>
            </button>
          )}
        </div>
      </div>
    </Layout>
  )
}
