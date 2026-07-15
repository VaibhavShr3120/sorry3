import { useEffect } from 'react'

export function useHomeEffects({ rootRef, videoPath, onNavigateToGallery }) {
  useEffect(() => {
    document.body.style.opacity = '1'
    document.body.style.transition = 'opacity 0.8s ease-in'

    const video = document.getElementById('apologyVideo')
    const continueBtn = document.getElementById('continueBtn')
    const loadingText = document.getElementById('loadingText')

    if (video) {
      video.controls = true
      const onEnded = () => {
        if (loadingText) {
          loadingText.style.opacity = '0'
          loadingText.style.pointerEvents = 'none'
        }
        if (continueBtn) {
          continueBtn.style.opacity = '1'
          continueBtn.style.pointerEvents = 'auto'
          continueBtn.classList.add('animate-fadeUp')
        }
      }
      video.addEventListener('ended', onEnded)
      return () => video.removeEventListener('ended', onEnded)
    }
  }, [rootRef, videoPath, onNavigateToGallery])

  useEffect(() => {
    const cleanupSparkles = initCursorSparkles()
    initFadeUpObserver()
    return cleanupSparkles
  }, [])
}

function initFadeUpObserver() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px',
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeUp 0.8s ease-out forwards'
        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)

  document.querySelectorAll('.fade-up, [class*="fade"]').forEach((el) => observer.observe(el))

  // Note: no cleanup needed for short-lived SPA usage
}

function initCursorSparkles() {
  const sparklesContainer = document.getElementById('sparkles')
  if (!sparklesContainer) return

  function onMove(e) {
    if (Math.random() > 0.8) createSparkle(e.clientX, e.clientY)
  }

  function createSparkle(x, y) {
    const sparkle = document.createElement('div')
    sparkle.style.left = x + 'px'
    sparkle.style.top = y + 'px'
    sparkle.style.position = 'fixed'
    sparkle.style.pointerEvents = 'none'
    sparkle.style.zIndex = '9999'
    sparkle.textContent = '✨'
    sparkle.style.fontSize = '12px'
    sparkle.style.opacity = '1'

    const sparkles = ['✨', '💫', '⭐']
    sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)]

    sparklesContainer.appendChild(sparkle)

    const tx = (Math.random() - 0.5) * 100
    const ty = (Math.random() - 0.5) * 100

    sparkle.style.setProperty('--tx', tx + 'px')
    sparkle.style.setProperty('--ty', ty + 'px')
    sparkle.style.animation = 'sparkle 0.8s ease-out forwards'

    setTimeout(() => sparkle.remove(), 800)
  }

  document.addEventListener('mousemove', onMove)
  return () => document.removeEventListener('mousemove', onMove)
}
