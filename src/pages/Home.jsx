import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BookOpen,
  Scan,
  HeartHandshake,
  Trophy,
  Bot,
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  Sparkles,
} from 'lucide-react'
import Layout from '../components/Layout'
import { getProgress, PROGRESS_RESET_EVENT } from '../lib/progress'
import { lessonsData } from '../data/lessonsData'
import { quizTopics } from '../data/quizData'

export default function Home() {
  const [progress, setProgress] = useState(() => getProgress())

  useEffect(() => {
    const handleProgressReset = () => setProgress(getProgress())
    window.addEventListener(PROGRESS_RESET_EVENT, handleProgressReset)
    return () => window.removeEventListener(PROGRESS_RESET_EVENT, handleProgressReset)
  }, [])

  const totalLessons = lessonsData.length
  const completedCount = progress.completedLessons.length
  const progressPercent = Math.round((completedCount / totalLessons) * 100)
  const topicScoresSum = quizTopics.reduce(
    (sum, t) => sum + (progress.bestQuizScoresByTopic?.[t.id] ?? 0),
    0
  )
  const avgTopicBestScore = quizTopics.length > 0 ? topicScoresSum / quizTopics.length : 0
  const masteryPercent = Math.round(
    (completedCount / totalLessons) * 30 + (avgTopicBestScore / 100) * 70
  )

  const lastLesson = progress.lastVisitedLesson
    ? lessonsData.find((l) => l.id === progress.lastVisitedLesson)
    : null

  const nextRecommendedLesson =
    lessonsData.find((l) => !progress.completedLessons.includes(l.id)) || lessonsData[0]

  const featureCards = [
    {
      to: '/materi',
      title: 'Materi Pembelajaran',
      desc: `${completedCount}/${totalLessons} bab selesai dipelajari`,
      icon: BookOpen,
      // badge: 'Rekomendasi',
      color: 'bg-[#58CC02]/15 text-[#46A302]',
    },
    {
      to: '/guide',
      title: 'Panduan & WebAR',
      desc: 'Simulasi 3D tata cara penguburan jenazah',
      icon: Scan,
      color: 'bg-[#1CB0F6]/15 text-[#1CB0F6]',
    },
    {
      to: '/doa',
      title: 'Doa & Niat',
      desc: 'Bacaan Arab, latin, dan terjemahan',
      icon: HeartHandshake,
      color: 'bg-[#CE82FF]/15 text-[#9B51E0]',
    },
    {
      to: '/kuis',
      title: 'Kuis Interaktif',
      desc:
        progress.latestQuizScore !== null
          ? `Skor terakhir: ${progress.latestQuizScore}%`
          : 'Uji pemahaman Anda',
      icon: Trophy,
      color: 'bg-[#FFB020]/15 text-[#D98200]',
    },
    {
      to: '/asisten',
      title: 'Asisten AI (Beta)',
      desc: 'Arsitektur asisten tanya jawab materi',
      icon: Bot,
      color: 'bg-[#F7F7F7] text-[#595959]',
    },
  ]

  return (
    <Layout>
      <div className="space-y-6">
        {/* Welcome Banner */}
        <section className="bg-[#F7F7F7] border-2 border-[#E5E5E5] rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <h1 className="text-2xl md:text-3xl font-black text-[#3C3C3C]">
              Selamat Datang di Islamic Burial AR
            </h1>
            <p className="text-sm md:text-base text-[#595959]">
              Pelajari tata cara penguburan jenazah secara bertahap melalui materi, AR 3D, doa, dan kuis.
            </p>
          </div>
          <div className="shrink-0 bg-white border-2 border-[#E5E5E5] rounded-2xl px-4 py-2.5 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#FFB020]" />
            <div>
              <p className="text-xs text-[#595959] font-bold">Total Pemahaman</p>
              <p className="text-base font-black text-[#3C3C3C]">{masteryPercent}%</p>
            </div>
          </div>
        </section>

        {/* Progress & Continue Learning */}
        <section className="grid md:grid-cols-2 gap-4">
          {/* Progress Summary */}
          <div className="bg-white border-2 border-[#E5E5E5] rounded-3xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-extrabold text-base">Progres Belajar Anda</h2>
              <span className="text-sm font-black text-[#2E6B00]">{progressPercent}%</span>
            </div>
            <div
              className="w-full h-4 bg-[#F7F7F7] border border-[#E5E5E5] rounded-full overflow-hidden"
              role="progressbar"
              aria-label="Progres belajar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full bg-[#58CC02] rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="flex flex-wrap gap-4 text-xs font-bold text-[#595959]">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#58CC02]" />
                {completedCount} dari {totalLessons} Bab Selesai
              </span>

            </div>
          </div>

          {/* Continue Learning / Recommended */}
          <div className="bg-white border-2 border-[#E5E5E5] rounded-3xl p-5 flex flex-col justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-extrabold uppercase tracking-wide text-[#1CB0F6]">
                {lastLesson ? 'Lanjutkan Belajar' : 'Langkah Selanjutnya'}
              </span>
              <h2 className="font-extrabold text-lg text-[#3C3C3C]">
                {lastLesson
                  ? `Bab ${lastLesson.number}: ${lastLesson.title}`
                  : `Bab ${nextRecommendedLesson.number}: ${nextRecommendedLesson.title}`}
              </h2>
              <p className="text-xs text-[#595959]">
                {lastLesson
                  ? 'Lanjutkan dari materi yang terakhir Anda buka.'
                  : 'Mulai dari materi dasar sebelum mencoba simulasi AR.'}
              </p>
            </div>
            <Link
              to={`/materi/${(lastLesson || nextRecommendedLesson).id}`}
              className="btn-duo-primary px-5 py-3 rounded-2xl text-sm font-extrabold flex items-center justify-center gap-2"
            >
              <span>{lastLesson ? 'Lanjutkan Materi' : 'Mulai Bab Pertama'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* Feature Navigation Cards */}
        <section className="space-y-3">
          <h2 className="font-extrabold text-lg">Menu Pembelajaran</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featureCards.map((card) => {
              const Icon = card.icon
              return (
                <Link
                  key={card.to}
                  to={card.to}
                  className="group w-full min-w-0 h-full min-h-[104px] bg-white border-2 border-b-4 border-[#E5E5E5] hover:border-[#58CC02] hover:bg-[#F7F7F7]/60 active:translate-y-0.5 active:border-b-2 rounded-2xl p-4 sm:p-5 flex items-center gap-3.5 sm:gap-4 transition-all"
                >
                  <div className={`w-12 h-12 rounded-2xl shrink-0 flex items-center justify-center ${card.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-extrabold text-base text-[#3C3C3C] truncate">{card.title}</h3>
                      {card.badge && (
                        <span className="shrink-0 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-[#58CC02]/15 text-[#2E6B00]">
                          {card.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#595959] line-clamp-2">{card.desc}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#595959] group-hover:text-[#58CC02] group-hover:translate-x-0.5 shrink-0 transition-all" />
                </Link>
              )
            })}
          </div>
        </section>
      </div>
    </Layout>
  )
}
