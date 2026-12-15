import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Settings, QrCode, Download, X } from 'lucide-react'
import { clearProgress } from '../lib/progress'
import qrMarker from '../assets/qr/qr.svg'

const STORAGE_KEY = 'islamic-burial-ar-contrast'
const TEXT_SIZE_STORAGE_KEY = 'islamic-burial-ar-text-size'
const TEXT_SIZE_LEVELS = ['small', 'normal', 'large']
const TEXT_SIZE_LABELS = {
  small: 'Kecil',
  normal: 'Sedang',
  large: 'Besar',
}
const ContrastContext = createContext(null)

export function ContrastProvider({ children }) {
  const [installPrompt, setInstallPrompt] = useState(null)
  const [isInstalled, setIsInstalled] = useState(
    () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true
  )
  const [highContrast, setHighContrast] = useState(
    () => window.localStorage.getItem(STORAGE_KEY) === 'high'
  )
  const [textSize, setTextSize] = useState(
    () => {
      const savedSize = window.localStorage.getItem(TEXT_SIZE_STORAGE_KEY)
      return TEXT_SIZE_LEVELS.includes(savedSize) ? savedSize : 'normal'
    }
  )

  useEffect(() => {
    const handleBeforeInstallPrompt = (event) => {
      event.preventDefault()
      setInstallPrompt(event)
    }
    const handleAppInstalled = () => {
      setInstallPrompt(null)
      setIsInstalled(true)
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    window.addEventListener('appinstalled', handleAppInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
      window.removeEventListener('appinstalled', handleAppInstalled)
    }
  }, [])

  useLayoutEffect(() => {
    if (highContrast) {
      document.documentElement.dataset.contrast = 'high'
    } else {
      delete document.documentElement.dataset.contrast
    }

    window.localStorage.setItem(STORAGE_KEY, highContrast ? 'high' : 'normal')
  }, [highContrast])

  useLayoutEffect(() => {
    if (textSize === 'normal') {
      delete document.documentElement.dataset.textSize
    } else {
      document.documentElement.dataset.textSize = textSize
    }

    window.localStorage.setItem(TEXT_SIZE_STORAGE_KEY, textSize)
  }, [textSize])

  return (
    <ContrastContext.Provider
      value={{
        highContrast,
        setHighContrast,
        textSize,
        setTextSize,
        installPrompt,
        setInstallPrompt,
        isInstalled,
      }}
    >
      {children}
    </ContrastContext.Provider>
  )
}

export default function ContrastSettings({ compact = false }) {
  const context = useContext(ContrastContext)
  if (!context) {
    throw new Error('ContrastSettings must be rendered inside ContrastProvider')
  }

  const {
    highContrast,
    setHighContrast,
    textSize,
    setTextSize,
    installPrompt,
    setInstallPrompt,
    isInstalled,
  } = context
  const [isOpen, setIsOpen] = useState(false)
  const [isConfirmingClear, setIsConfirmingClear] = useState(false)
  const [clearMessage, setClearMessage] = useState('')
  const [installMessage, setInstallMessage] = useState('')
  const [showQr, setShowQr] = useState(false)
  const dialogRef = useRef(null)
  const clearDialogRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return

    const dialog = dialogRef.current
    if (!dialog || dialog.open) return

    dialog.showModal()
    return () => {
      if (dialog.open) dialog.close()
    }
  }, [isOpen])

  useEffect(() => {
    if (!isConfirmingClear) return

    const dialog = clearDialogRef.current
    if (!dialog || dialog.open) return

    dialog.showModal()
    return () => {
      if (dialog.open) dialog.close()
    }
  }, [isConfirmingClear])

  const handleCloseQr = () => {
    setShowQr(false)
    setIsOpen(true)
  }

  useEffect(() => {
    if (!showQr) return

    const handleEscape = (event) => {
      if (event.key === 'Escape') handleCloseQr()
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [showQr])

  const handleShowQr = () => {
    dialogRef.current?.close()
    setShowQr(true)
  }

  const handleInstall = async () => {
    if (!installPrompt) {
      setInstallMessage(
        'Pemasangan belum tersedia di browser ini. Buka menu browser, lalu pilih “Tambahkan ke layar utama” atau “Install app”.'
      )
      return
    }

    try {
      setInstallPrompt(null)
      await installPrompt.prompt()
      const { outcome } = await installPrompt.userChoice
      setInstallMessage(
        outcome === 'accepted'
          ? 'Permintaan pemasangan diterima.'
          : 'Pemasangan dibatalkan.'
      )
    } catch {
      setInstallMessage('Pemasangan gagal dimulai. Silakan coba lagi dari menu browser.')
    }
  }

  const handleClearProgress = () => {
    try {
      clearProgress()
      setClearMessage('Progres belajar dan hasil kuis berhasil dihapus.')
    } catch {
      setClearMessage('Progres tidak dapat dihapus. Silakan coba lagi.')
    } finally {
      clearDialogRef.current?.close()
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls="contrast-settings-dialog"
        className={compact
          ? 'inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#3C3C3C] transition-colors hover:bg-[#F7F7F7]'
          : 'btn-duo-secondary inline-flex min-h-11 items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold'}
      >
        <Settings aria-hidden="true" className="h-5 w-5 shrink-0" />
        <span className={compact ? 'sr-only' : undefined}>Pengaturan</span>
      </button>

      <dialog
        ref={dialogRef}
        id="contrast-settings-dialog"
        aria-labelledby="contrast-settings-title"
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            dialogRef.current?.close()
          }
        }}
        onClose={() => {
          setIsOpen(false)
          setIsConfirmingClear(false)
          setClearMessage('')
        }}
        className="fixed inset-0 m-0 h-dvh w-screen max-h-none max-w-none overflow-y-auto rounded-none border-0 bg-white p-0 text-[#3C3C3C] shadow-none backdrop:bg-black/50"
      >
        <div className="mx-auto w-full max-w-xl space-y-5 px-4 py-6 md:px-8 md:py-8">
          <div className="flex items-center justify-between gap-4 pb-4">
            <h2 id="contrast-settings-title" className="text-xl font-black">
              Pengaturan
            </h2>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#E5E5E5] border-b-4 bg-white text-[#777777] shadow-sm cursor-pointer transition-all duration-150 hover:bg-[#FFF1F0] hover:border-[#FFB4B4] hover:text-[#EA2B2B] active:border-b-2 active:translate-y-0.5"
              aria-label="Tutup pengaturan"
              autoFocus
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <section
            aria-labelledby="appearance-settings-title"
            className="space-y-3 rounded-2xl border-2 border-[#E5E5E5] p-4"
          >
            <h3 id="appearance-settings-title" className="text-sm font-extrabold text-[#595959]">
              Tampilan
            </h3>
            <label
              htmlFor="high-contrast-toggle"
              className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border-2 border-[#E5E5E5] p-3"
            >
              <span className="font-bold">Kontras tinggi</span>
              <input
                id="high-contrast-toggle"
                type="checkbox"
                checked={highContrast}
                onChange={(event) => setHighContrast(event.target.checked)}
                className="h-5 w-5 shrink-0 accent-[#58CC02]"
              />
            </label>
            <div className="space-y-2 rounded-xl border-2 border-[#E5E5E5] px-4 py-3">
              <label htmlFor="text-size-slider" className="block text-sm font-bold">
                Ukuran teks
              </label>
              <input
                id="text-size-slider"
                type="range"
                min="0"
                max={TEXT_SIZE_LEVELS.length - 1}
                step="1"
                value={TEXT_SIZE_LEVELS.indexOf(textSize)}
                onChange={(event) => setTextSize(TEXT_SIZE_LEVELS[Number(event.target.value)])}
                aria-valuetext={TEXT_SIZE_LABELS[textSize]}
                style={{
                  '--range-progress': `${(TEXT_SIZE_LEVELS.indexOf(textSize) / (TEXT_SIZE_LEVELS.length - 1)) * 100}%`,
                }}
                className="text-size-scale w-full cursor-pointer"
              />
              <div className="flex justify-between text-xs text-[#595959]" aria-hidden="true">
                {TEXT_SIZE_LEVELS.map((level) => (
                  <span
                    key={level}
                    className={textSize === level ? 'font-extrabold text-[#3C3C3C]' : undefined}
                  >
                    {TEXT_SIZE_LABELS[level]}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section
            aria-labelledby="data-settings-title"
            className="space-y-3 rounded-2xl border-2 border-[#E5E5E5] p-4"
          >
            <h3 id="data-settings-title" className="text-sm font-extrabold text-[#595959]">
              Data &amp; Progres
            </h3>
            <button
              type="button"
              onClick={() => {
                setClearMessage('')
                setIsConfirmingClear(true)
              }}
              className="btn-duo-secondary w-full rounded-xl px-4 py-2.5 text-left font-bold text-[#EA2B2B]"
            >
              Hapus progres
            </button>
            <p role="status" aria-live="polite" className="text-sm text-[#595959]">
              {clearMessage}
            </p>
          </section>

          <section
            aria-labelledby="other-settings-title"
            className="space-y-3 rounded-2xl border-2 border-[#E5E5E5] p-4"
          >
            <h3 id="other-settings-title" className="text-sm font-extrabold text-[#595959]">
              Lainnya
            </h3>
            <button
              type="button"
              onClick={handleInstall}
              disabled={isInstalled}
              className="btn-duo-secondary flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left font-bold disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>{isInstalled ? 'Aplikasi sudah terpasang' : 'Instal PWA'}</span>
              <Download className="h-5 w-5 shrink-0 text-[#1CB0F6]" aria-hidden="true" />
            </button>
            <p role="status" aria-live="polite" className="text-sm text-[#595959]">
              {installMessage}
            </p>
            <button
              type="button"
              onClick={handleShowQr}
              className="btn-duo-secondary flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left font-bold"
            >
              <span>Tampilkan QR Marker</span>
              <QrCode className="h-5 w-5 shrink-0 text-[#1CB0F6]" aria-hidden="true" />
            </button>
          </section>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="btn-duo-primary w-full rounded-xl px-4 py-2.5 font-bold"
          >
            Selesai
          </button>
        </div>
      </dialog>

      <dialog
        ref={clearDialogRef}
        aria-labelledby="clear-progress-title"
        onClose={() => setIsConfirmingClear(false)}
        className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-sm rounded-3xl border-2 border-[#E5E5E5] bg-white p-0 text-[#3C3C3C] shadow-xl backdrop:bg-black/50"
      >
        <div className="space-y-5 p-6">
          <div className="space-y-1">
            <h2 id="clear-progress-title" className="text-xl font-black">
              Hapus progres?
            </h2>
            <p className="text-sm leading-relaxed text-[#595959]">
              Progres belajar dan hasil kuis akan dihapus. Tindakan ini tidak dapat dibatalkan.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => clearDialogRef.current?.close()}
              className="btn-duo-secondary flex-1 rounded-xl px-4 py-2.5 font-bold"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={handleClearProgress}
              className="btn-duo-secondary flex-1 rounded-xl px-4 py-2.5 font-bold text-[#EA2B2B]"
            >
              Ya, hapus
            </button>
          </div>
        </div>
      </dialog>

      {showQr && createPortal(
        <div
          className="fixed inset-0 z-[100] flex h-dvh w-screen items-center justify-center bg-white"
          role="dialog"
          aria-modal="true"
          aria-label="QR Marker"
        >
          <button
            type="button"
            onClick={handleCloseQr}
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#E5E5E5] border-b-4 bg-white text-[#777777] shadow-sm cursor-pointer transition-all duration-150 hover:bg-[#FFF1F0] hover:border-[#FFB4B4] hover:text-[#EA2B2B] active:border-b-2 active:translate-y-0.5"
            aria-label="Kembali ke pengaturan"
            autoFocus
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
          <img
            src={qrMarker}
            alt="QR marker untuk pengalaman Augmented Reality"
            className="h-full w-full object-contain"
          />
        </div>,
        document.body
      )}
    </>
  )
}
