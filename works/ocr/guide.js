for (const figure of document.querySelectorAll('figure')) {
  const images = [...figure.querySelectorAll('img')]
  if (images.length < 2) continue

  const tabs = figure.querySelector('.tabs')
  const controls = tabs || document.createElement('div')
  if (tabs) {
    tabs.classList.add('active')
  } else {
    controls.className = 'controls'
    controls.innerHTML = '<button>← 前へ</button><span aria-live="polite"></span><button>次へ →</button>'
    figure.append(controls)
  }

  let index = 0
  function show(i) {
    if (i < 0 || i >= images.length) return
    index = i
    images.forEach((image, j) => { image.hidden = j !== index })
    if (tabs) {
      Array.from(tabs.children).forEach((button, j) => button.setAttribute('aria-pressed', j === index))
    } else {
      const [prev, count, next] = controls.children
      prev.disabled = index === 0
      next.disabled = index === images.length - 1
      count.textContent = (index + 1) + ' / ' + images.length
    }
  }
  controls.querySelectorAll('button').forEach((button, i) => {
    button.onclick = () => show(tabs ? i : index + (i ? 1 : -1))
  })
  show(0)

  let start
  const zoomed = () => window.visualViewport?.scale > 1.01
  figure.addEventListener('touchstart', event => {
    start = event.touches.length === 1 && event.target.tagName === 'IMG' && !zoomed()
      ? event.touches[0] : null
  }, { passive: true })
  figure.addEventListener('touchcancel', () => { start = null })
  figure.addEventListener('touchend', event => {
    const origin = start
    start = null
    if (!origin || event.touches.length || zoomed()) return
    const end = event.changedTouches[0]
    const dx = end.clientX - origin.clientX
    const dy = end.clientY - origin.clientY
    if (Math.abs(dx) >= 40 && Math.abs(dx) > 1.5 * Math.abs(dy)) {
      show(index + (dx < 0 ? 1 : -1))
    }
  }, { passive: true })
}
