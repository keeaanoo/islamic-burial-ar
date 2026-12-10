import { lessonsData } from '../data/lessonsData'

const STORAGE_KEY = 'islamic_burial_ar_progress_v1'
export const PROGRESS_RESET_EVENT = 'islamic-burial-ar:progress-reset'
const VALID_LESSON_IDS = new Set(lessonsData.map((l) => l.id))

const DEFAULT_PROGRESS = {
  completedLessons: [],
  lastVisitedLesson: null,
  quizAttempts: [],
  latestQuizScore: null,
  bestQuizScore: null,
  bestQuizScoresByTopic: {},
  xp: 0,
  badges: [],
}

export function getProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...DEFAULT_PROGRESS }
    const parsed = JSON.parse(raw)
    const completedLessons = Array.isArray(parsed.completedLessons)
      ? [...new Set(parsed.completedLessons.filter((id) => VALID_LESSON_IDS.has(id)))]
      : []
    const lastVisitedLesson = VALID_LESSON_IDS.has(parsed.lastVisitedLesson)
      ? parsed.lastVisitedLesson
      : null
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      completedLessons,
      lastVisitedLesson,
    }
  } catch {
    return { ...DEFAULT_PROGRESS }
  }
}

export function clearProgress() {
  localStorage.removeItem(STORAGE_KEY)
  window.dispatchEvent(new Event(PROGRESS_RESET_EVENT))
  return getProgress()
}

function saveProgress(next) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Ignore storage quota errors
  }
  return next
}

export function markLessonVisited(lessonId) {
  const current = getProgress()
  return saveProgress({
    ...current,
    lastVisitedLesson: lessonId,
  })
}

export function toggleLessonCompleted(lessonId) {
  const current = getProgress()
  const exists = current.completedLessons.includes(lessonId)
  const completedLessons = exists
    ? current.completedLessons.filter((id) => id !== lessonId)
    : [...current.completedLessons, lessonId]

  const xpDelta = exists ? -20 : 20
  const nextXp = Math.max(0, current.xp + xpDelta)
  const badges = [...current.badges]

  if (completedLessons.length >= 1 && !badges.includes('first-lesson')) {
    badges.push('first-lesson')
  }
  if (completedLessons.length >= 7 && !badges.includes('all-lessons')) {
    badges.push('all-lessons')
  }

  return saveProgress({
    ...current,
    completedLessons,
    xp: nextXp,
    badges,
  })
}

export function recordQuizResult({ topicId, score, total, correct }) {
  const current = getProgress()
  const attempt = {
    topicId,
    score,
    total,
    correct,
    date: new Date().toISOString(),
  }
  const quizAttempts = [attempt, ...current.quizAttempts].slice(0, 20)
  const bestQuizScore =
    current.bestQuizScore === null ? score : Math.max(current.bestQuizScore, score)
  const prevTopicBest = current.bestQuizScoresByTopic?.[topicId] ?? 0
  const bestQuizScoresByTopic = {
    ...(current.bestQuizScoresByTopic || {}),
    [topicId]: Math.max(prevTopicBest, score),
  }
  const earnedXp = correct * 10 + (score >= 80 ? 20 : 0)
  const badges = [...current.badges]

  if (!badges.includes('first-quiz')) {
    badges.push('first-quiz')
  }
  if (score === 100 && !badges.includes('perfect-quiz')) {
    badges.push('perfect-quiz')
  }

  return saveProgress({
    ...current,
    quizAttempts,
    latestQuizScore: score,
    bestQuizScore,
    bestQuizScoresByTopic,
    xp: current.xp + earnedXp,
    badges,
  })
}
