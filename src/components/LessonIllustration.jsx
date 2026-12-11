import illustration1 from '../assets/illustrations/1.svg'
import illustration2 from '../assets/illustrations/2.svg'
import illustration3 from '../assets/illustrations/3.svg'
import illustration4 from '../assets/illustrations/4.svg'

const illustrationsByLesson = {
  'persiapan-liang-kubur': {
    src: illustration1,
    title: 'Ilustrasi Visual: Model Galian Kubur',
    alt: 'Ilustrasi model galian kubur',
  },
  'menurunkan-jenazah': {
    src: illustration2,
    title: 'Ilustrasi Visual: Arah Menurunkan Jenazah',
    alt: 'Ilustrasi arah menurunkan jenazah ke liang kubur',
  },
  'meletakkan-jenazah': {
    src: illustration3,
    title: 'Ilustrasi Visual: Posisi di Dalam Liang Lahat',
    alt: 'Ilustrasi posisi jenazah di dalam liang lahat',
  },
  'menutup-liang-lahat': {
    src: illustration4,
    title: 'Ilustrasi Visual: Penutupan & Gundukan Makam',
    alt: 'Ilustrasi penutupan liang lahat dan gundukan makam',
  },
}

export default function LessonIllustration({ lessonId }) {
  const illustration = illustrationsByLesson[lessonId]

  if (!illustration) return null

  return (
    <figure className="space-y-3 rounded-2xl p-4 md:p-5">
      <figcaption className="text-xs font-extrabold uppercase tracking-wide text-[#58CC02]">
        {illustration.title}
      </figcaption>
      <img
        src={illustration.src}
        alt={illustration.alt}
        className="h-auto w-full rounded-none bg-white"
      />
    </figure>
  )
}
