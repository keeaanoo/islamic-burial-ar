export default function LessonIllustration({ lessonId }) {
  if (lessonId === 'persiapan-liang-kubur') {
    return (
      <figure className="bg-[#F7F7F7] border-2 border-[#E5E5E5] rounded-2xl p-4 md:p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-wide text-[#46A302]">
            Ilustrasi Visual: Model Galian Kubur
          </span>
          <span className="text-[11px] font-bold text-[#777777]"></span>
        </div>
        <svg viewBox="0 0 600 220" className="w-full h-auto rounded-xl bg-white border border-[#E5E5E5]" role="img" aria-label="Perbandingan Liang Lahad dan Liang Shaqq">
          {/* Lahad */}
          <text x="145" y="24" textAnchor="middle" fill="#3C3C3C" fontSize="13" fontWeight="bold">Liang Lahad (Tanah Keras)</text>
          <rect x="40" y="40" width="210" height="140" rx="8" fill="#EFE6D8" stroke="#C8B69E" strokeWidth="2" />
          {/* Galian utama + ceruk kiblat */}
          <path d="M110 40 L190 40 L190 120 L225 120 L225 160 L110 160 Z" fill="#FFFFFF" stroke="#46A302" strokeWidth="2.5" />
          <text x="232" y="144" fill="#46A302" fontSize="11" fontWeight="bold">Kiblat</text>
          <text x="145" y="198" textAnchor="middle" fill="#777777" fontSize="11">Ceruk di dinding sisi kiblat</text>

          {/* Shaqq */}
          <text x="455" y="24" textAnchor="middle" fill="#3C3C3C" fontSize="13" fontWeight="bold">Liang Shaqq (Tanah Gembur)</text>
          <rect x="350" y="40" width="210" height="140" rx="8" fill="#EFE6D8" stroke="#C8B69E" strokeWidth="2" />
          {/* Parit tengah */}
          <path d="M405 40 L505 40 L505 125 L480 125 L480 165 L430 165 L430 125 L405 125 Z" fill="#FFFFFF" stroke="#1CB0F6" strokeWidth="2.5" />
          <text x="455" y="198" textAnchor="middle" fill="#777777" fontSize="11">Parit di tengah dasar kubur</text>
        </svg>
      </figure>
    )
  }

  if (lessonId === 'menurunkan-jenazah') {
    return (
      <figure className="bg-[#F7F7F7] border-2 border-[#E5E5E5] rounded-2xl p-4 md:p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-wide text-[#46A302]">
            Ilustrasi Visual: Arah Menurunkan Jenazah
          </span>
          <span className="text-[11px] font-bold text-[#777777]"></span>
        </div>
        <svg viewBox="0 0 600 190" className="w-full h-auto rounded-xl bg-white border border-[#E5E5E5]" role="img" aria-label="Arah menurunkan jenazah dari kaki kuburan">
          {/* Liang Kubur */}
          <rect x="160" y="45" width="280" height="90" rx="12" fill="#EFE6D8" stroke="#8C7355" strokeWidth="2.5" />
          <text x="175" y="34" fill="#3C3C3C" fontSize="12" fontWeight="bold">Arah Kepala (Utara)</text>
          <text x="425" y="34" textAnchor="end" fill="#3C3C3C" fontSize="12" fontWeight="bold">Arah Kaki (Selatan)</text>
          {/* Panah masuk */}
          <line x1="490" y1="90" x2="360" y2="90" stroke="#58CC02" strokeWidth="4" strokeLinecap="round" />
          <polygon points="360,82 344,90 360,98" fill="#58CC02" />
          {/* Simbol Jenazah */}
          <rect x="210" y="70" width="120" height="40" rx="20" fill="#FFFFFF" stroke="#46A302" strokeWidth="2.5" />
          <circle cx="232" cy="90" r="11" fill="#58CC02" opacity="0.25" />
          <text x="278" y="94" textAnchor="middle" fill="#3C3C3C" fontSize="11" fontWeight="bold">Kepala lebih dulu</text>
          <text x="300" y="165" textAnchor="middle" fill="#777777" fontSize="12">Dimasukkan perlahan dari arah kaki kuburan (selatan)</text>
        </svg>
      </figure>
    )
  }

  if (lessonId === 'meletakkan-jenazah') {
    return (
      <figure className="bg-[#F7F7F7] border-2 border-[#E5E5E5] rounded-2xl p-4 md:p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-wide text-[#46A302]">
            Ilustrasi Visual: Posisi di Dalam Liang Lahat
          </span>
          <span className="text-[11px] font-bold text-[#777777]"></span>
        </div>
        <svg viewBox="0 0 600 200" className="w-full h-auto rounded-xl bg-white border border-[#E5E5E5]" role="img" aria-label="Posisi jenazah miring ke kanan menghadap kiblat">
          <rect x="110" y="35" width="380" height="120" rx="12" fill="#EFE6D8" stroke="#8C7355" strokeWidth="2.5" />
          {/* Arah Kiblat */}
          <text x="60" y="98" textAnchor="middle" fill="#46A302" fontSize="13" fontWeight="bold">KIBLAT</text>
          <line x1="190" y1="95" x2="125" y2="95" stroke="#58CC02" strokeWidth="3.5" />
          <polygon points="125,88 112,95 125,102" fill="#58CC02" />
          {/* Penyangga (Labinah) */}
          <rect x="330" y="65" width="22" height="60" rx="4" fill="#C8B69E" stroke="#8C7355" strokeWidth="1.5" />
          <text x="395" y="99" fill="#3C3C3C" fontSize="11" fontWeight="bold">Penyangga punggung</text>
          {/* Jenazah miring ke kanan */}
          <ellipse cx="265" cy="95" rx="50" ry="26" fill="#FFFFFF" stroke="#46A302" strokeWidth="2.5" />
          <text x="265" y="99" textAnchor="middle" fill="#3C3C3C" fontSize="11" fontWeight="bold">Miring Kanan</text>
          <text x="300" y="180" textAnchor="middle" fill="#777777" fontSize="12">Tali kafan dilepas • Wajah menghadap kiblat</text>
        </svg>
      </figure>
    )
  }

  if (lessonId === 'menutup-liang-lahat') {
    return (
      <figure className="bg-[#F7F7F7] border-2 border-[#E5E5E5] rounded-2xl p-4 md:p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-wide text-[#46A302]">
            Ilustrasi Visual: Penutupan & Gundukan Makam
          </span>
          <span className="text-[11px] font-bold text-[#777777]">Alternatif Non-AR</span>
        </div>
        <svg viewBox="0 0 600 200" className="w-full h-auto rounded-xl bg-white border border-[#E5E5E5]" role="img" aria-label="Penutupan liang lahat dan gundukan makam setinggi satu jengkal">
          {/* Tanah dasar */}
          <rect x="80" y="95" width="440" height="80" rx="8" fill="#EFE6D8" />
          {/* Gundukan 1 jengkal */}
          <path d="M160 95 Q300 50 440 95 Z" fill="#D9C5A9" stroke="#8C7355" strokeWidth="2.5" />
          {/* Batu nisan di kepala */}
          <rect x="195" y="52" width="16" height="36" rx="4" fill="#777777" />
          <text x="203" y="42" textAnchor="middle" fill="#3C3C3C" fontSize="11" fontWeight="bold">Nisan</text>
          {/* Papan penutup di dalam */}
          <line x1="210" y1="125" x2="390" y2="125" stroke="#46A302" strokeWidth="5" strokeLinecap="round" />
          <text x="300" y="148" textAnchor="middle" fill="#46A302" fontSize="11" fontWeight="bold">Papan / Bambu Penutup Lahat</text>
          <text x="300" y="190" textAnchor="middle" fill="#777777" fontSize="11">Gundukan setinggi ±1 jengkal (seperti punuk unta)</text>
        </svg>
      </figure>
    )
  }

  return null
}
