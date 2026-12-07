import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  BookOpen,
  CheckCircle2,
  Circle,
  ChevronLeft,
  ChevronRight,
  Scan,
  HeartHandshake,
  Trophy,
  AlertCircle,
  Clock,
} from 'lucide-react'
import Layout from '../components/Layout'
import LessonIllustration from '../components/LessonIllustration'
import { lessonsData } from '../data/lessonsData'
import { getProgress, markLessonVisited, toggleLessonCompleted } from '../lib/progress'

export default function Materi() {
  const { lessonId } = useParams()
  const navigate = useNavigate()
  const [progress, setProgress] = useState(() => getProgress())

  const activeLesson = lessonId
    ? lessonsData.find((l) => l.id === lessonId)
    : null

  useEffect(() => {
    if (activeLesson) {
      markLessonVisited(activeLesson.id)
    }
  }, [activeLesson])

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
              <p className="text-sm text-[#777777]">
                Ikuti 7 bab pembelajaran secara berurutan sebelum mencoba simulasi AR dan kuis.
              </p>
            </div>
            <Link
              to="/kuis"
              className="btn-duo-secondary px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 self-start"
            >
              <Trophy className="w-4 h-4 text-[#FFB020]" />
              <span>Uji Pemahaman</span>
            </Link>
          </div>

          {/* Progress Bar */}
          <div className="bg-[#F7F7F7] border-2 border-[#E5E5E5] rounded-2xl p-4 space-y-2">
            <div className="flex items-center justify-between text-xs font-extrabold">
              <span className="text-[#777777]">PROGRES MATERI</span>
              <span className="text-[#46A302]">
                {completedCount}/{lessonsData.length} Bab ({percent}%)
              </span>
            </div>
            <div className="w-full h-3 bg-white border border-[#E5E5E5] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#58CC02] rounded-full transition-all duration-300"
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
                      <span className="text-xs font-extrabold text-[#777777] uppercase">
                        Bab {lesson.number}
                      </span>
                      <span className="text-xs text-[#777777] flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {lesson.duration}
                      </span>
                    </div>
                    <h2 className="font-extrabold text-base md:text-lg text-[#3C3C3C] truncate">
                      {lesson.title}
                    </h2>
                    <p className="text-xs text-[#777777] line-clamp-1">{lesson.summary}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#777777] shrink-0" />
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
          <BookOpen className="w-12 h-12 text-[#777777] mx-auto" />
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
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#777777] hover:text-[#3C3C3C]"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Semua Materi</span>
          </Link>
          <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#F7F7F7] border border-[#E5E5E5] text-[#777777]">
            Bab {activeLesson.number} dari {lessonsData.length}
          </span>
        </div>

        {/* Lesson Header */}
        <div className="space-y-2">
          <h1 className="text-2xl md:text-3xl font-black text-[#3C3C3C]">{activeLesson.title}</h1>
          <p className="text-xs font-bold text-[#777777] flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            Estimasi baca: {activeLesson.duration}
          </p>
        </div>

        {/* Learning Objectives */}
        <div className="bg-[#58CC02]/10 border-2 border-[#58CC02]/30 rounded-2xl p-5 space-y-2">
          <h2 className="font-extrabold text-sm text-[#46A302] uppercase tracking-wide">
            Tujuan Pembelajaran
          </h2>
          <ul className="space-y-1.5 text-sm text-[#3C3C3C] list-disc pl-5">
            {activeLesson.objectives.map((obj, idx) => (
              <li key={idx}>{obj}</li>
            ))}
          </ul>
        </div>

        {/* Visual Illustration (Non-AR Fallback) */}
        <LessonIllustration lessonId={activeLesson.id} />

        {/* Lesson Sections */}
        <div className="space-y-4">
          {activeLesson.sections.map((sec, idx) => (
            <section
              key={idx}
              className="bg-white border-2 border-[#E5E5E5] rounded-2xl p-5 space-y-2"
            >
              <h3 className="font-extrabold text-base md:text-lg text-[#3C3C3C]">{sec.heading}</h3>
              <p className="text-sm md:text-base text-[#3C3C3C]/90 leading-relaxed">{sec.body}</p>
            </section>
          ))}
        </div>

        {/* Important Notes */}
        {activeLesson.importantNotes?.length > 0 && (
          <div className="bg-[#FFB020]/10 border-2 border-[#FFB020]/40 rounded-2xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-[#B86E00] font-extrabold text-sm">
              <AlertCircle className="w-4 h-4" />
              <span>Catatan Penting</span>
            </div>
            <ul className="space-y-1.5 text-sm text-[#3C3C3C] list-disc pl-5">
              {activeLesson.importantNotes.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Summary */}
        <div className="bg-[#F7F7F7] border-2 border-[#E5E5E5] rounded-2xl p-5 space-y-1.5">
          <h3 className="font-extrabold text-sm uppercase tracking-wide text-[#777777]">
            Ringkasan Bab
          </h3>
          <p className="text-sm md:text-base font-semibold text-[#3C3C3C]">{activeLesson.summary}</p>
        </div>

        {/* Related Actions (AR, Doa, Quiz, Mark Complete) */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => handleToggleComplete(activeLesson.id)}
            className={`px-5 py-3 rounded-2xl text-sm font-extrabold flex items-center gap-2 cursor-pointer ${
              isCompleted ? 'btn-duo-secondary text-[#46A302]' : 'btn-duo-primary'
            }`}
          >
            {isCompleted ? (
              <>
                <CheckCircle2 className="w-5 h-5 text-[#58CC02]" />
                <span>Sudah Selesai</span>
              </>
            ) : (
              <>
                <Circle className="w-5 h-5" />
                <span>Tandai Selesai</span>
              </>
            )}
          </button>

          {activeLesson.relatedArStep !== null && (
            <button
              onClick={() => navigate('/guide')}
              className="btn-duo-secondary px-4 py-3 rounded-2xl text-sm font-bold flex items-center gap-2 cursor-pointer"
            >
              <Scan className="w-4 h-4 text-[#1CB0F6]" />
              <span>Lihat di AR</span>
            </button>
          )}

          {activeLesson.relatedDoaId && (
            <button
              onClick={() => navigate('/doa')}
              className="btn-duo-secondary px-4 py-3 rounded-2xl text-sm font-bold flex items-center gap-2 cursor-pointer"
            >
              <HeartHandshake className="w-4 h-4 text-[#CE82FF]" />
              <span>Lihat Doa Terkait</span>
            </button>
          )}

          <button
            onClick={() => navigate('/kuis')}
            className="btn-duo-secondary px-4 py-3 rounded-2xl text-sm font-bold flex items-center gap-2 cursor-pointer"
          >
            <Trophy className="w-4 h-4 text-[#FFB020]" />
            <span>Uji Pemahaman</span>
          </button>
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

          {nextLesson && (
            <Link
              to={`/materi/${nextLesson.id}`}
              className="btn-duo-primary px-5 py-2.5 rounded-xl text-sm font-extrabold flex items-center gap-1.5"
            >
              <span>Bab Selanjutnya</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>
    </Layout>
  )
}
