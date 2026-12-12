import './style.css'

const SYMBOLS = '!@#$%^&*()-_=+[]{};:\'",.<>/?\\|`~'
const LENGTH = 30

const app = document.querySelector<HTMLDivElement>('#app')!
app.innerHTML = `
  <h1>符號打字練習</h1>
  <div id="target"></div>
  <div id="stats"></div>
  <p class="hint">請切換到英文輸入法，直接開始打字。按 Esc 重新開始。</p>
`
const targetEl = document.querySelector<HTMLDivElement>('#target')!
const statsEl = document.querySelector<HTMLDivElement>('#stats')!

let target = ''
let pos = 0
let errors = 0
let startTime = 0
const missed: Record<string, number> = {}

function generate(): string {
  return Array.from({ length: LENGTH }, () => SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]).join('')
}

function reset() {
  target = generate()
  pos = 0
  errors = 0
  startTime = 0
  render()
}

function escapeHtml(c: string) {
  return c.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function render() {
  targetEl.innerHTML = [...target]
    .map((c, i) => `<span class="${i < pos ? 'done' : i === pos ? 'cur' : ''}">${escapeHtml(c)}</span>`)
    .join('')
  const minutes = startTime ? (Date.now() - startTime) / 60000 : 0
  const wpm = minutes ? Math.round(pos / 5 / minutes) : 0
  const total = pos + errors
  const acc = total ? Math.round((pos / total) * 100) : 100
  statsEl.textContent = `WPM ${wpm} ｜ 準確率 ${acc}% ｜ 錯誤 ${errors}`
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') return reset()
  if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return
  e.preventDefault()
  if (!startTime) startTime = Date.now()
  if (e.key === target[pos]) {
    pos++
    if (pos === target.length) {
      render()
      setTimeout(reset, 800)
      return
    }
  } else {
    errors++
    missed[target[pos]] = (missed[target[pos]] ?? 0) + 1
  }
  render()
})

reset()
