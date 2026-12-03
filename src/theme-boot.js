'use strict'

// Тема применяется до отрисовки, чтобы не было вспышки стандартных цветов.
try {
  const saved = localStorage.getItem('sc_theme')
  document.documentElement.dataset.theme = saved || 'soundcloud'
} catch {
  document.documentElement.dataset.theme = 'soundcloud'
}

// Режим фона тоже применяем заранее, чтобы окно не мигало тёмным фоном.
try {
  const saved = JSON.parse(localStorage.getItem('sc_appearance_v1') || '{}')
  const modes = ['default', 'dynamic', 'amoled', 'sunset', 'aurora', 'ocean', 'space', 'custom']
  document.documentElement.dataset.bg = modes.includes(saved.background) ? saved.background : 'default'
} catch {
  document.documentElement.dataset.bg = 'default'
}

// Материалы и шрифт применяем до первой отрисовки, чтобы не было вспышки.
try {
  const root = document.documentElement
  const saved = JSON.parse(localStorage.getItem('sc_customizer_v1') || '{}')
  const opacity = Number(saved.panelOpacity)
  const blur = Number(saved.glassBlur)
  const radius = Number(saved.radius)
  const fonts = {
    modern: '"Inter", "Segoe UI Variable Text", "Segoe UI", system-ui, -apple-system, sans-serif',
    mono: '"JetBrains Mono", "Cascadia Code", "Cascadia Mono", Consolas, ui-monospace, monospace',
    rounded: '"Segoe UI Rounded", "Nunito", "Trebuchet MS", "Segoe UI", system-ui, sans-serif',
  }
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

  if (Number.isFinite(opacity)) {
    const value = clamp(opacity, 0.4, 1)
    root.style.setProperty('--panel-alpha', String(value))
    root.style.setProperty('--panel-alpha-pct', Math.round(value * 100) + '%')
  }
  if (Number.isFinite(blur)) {
    root.style.setProperty('--glass-blur', clamp(Math.round(blur), 0, 25) + 'px')
  }
  if (Number.isFinite(radius)) {
    root.style.setProperty('--border-radius', clamp(Math.round(radius), 0, 24) + 'px')
  }
  if (fonts[saved.font]) root.style.setProperty('--font-ui', fonts[saved.font])
  root.dataset.font = fonts[saved.font] ? saved.font : 'modern'
} catch {}
