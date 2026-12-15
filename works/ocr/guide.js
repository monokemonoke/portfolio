let pauseCurrent = () => {}
for (const figure of document.querySelectorAll('figure')) {
  const images = [...figure.querySelectorAll('img')]
  if (images.length < 2) continue
  const tabs = figure.querySelector('.tabs')
  const last = images.length - 1
  let index = 0
  let timer
  function show(next) {
    index = next
    images.forEach((image, i) => { image.hidden = i !== index })
  }
  show(0)
  if (tabs) {
    tabs.classList.add('active')
    const buttons = [...tabs.children]
    function select(i) {
      pauseCurrent()
      show(i)
      buttons.forEach((button, j) => button.setAttribute('aria-pressed', i === j))
    }
    buttons.forEach((button, i) => { button.onclick = () => select(i) })
    select(0)
    continue
  }
  const controls = document.createElement('div')
  controls.className = 'controls'
  controls.innerHTML = '<button>← 前へ</button><button class="play">再生</button><button>次へ →</button><span></span>'
  figure.append(controls)
  const [prev, play, next, counter] = controls.children
  function update() {
    prev.disabled = index === 0
    next.disabled = index === last
    play.textContent = timer ? '一時停止' : index === last ? '再び再生' : '再生'
    counter.textContent = (index + 1) + ' / ' + images.length
  }
  function pause() {
    clearTimeout(timer)
    timer = null
    update()
  }
  function advance() {
    if (index === last) return pause()
    const delay = figure.id === 'math-frames' && index > 0 ? 850 : 3400
    timer = setTimeout(() => {
      show(index + 1)
      advance()
    }, delay)
    update()
  }
  prev.onclick = () => { show(index - 1); pause() }
  next.onclick = () => { show(index + 1); pause() }
  play.onclick = () => {
    if (timer) return pause()
    pauseCurrent()
    pauseCurrent = pause
    if (index === last) show(0)
    advance()
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause() })
  update()
}
