import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronUp, ChevronDown, Maximize2, RotateCw, ZoomIn, ZoomOut, RotateCcw, BookOpen } from 'lucide-react'
import ContrastSettings from '../components/ContrastSettings'
import 'aframe-extras'
import targetsMind from '../assets/targets.mind?url'
import gltf from '../assets/model-backup-textured.gltf?url'

const steps = [
  {
    clip: 'step1',
    title: 'Persiapan Liang Kubur',
    description: `Kedalaman ±2 meter (setinggi orang berdiri tangan terangkat), lebar 50–72 cm, panjang melebihi tinggi jenazah.

Model galian:
- Lahad (ceruk di dinding sisi kiblat) untuk tanah keras.
- Shaqq (parit di tengah dasar) untuk tanah gembur.

Tujuan: Melindungi jenazah dari bau dan gangguan luar.`
  },
  {
    clip: 'step2',
    title: 'Menurunkan Jenazah',
    description: `Proses ini dilakukan oleh laki-laki (terutama keluarga terdekat) meskipun jenazahnya perempuan.

Cara: Dimasukkan perlahan ke liang lahat, kepala lebih dulu, dari arah kaki kuburan (selatan). 
Untuk jenazah perempuan, dibentangkan kain di atas kubur sebagai penutup.

Doa: "Bismillāh wa 'alā millati rasūlillāh" atau "Bismillāhi wa 'alā sunnati rasūlillāh".
Tambahan: "Ya Allah, bukalah pintu langit untuk rohnya, luaskan jalan masuknya, lapangkan kuburnya."`
  },
  {
    clip: 'step3',
    title: 'Posisi Jenazah & Pelepasan Ikatan',
    description: `Posisi: Miring ke kanan (lambung kanan di bawah), wajib menghadap Kiblat.

Pelepasan ikatan: Semua tali pengikat kain kafan dilepas.

Kontak dengan tanah: Kain di pipi kanan dan ujung kaki dibuka, ditempelkan langsung ke tanah sebagai simbol kerendahan diri.

Penyangga: Punggung dan kepala disangga dengan tanah/batu bata (labinah) agar tetap miring.`
  },
  {
    clip: 'step4',
    title: 'Penutupan & Penimbunan',
    description: `Penutup lahat: Ditutup papan kayu/bambu/batu secara menyamping agar tanah tidak langsung menimpa jasad.

Taburan tanah: Para hadirin menaburkan 3 genggam tanah dari arah kepala.

Penyelesaian:
- Makam ditimbun hingga penuh, digunduk setinggi satu jengkal (seperti punuk unta).
- Diberi tanda batu nisan di bagian kepala.
- Disunahkan menyiram air bersih di atas pusara untuk memadatkan tanah.`
  },
  {
    clip: 'step5',
    title: 'Doa Setelah Pemakaman',
    description: 'Bacaan doa untuk jenazah setelah pemakaman. Klik tombol "Lihat Doa" untuk melihat kumpulan doa lengkap.'
  }
];

const AR = () => {
  const navigate = useNavigate()
  const sceneRef = useRef(null)
  const modelRef = useRef(null)
  const targetRef = useRef(null)
  const [currentStep, setCurrentStep] = useState(-1)
  const [isExpanded, setIsExpanded] = useState(true)
  const [isMinimized, setIsMinimized] = useState(false)
  const [markerFound, setMarkerFound] = useState(false)
  const [arError, setArError] = useState(false)
  const [rotationY, setRotationY] = useState(0)
  const [modelScale, setModelScale] = useState(0.7)

  const stopAr = () => {
    const scene = sceneRef.current
    if (!scene) return

    const mindarSystem = scene.systems?.['mindar-image']
    if (mindarSystem?.stop) {
      mindarSystem.stop()
    }

    const video = scene.querySelector('video')
    if (video) {
      if (video.pause) video.pause()
      if (video.srcObject && video.srcObject.getTracks) {
        video.srcObject.getTracks().forEach((track) => track.stop())
      }
      video.srcObject = null
      video.src = ''
    }

    if (scene.pause) {
      scene.pause()
    }

    document.documentElement.classList.remove('a-fullscreen')
    document.body.classList.remove('a-fullscreen')
    document.documentElement.style.overflow = ''
    document.body.style.overflow = ''
  }

  const changeAnimation = (stepIndex) => {
    setCurrentStep(stepIndex)

    const model = modelRef.current

    if (model) {
      model.removeAttribute('animation-mixer')

      setTimeout(() => {
        model.setAttribute(
          'animation-mixer',
          `clip: ${steps[stepIndex].clip}; loop: once; clampWhenFinished: true`
        )
      }, 50)
    }
  }

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      changeAnimation(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      changeAnimation(currentStep - 1)
    }
  }

  useEffect(() => {
    const model = modelRef.current
    if (!model) return
    if (currentStep === -1) return

    const handleLoaded = () => {
      model.setAttribute(
        'animation-mixer',
        `clip: ${steps[currentStep].clip}; loop: once; clampWhenFinished: true`
      )
    }

    model.addEventListener('model-loaded', handleLoaded)

    return () => {
      model.removeEventListener('model-loaded', handleLoaded)
    }
  }, [currentStep])

  useEffect(() => {
    const scene = sceneRef.current
    const target = targetRef.current
    const onFound = () => setMarkerFound(true)
    const onLost = () => setMarkerFound(false)
    const onError = () => setArError(true)

    if (target) {
      target.addEventListener('targetFound', onFound)
      target.addEventListener('targetLost', onLost)
    }
    if (scene) {
      scene.addEventListener('arError', onError)
    }

    return () => {
      if (target) {
        target.removeEventListener('targetFound', onFound)
        target.removeEventListener('targetLost', onLost)
      }
      if (scene) {
        scene.removeEventListener('arError', onError)
      }
      stopAr()
    }
  }, [])

  const renderCard = () => {
    if (isMinimized) {
      return (
        <div className="absolute top-16 left-4 right-4 z-40">
          <button
            onClick={() => setIsMinimized(false)}
            className="w-full bg-white/90 backdrop-blur-sm rounded-full py-2 px-4 shadow-lg flex items-center justify-between hover:bg-white/95 transition-all duration-200"
          >
            <span className="text-sm font-medium text-gray-700 truncate">
              {currentStep === -1 ? 'Info Simulasi' : `Langkah ${currentStep + 1}: ${steps[currentStep].title}`}
            </span>
            <Maximize2 size={16} className="text-gray-500 flex-shrink-0" />
          </button>
        </div>
      )
    }

    return (
      <div className="absolute top-20 left-4 right-4 max-w-xl mx-auto z-40 transition-all duration-300">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg border-2 border-[#E5E5E5]">
          <div className="flex justify-between items-start gap-2">
            <div className="flex-1 min-w-0">
              {currentStep === -1 ? (
                <h2 className="font-black text-base md:text-lg text-[#3C3C3C]">Simulasi Pemakaman Islami</h2>
              ) : (
                <h2 className="font-black text-base md:text-lg text-[#3C3C3C] truncate">
                  {steps[currentStep].title}
                </h2>
              )}
            </div>
            <div className="flex gap-1 flex-shrink-0">
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="p-1.5 rounded-xl hover:bg-[#F7F7F7] border border-[#E5E5E5] transition-colors cursor-pointer"
                title={isExpanded ? 'Sembunyikan detail' : 'Tampilkan detail'}
              >
                {isExpanded ? <ChevronUp size={18} className="text-[#3C3C3C]" /> : <ChevronDown size={18} className="text-[#3C3C3C]" />}
              </button>
            </div>
          </div>

          {isExpanded && (
            <div className="mt-2.5 space-y-2.5">
              {currentStep === -1 ? (
                <>
                  <p className="text-sm text-[#595959] leading-relaxed">
                    Pelajari prosedur pemakaman sesuai syariat Islam melalui demonstrasi 3D interaktif.
                  </p>
                  <div className="mt-2 flex items-center gap-2 text-[#46A302] text-xs font-extrabold">
                    <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#58CC02] animate-pulse" />
                    <span>Tekan tombol "Mulai" untuk memulai simulasi</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-[#46A302] bg-[#58CC02]/15 px-3 py-1 rounded-full">
                      {currentStep + 1} / {steps.length}
                    </span>
                    <div className="flex-1 mx-3 h-2.5 bg-[#F7F7F7] border border-[#E5E5E5] rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#58CC02] progress-shiny-fill rounded-full transition-all duration-300"
                        style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                      />
                    </div>
                  </div>

                  <p className="text-xs md:text-sm text-[#3C3C3C] leading-relaxed whitespace-pre-line max-h-40 overflow-y-auto pr-1">
                    {steps[currentStep].description}
                  </p>

                  <div className="flex items-center gap-1.5 pt-1">
                    {steps.map((_, idx) => (
                      <span
                        key={idx}
                        className={`h-2 rounded-full transition-all ${
                          idx === currentStep ? 'bg-[#58CC02] w-5' : 'bg-[#E5E5E5] w-2'
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <main id="main-content" tabIndex="-1" className="relative w-screen h-dvh overflow-hidden">
      <a-scene
        ref={sceneRef}
        mindar-image={`imageTargetSrc: ${targetsMind}; filterMinCF:0.001; filterBeta:0.001; uiScanning:no;`}
        color-space="sRGB"
        renderer="colorManagement: true, physicallyCorrectLights: true"
        vr-mode-ui="enabled: false"
        device-orientation-permission-ui="enabled: true"
      >
        <a-assets>
          <a-asset-item id="avatarModel" src={gltf}></a-asset-item>
        </a-assets>

        <a-camera position="0 0 0" look-controls="enabled: false"></a-camera>

        <a-entity ref={targetRef} mindar-image-target="targetIndex: 0">
          {currentStep !== -1 && (
            <a-gltf-model
              ref={modelRef}
              src="#avatarModel"
              position="0 0 -0.6"
              rotation={`90 ${rotationY} 0`}
              scale={`${modelScale} ${modelScale} ${modelScale}`}
            ></a-gltf-model>
          )}
        </a-entity>
      </a-scene>

      {/* Header */}
      <div className="bg-white/95 backdrop-blur-sm h-16 w-full flex justify-between items-center px-4 border-b-2 border-[#E5E5E5] flex-shrink-0 absolute top-0 left-0 right-0 z-50">
        <button
          onClick={() => {
            stopAr()
            navigate('/beranda')
          }}
          className="btn-duo-secondary px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
        >
          <ChevronLeft size={18} className="text-[#3C3C3C]" />
          <span>Kembali</span>
        </button>
        <h1 className="text-base md:text-lg font-black tracking-tight text-[#3C3C3C]">
          Dafn <span className="text-[#58CC02]">AR</span>
        </h1>
        <ContrastSettings compact />
      </div>

      {/* Card retractable */}
      {renderCard()}

      {/* Scanning / Error Status */}
      {arError ? (
        <div className="absolute inset-x-4 bottom-24 z-50 bg-white border-2 border-[#EA2B2B] rounded-2xl p-4 shadow-xl space-y-2">
          <p className="font-extrabold text-sm text-[#EA2B2B]">Kamera atau WebAR tidak dapat diakses</p>
          <p className="text-xs text-[#595959]">
            Pastikan izin kamera diaktifkan atau gunakan materi pembelajaran non-AR sebagai alternatif.
          </p>
          <button
            onClick={() => {
              stopAr()
              navigate('/materi')
            }}
            className="btn-duo-secondary px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-[#58CC02]" />
            <span>Buka Materi Pembelajaran</span>
          </button>
        </div>
      ) : (
        !markerFound &&
        currentStep !== -1 && (
          <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-40 bg-black/70 text-white text-xs font-bold px-4 py-2 rounded-full backdrop-blur-sm whitespace-nowrap">
            Arahkan kamera ke marker untuk menampilkan model 3D
          </div>
        )
      )}

      {/* 3D Model Controls */}
      {currentStep !== -1 && (
        <div className="absolute right-3 top-2/3 -translate-y-1/2 z-40 flex flex-col gap-2">
          <button
            onClick={() => setRotationY((r) => (r + 45) % 360)}
            className="w-10 h-10 rounded-xl bg-white/95 border-2 border-[#E5E5E5] flex items-center justify-center shadow cursor-pointer"
            title="Putar model"
            aria-label="Putar model"
          >
            <RotateCw className="w-4 h-4 text-[#3C3C3C]" />
          </button>
          <button
            onClick={() => setModelScale((s) => Math.min(1.3, +(s + 0.15).toFixed(2)))}
            className="w-10 h-10 rounded-xl bg-white/95 border-2 border-[#E5E5E5] flex items-center justify-center shadow cursor-pointer"
            title="Perbesar model"
            aria-label="Perbesar model"
          >
            <ZoomIn className="w-4 h-4 text-[#3C3C3C]" />
          </button>
          <button
            onClick={() => setModelScale((s) => Math.max(0.4, +(s - 0.15).toFixed(2)))}
            className="w-10 h-10 rounded-xl bg-white/95 border-2 border-[#E5E5E5] flex items-center justify-center shadow cursor-pointer"
            title="Perkecil model"
            aria-label="Perkecil model"
          >
            <ZoomOut className="w-4 h-4 text-[#3C3C3C]" />
          </button>
          <button
            onClick={() => {
              setRotationY(0)
              setModelScale(0.7)
            }}
            className="w-10 h-10 rounded-xl bg-white/95 border-2 border-[#E5E5E5] flex items-center justify-center shadow cursor-pointer"
            title="Reset posisi model"
            aria-label="Reset posisi model"
          >
            <RotateCcw className="w-4 h-4 text-[#3C3C3C]" />
          </button>
        </div>
      )}

      {/* Navigation buttons */}
      <div
        className="absolute left-0 right-0 flex justify-center gap-3 px-4 z-50"
        style={{ bottom: 'calc(env(safe-area-inset-bottom, 0px) + 12px)' }}
      >
        {currentStep === -1 ? (
          <button
            onClick={() => setCurrentStep(0)}
            className="btn-duo-primary px-10 py-3 rounded-2xl text-base font-extrabold cursor-pointer shadow-lg"
          >
            Mulai
          </button>
        ) : (
          <>
            <button
              onClick={prevStep}
              disabled={currentStep === 0}
              className="btn-duo-secondary px-7 py-3 rounded-2xl text-sm font-extrabold disabled:opacity-40 cursor-pointer shadow-lg"
            >
              Sebelumnya
            </button>

            {currentStep === steps.length - 1 ? (
              <button
                onClick={() => {
                  stopAr()
                  navigate('/doa')
                }}
                className="btn-duo-primary px-7 py-3 rounded-2xl text-sm font-extrabold cursor-pointer shadow-lg"
              >
                Lihat Doa
              </button>
            ) : (
              <button
                onClick={nextStep}
                className="btn-duo-primary px-7 py-3 rounded-2xl text-sm font-extrabold cursor-pointer shadow-lg"
              >
                Selanjutnya
              </button>
            )}
          </>
        )}
      </div>
    </main>
  )
}

export default AR
