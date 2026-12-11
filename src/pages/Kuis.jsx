import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Trophy,
  CheckCircle2,
  XCircle,
  ArrowUp,
  ArrowDown,
  RotateCcw,
  BookOpen,
  Home,
  ChevronRight,
  X,
} from 'lucide-react'
import Layout from '../components/Layout'
import { quizTopics, quizQuestions } from '../data/quizData'
import { recordQuizResult } from '../lib/progress'

function shuffleArray(arr) {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export default function Kuis() {
  const [selectedTopic, setSelectedTopic] = useState(null)
  const [questions, setQuestions] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [orderedSteps, setOrderedSteps] = useState([])
  const [isChecked, setIsChecked] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [answersLog, setAnswersLog] = useState([])
  const [isFinished, setIsFinished] = useState(false)
  const [showExitConfirm, setShowExitConfirm] = useState(false)
  const exitDialogRef = useRef(null)

  useEffect(() => {
    if (!showExitConfirm) return

    const dialog = exitDialogRef.current
    if (!dialog || dialog.open) return

    dialog.showModal()
    return () => {
      if (dialog.open) dialog.close()
    }
  }, [showExitConfirm])

  const startQuiz = (topicId) => {
    setShowExitConfirm(false)
    let filtered = []
    if (topicId === 'semua') {
      const otherTopics = quizTopics.filter((t) => t.id !== 'semua')
      const sampled = otherTopics.flatMap((t) =>
        shuffleArray(quizQuestions.filter((q) => q.topicId === t.id)).slice(0, 4)
      )
      filtered = shuffleArray(sampled)
    } else {
      const pool = quizQuestions.filter((q) => q.topicId === topicId)
      filtered = shuffleArray(pool).slice(0, 8)
    }

    const firstQ = filtered[0]
    setSelectedTopic(topicId)
    setQuestions(filtered)
    setCurrentIndex(0)
    setSelectedOption(null)
    setOrderedSteps(firstQ?.type === 'order-steps' ? shuffleArray(firstQ.steps) : [])
    setIsChecked(false)
    setIsCorrect(false)
    setAnswersLog([])
    setIsFinished(false)
  }

  const currentQuestion = questions[currentIndex]

  const moveStep = (index, direction) => {
    if (isChecked) return
    const target = index + direction
    if (target < 0 || target >= orderedSteps.length) return
    const next = [...orderedSteps]
    ;[next[index], next[target]] = [next[target], next[index]]
    setOrderedSteps(next)
  }

  const handleCheckAnswer = () => {
    if (!currentQuestion) return
    let correct = false
    if (currentQuestion.type === 'order-steps') {
      correct = currentQuestion.steps.every((step, idx) => orderedSteps[idx] === step)
    } else {
      correct = selectedOption === currentQuestion.correctAnswer
    }

    setIsCorrect(correct)
    setIsChecked(true)
    setAnswersLog((prev) => [
      ...prev,
      {
        question: currentQuestion,
        correct,
        userAnswer:
          currentQuestion.type === 'order-steps' ? orderedSteps.join(' → ') : selectedOption,
      },
    ])
  }

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      const nextIdx = currentIndex + 1
      const nextQ = questions[nextIdx]
      setCurrentIndex(nextIdx)
      setSelectedOption(null)
      setOrderedSteps(nextQ?.type === 'order-steps' ? shuffleArray(nextQ.steps) : [])
      setIsChecked(false)
      setIsCorrect(false)
    } else {
      const total = questions.length
      const correctCount = answersLog.filter((a) => a.correct).length
      const score = Math.round((correctCount / total) * 100)
      recordQuizResult({
        topicId: selectedTopic,
        score,
        total,
        correct: correctCount,
      })
      setIsFinished(true)
    }
  }

  // 1. Topic Selection Screen
  if (!selectedTopic) {
    return (
      <Layout maxWidth="max-w-3xl">
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="inline-block px-3 py-1 rounded-full bg-[#FFB020]/15 text-[#D98200] text-xs font-extrabold uppercase">
              Evaluasi Pemahaman
            </span>
            <h1 className="text-2xl md:text-3xl font-black">Kuis Interaktif</h1>
            <p className="text-sm md:text-base text-[#595959]">
              Siap menguji pemahamanmu? Pilih bab dan mulai kuisnya! Setiap skor dari bab akan menambah nilai pemahaman keseluruhanmu. Yuk, kumpulkan skor setinggi mungkin!
            </p>
          </div>

          <div className="space-y-3">
            {quizTopics.map((topic) => (
              <button
                key={topic.id}
                onClick={() => startQuiz(topic.id)}
                className="w-full text-left bg-white border-2 border-[#E5E5E5] hover:border-[#58CC02] rounded-2xl p-5 flex items-center justify-between gap-4 transition-colors cursor-pointer"
              >
                <div className="space-y-1">
                  <h2 className="font-extrabold text-base md:text-lg text-[#3C3C3C]">
                    {topic.title}
                  </h2>
                  <p className="text-xs md:text-sm text-[#595959]">{topic.description}</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-[#58CC02]/15 text-[#46A302] flex items-center justify-center shrink-0">
                  <ChevronRight className="w-5 h-5" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </Layout>
    )
  }

  // 2. Final Results Screen
  if (isFinished) {
    const total = questions.length
    const correctCount = answersLog.filter((a) => a.correct).length
    const incorrectCount = total - correctCount
    const score = Math.round((correctCount / total) * 100)
    const incorrectItems = answersLog.filter((a) => !a.correct)

    return (
      <Layout maxWidth="max-w-3xl">
        <div className="space-y-6">
          <div className="bg-white border-2 border-[#E5E5E5] rounded-3xl p-6 md:p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-[#FFB020]/15 text-[#D98200] flex items-center justify-center mx-auto">
              <Trophy className="w-9 h-9" />
            </div>
            <div className="space-y-1">
              <span className="text-xs font-extrabold uppercase text-[#2E6B00]">
                Kuis Selesai!
              </span>
              <h1 className="text-3xl font-black text-[#3C3C3C]">Skor Anda: {score}%</h1>
              <p className="text-sm text-[#595959]">
                {score >= 80
                  ? 'Luar biasa! Pemahaman Anda tentang tata cara penguburan jenazah sangat baik.'
                  : 'Bagus! Anda dapat mengulas materi kembali untuk memperdalam pemahaman.'}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2 max-w-md mx-auto">
              <div className="bg-[#F7F7F7] border border-[#E5E5E5] rounded-2xl p-3">
                <p className="text-xs text-[#595959] font-bold">Total Soal</p>
                <p className="text-xl font-black">{total}</p>
              </div>
              <div className="bg-[#58CC02]/10 border border-[#58CC02]/30 rounded-2xl p-3">
                <p className="text-xs text-[#46A302] font-bold">Benar</p>
                <p className="text-xl font-black text-[#2E6B00]">{correctCount}</p>
              </div>
              <div className="bg-[#EA2B2B]/10 border border-[#EA2B2B]/30 rounded-2xl p-3">
                <p className="text-xs text-[#EA2B2B] font-bold">Salah</p>
                <p className="text-xl font-black text-[#EA2B2B]">{incorrectCount}</p>
              </div>
            </div>
          </div>

          {incorrectItems.length > 0 && (
            <div className="space-y-3">
              <h2 className="font-extrabold text-lg">Ulasan Jawaban yang Perlu Diperbaiki</h2>
              {incorrectItems.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white border-2 border-[#E5E5E5] rounded-2xl p-5 space-y-2"
                >
                  <p className="font-extrabold text-sm text-[#3C3C3C]">{item.question.question}</p>
                  <p className="text-xs text-[#595959] leading-relaxed">
                    <span className="font-bold text-[#2E6B00]">Penjelasan: </span>
                    {item.question.explanation}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => startQuiz(selectedTopic)}
              className="btn-duo-primary px-6 py-3 rounded-2xl text-sm font-extrabold flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi Kuis</span>
            </button>
            <Link
              to="/materi"
              className="btn-duo-secondary px-5 py-3 rounded-2xl text-sm font-bold flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4 text-[#58CC02]" />
              <span>Pelajari Materi Lagi</span>
            </Link>
            <Link
              to="/home"
              className="btn-duo-secondary px-5 py-3 rounded-2xl text-sm font-bold flex items-center gap-2"
            >
              <Home className="w-4 h-4 text-[#1CB0F6]" />
              <span>Kembali ke Beranda</span>
            </Link>
          </div>
        </div>
      </Layout>
    )
  }

  // 3. Question Screen
  const progressPercent = Math.round(((currentIndex + 1) / questions.length) * 100)
  const canCheck =
    currentQuestion.type === 'order-steps' || selectedOption !== null

  return (
    <div className="min-h-screen bg-white text-[#3C3C3C] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] btn-duo-primary rounded-xl px-4 py-2 font-bold"
      >
        Lewati ke konten utama
      </a>
      <main id="main-content" tabIndex="-1" className="flex-1 w-full max-w-2xl mx-auto px-4 py-6 md:py-10 flex flex-col justify-between gap-6">
        <div className="space-y-6">
          {/* Progress Header */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowExitConfirm(true)}
              className="btn-duo-secondary px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 shrink-0 cursor-pointer"
              aria-label="Keluar Kuis"
            >
              <X className="w-4 h-4 text-[#777777]" />
              <span>Keluar Kuis</span>
            </button>
          <div
            className="flex-1 h-4 progress-glass border border-[#E5E5E5] rounded-full overflow-hidden"
            role="progressbar"
            aria-label="Progres kuis"
            aria-valuenow={currentIndex + 1}
            aria-valuemin={1}
            aria-valuemax={questions.length}
            aria-valuetext={`${currentIndex + 1} dari ${questions.length}`}
          >
            <div
              className="h-full progress-liquid progress-liquid-green rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="text-xs font-black text-[#595959]">
            {currentIndex + 1}/{questions.length}
          </span>
        </div>

        {/* Question Card */}
        <div className="space-y-4">
          <span className="inline-block text-xs font-extrabold uppercase tracking-wide text-[#1CB0F6]">
            {currentQuestion.type === 'order-steps'
              ? 'Urutkan Langkah'
              : currentQuestion.type === 'true-false'
              ? 'Benar / Salah'
              : 'Pilihan Ganda'}
          </span>
          <h1 id="quiz-question" className="text-xl md:text-2xl font-black text-[#3C3C3C] leading-snug">
            {currentQuestion.question}
          </h1>

          {/* Options */}
          {currentQuestion.type === 'order-steps' ? (
            <div className="space-y-2.5" role="group" aria-labelledby="quiz-question">
              {orderedSteps.map((step, idx) => (
                <div
                  key={step}
                  className="bg-white border-2 border-[#E5E5E5] rounded-2xl p-4 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-[#F7F7F7] border border-[#E5E5E5] text-xs font-black flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <span className="text-sm font-bold text-[#3C3C3C]">{step}</span>
                  </div>
                  <div className="flex gap-1">
                    <button
                      onClick={() => moveStep(idx, -1)}
                      disabled={isChecked || idx === 0}
                      className="p-1.5 rounded-lg border border-[#E5E5E5] hover:bg-[#F7F7F7] disabled:opacity-30 cursor-pointer"
                      aria-label="Naikkan urutan"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => moveStep(idx, 1)}
                      disabled={isChecked || idx === orderedSteps.length - 1}
                      className="p-1.5 rounded-lg border border-[#E5E5E5] hover:bg-[#F7F7F7] disabled:opacity-30 cursor-pointer"
                      aria-label="Turunkan urutan"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3" role="group" aria-labelledby="quiz-question">
              {currentQuestion.options.map((option) => {
                const isSelected = selectedOption === option
                return (
                  <button
                    key={option}
                    disabled={isChecked}
                    onClick={() => setSelectedOption(option)}
                    aria-pressed={isSelected}
                    className={`w-full flex items-center justify-between gap-3 text-left p-4 rounded-2xl border-2 border-b-4 font-bold text-sm md:text-base transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#1CB0F6]/10 border-[#1CB0F6] text-[#3C3C3C]'
                        : 'bg-white border-[#E5E5E5] hover:bg-[#F7F7F7] text-[#3C3C3C]'
                    } disabled:cursor-default`}
                  >
                    <span>{option}</span>
                    {isSelected && (
                      <span className="inline-flex items-center gap-1.5 shrink-0 text-[#1CB0F6]" aria-hidden="true">
                        <CheckCircle2 className="w-5 h-5" />
                        <span className="text-xs font-extrabold">Dipilih</span>
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Feedback Banner */}
        {isChecked && (
          <div
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className={`rounded-2xl p-4 border-2 space-y-1.5 ${
              isCorrect
                ? 'bg-[#58CC02]/10 border-[#58CC02] text-[#3C3C3C]'
                : 'bg-[#EA2B2B]/10 border-[#EA2B2B] text-[#3C3C3C]'
            }`}
          >
            <div className="flex items-center gap-2 font-black text-base">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-[#58A700]" />
                  <span className="text-[#46A302]">Jawaban Benar!</span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-[#EA2B2B]" />
                  <span className="text-[#EA2B2B]">Kurang Tepat</span>
                </>
              )}
            </div>
            <p className="text-xs md:text-sm text-[#3C3C3C] leading-relaxed">
              {currentQuestion.explanation}
            </p>
          </div>
        )}

        {/* Action Button */}
        <div className="pt-2">
          {!isChecked ? (
            <button
              onClick={handleCheckAnswer}
              disabled={!canCheck}
              className="btn-duo-primary w-full py-3.5 rounded-2xl text-base font-extrabold disabled:opacity-40 cursor-pointer"
            >
              Periksa Jawaban
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="btn-duo-primary w-full py-3.5 rounded-2xl text-base font-extrabold cursor-pointer"
            >
              {currentIndex < questions.length - 1 ? 'Lanjutkan' : 'Lihat Hasil'}
            </button>
          )}
        </div>
        </div>
      </main>

      {showExitConfirm && (
        <dialog
          ref={exitDialogRef}
          onClose={() => setShowExitConfirm(false)}
          onCancel={(event) => {
            event.preventDefault()
            exitDialogRef.current?.close()
          }}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              event.preventDefault()
              exitDialogRef.current?.close()
            }
          }}
          className="fixed inset-0 z-50 m-0 flex h-dvh w-screen max-w-none items-center justify-center border-0 bg-transparent p-4 text-inherit backdrop:bg-black/50 backdrop:backdrop-blur-xs"
          aria-labelledby="exit-quiz-title"
        >
          <div className="w-full max-w-sm bg-white border-2 border-[#E5E5E5] rounded-3xl p-6 space-y-4 shadow-xl">
            <div className="space-y-1.5">
              <h2 id="exit-quiz-title" className="text-lg font-black text-[#3C3C3C]">
                Keluar dari Kuis?
              </h2>
              <p className="text-sm text-[#595959] leading-relaxed">
                Progres kuis pada sesi ini akan hilang jika Anda keluar sekarang.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <button
                onClick={() => exitDialogRef.current?.close()}
                className="btn-duo-primary flex-1 py-2.5 rounded-2xl text-sm font-extrabold cursor-pointer"
              >
                Lanjutkan Kuis
              </button>
              <button
                onClick={() => {
                  if (exitDialogRef.current?.open) {
                    exitDialogRef.current.close()
                  }
                  setShowExitConfirm(false)
                  setSelectedTopic(null)
                }}
                className="btn-duo-secondary flex-1 py-2.5 rounded-2xl text-sm font-extrabold text-[#EA2B2B] cursor-pointer"
              >
                Ya, Keluar
              </button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  )
}
