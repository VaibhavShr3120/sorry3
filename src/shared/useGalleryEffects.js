import { useEffect } from 'react'

export function useGalleryEffects() {
  useEffect(() => {
    document.body.style.opacity = '1'
    document.body.style.transition = 'opacity 0.8s ease-in'

    return initCursorSparkles()
  }, [])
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
