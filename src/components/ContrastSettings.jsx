import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Settings } from 'lucide-react'
import { clearProgress } from '../lib/progress'

const STORAGE_KEY = 'islamic-burial-ar-contrast'
const ContrastContext = createContext(null)

export function ContrastProvider({ children }) {
  const [highContrast, setHighContrast] = useState(
    () => window.localStorage.getItem(STORAGE_KEY) === 'high'
  )

  useLayoutEffect(() => {
    if (highContrast) {
      document.documentElement.dataset.contrast = 'high'
    } else {
      delete document.documentElement.dataset.contrast
    }

    window.localStorage.setItem(STORAGE_KEY, highContrast ? 'high' : 'normal')
  }, [highContrast])

  return (
    <ContrastContext.Provider value={{ highContrast, setHighContrast }}>
      {children}
    </ContrastContext.Provider>
  )
}

export default function ContrastSettings({ compact = false }) {
  const context = useContext(ContrastContext)
  if (!context) {
    throw new Error('ContrastSettings must be rendered inside ContrastProvider')
  }

  const { highContrast, setHighContrast } = context
  const [isOpen, setIsOpen] = useState(false)
  const [isConfirmingClear, setIsConfirmingClear] = useState(false)
  const [clearMessage, setClearMessage] = useState('')
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return

    const dialog = dialogRef.current
    if (!dialog || dialog.open) return

    dialog.showModal()
    return () => {
      if (dialog.open) dialog.close()
    }
  }, [isOpen])

  const handleClearProgress = () => {
    try {
      clearProgress()
      setIsConfirmingClear(false)
      setClearMessage('Progres belajar dan hasil kuis berhasil dihapus.')
    } catch {
      setClearMessage('Progres tidak dapat dihapus. Silakan coba lagi.')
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
        className="fixed inset-0 m-auto max-h-[calc(100%-2rem)] w-[calc(100%-2rem)] max-w-sm overflow-y-auto rounded-3xl border-2 border-[#E5E5E5] bg-white p-0 text-[#3C3C3C] shadow-xl backdrop:bg-black/50"
      >
        <div className="space-y-5 p-6">
          <div className="space-y-1">
            <h2 id="contrast-settings-title" className="text-xl font-black">
              Pengaturan
            </h2>
          </div>

          <label
            htmlFor="high-contrast-toggle"
            className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border-2 border-[#E5E5E5] p-4"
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

          <div className="space-y-3">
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

            {isConfirmingClear && (
              <div
                role="group"
                aria-labelledby="clear-progress-confirmation"
                className="space-y-3 rounded-2xl border-2 border-[#E5E5E5] p-4"
              >
                <p id="clear-progress-confirmation" className="text-sm text-[#595959]">
                  Hapus progres belajar dan hasil kuis? Tindakan ini tidak dapat dibatalkan.
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIsConfirmingClear(false)}
                    className="btn-duo-secondary flex-1 rounded-xl px-3 py-2 text-sm font-bold"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={handleClearProgress}
                    className="btn-duo-secondary flex-1 rounded-xl px-3 py-2 text-sm font-bold text-[#EA2B2B]"
                  >
                    Ya, hapus
                  </button>
                </div>
              </div>
            )}

            <p role="status" aria-live="polite" className="text-sm text-[#595959]">
              {clearMessage}
            </p>
          </div>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="btn-duo-primary w-full rounded-xl px-4 py-2.5 font-bold"
          >
            Selesai
          </button>
        </div>
      </dialog>
    </>
  )
}
