import { useMemo, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import '../../styles/style.css'
import videoUrl from '../assets/YOUR VIDEO.mp4'
import { useHomeEffects } from '../shared/useHomeEffects.js'
const VIDEO_PATH = videoUrl

export default function HomePage() {
  const navigate = useNavigate()
  const onNavigateToGallery = () => navigate('/gallery')

  // keep stable callback for effects
  const stableNavigate = useMemo(() => onNavigateToGallery, [navigate])

  const rootRef = useRef(null)

  useHomeEffects({
    rootRef,
    videoPath: VIDEO_PATH,
    onNavigateToGallery: stableNavigate,
  })

  return (
    <div ref={rootRef} className="min-h-screen flex items-center justify-center relative z-10">
      <div className="w-full max-w-4xl mx-auto px-4 md:px-8">
        <div className="text-center space-y-8 fade-in">
          <div className="fixed inset-0 pointer-events-none overflow-hidden">
            <div className="petal petal-1"></div>
            <div className="petal petal-2"></div>
            <div className="petal petal-3"></div>
            <div className="petal petal-4"></div>
            <div className="petal petal-5"></div>
            <div className="particle particle-1"></div>
            <div className="particle particle-2"></div>
            <div className="particle particle-3"></div>
            <div className="particle particle-4"></div>
            <div className="particle particle-5"></div>
          </div>

          <div className="flex justify-center gap-8 mb-8 flex-wrap">
            <div className="text-6xl animate-float" style={{ animationDelay: '0s' }}>
              🌻
            </div>
            <div className="text-6xl animate-float" style={{ animationDelay: '0.5s' }}>
              🌷
            </div>
            <div className="text-6xl animate-float" style={{ animationDelay: '1s' }}>
              🤍
            </div>
          </div>

          <div>
            <h1
              className="text-6xl md:text-8xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-300 to-pink-300"
              style={{ letterSpacing: '-2px' }}
            >
              I'm Sorry
            </h1>
            <div className="text-5xl animate-heartbeat mb-8">❤️</div>
          </div>

          <p className="text-lg md:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed font-light">
            I know I hurt you, and words alone can't fix that.
            <br />
            But I want to show you something that matters.
          </p>

          <div className="flex justify-center gap-6 my-12">
            <div className="text-3xl animate-heartbeat" style={{ animationDelay: '0.1s' }}>
              💕
            </div>
            <div className="text-3xl animate-heartbeat" style={{ animationDelay: '0.3s' }}>
              💕
            </div>
            <div className="text-3xl animate-heartbeat" style={{ animationDelay: '0.5s' }}>
              💕
            </div>
          </div>

          <div className="mt-16 rounded-3xl overflow-hidden shadow-2xl backdrop-blur-xl bg-white/30 p-1">
            <div className="bg-gradient-to-b from-pink-100 to-purple-100 rounded-3xl aspect-video flex items-center justify-center relative">
              <video id="apologyVideo" className="w-full h-auto rounded-3xl object-cover" controls>
                <source src={VIDEO_PATH} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>

          <p id="loadingText" className="text-gray-500 text-sm mt-4 fade-in">
            Watch till the end... 💜
          </p>

          <button
            id="continueBtn"
            className="mt-12 px-8 py-4 bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-full text-lg font-semibold shadow-lg opacity-0 pointer-events-none transition-all duration-500 hover:shadow-2xl hover:scale-105"
            onClick={() => stableNavigateToGallery(rootRef, stableNavigate)}
          >
            Continue ❤️
          </button>

          <div className="mt-16">
            <div className="inline-block text-4xl animate-butterfly" style={{ animationDelay: '0s' }}>
              🦋
            </div>
            <div className="inline-block text-4xl animate-butterfly ml-8" style={{ animationDelay: '0.5s' }}>
              🦋
            </div>
          </div>
        </div>
      </div>

      <div id="sparkles" className="fixed pointer-events-none"></div>
    </div>
  )
}

function stableNavigateToGallery(rootRef, navigateFn) {
  // effects already handle fade + navigation; click just triggers navigate
  if (!rootRef?.current) return navigateFn()
  document.body.style.opacity = '0'
  document.body.style.transition = 'opacity 0.8s ease-out'
  setTimeout(() => {
    navigateFn()
  }, 800)
}
