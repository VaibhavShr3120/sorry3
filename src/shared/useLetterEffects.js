import { useEffect } from 'react'

export function useLetterEffects() {
  useEffect(() => {
    document.body.style.opacity = '1'
    document.body.style.transition = 'opacity 0.8s ease-in'

    initTypewriter()
    return initCursorSparkles()
  }, [])
}

function initTypewriter() {
  const letterText = document.getElementById('letter-text')
  const emotionalCard = document.getElementById('emotionalCard')
  const typingCursor = document.getElementById('typingCursor')

  if (!letterText) return

  const fullText = letterText.innerHTML
  letterText.innerHTML = ''

  let charIndex = 0
  let isTyping = true
  const speed = 30

  function showEmotionalCard() {
    if (emotionalCard) {
      emotionalCard.style.opacity = '1'
      emotionalCard.style.pointerEvents = 'auto'
      emotionalCard.style.transform = 'translateY(0)'
    }
  }

  function typeCharacter() {
    if (charIndex < fullText.length && isTyping) {
      const char = fullText[charIndex]
      letterText.innerHTML = fullText.substring(0, charIndex + 1)

      if (char === ',') {
        charIndex++
        setTimeout(typeCharacter, speed + 100)
        return
      }
      if (char === '.') {
        charIndex++
        setTimeout(typeCharacter, speed + 300)
        return
      }

      charIndex++
      setTimeout(typeCharacter, speed)
      return
    }

    if (charIndex >= fullText.length && isTyping) {
      isTyping = false
      if (typingCursor) typingCursor.style.display = 'none'
      showEmotionalCard()
    }
  }

  setTimeout(typeCharacter, 500)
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
