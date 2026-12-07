'use strict'

const {
  app,
  BrowserWindow,
  ipcMain,
  shell,
  net,
  session,
  Menu,
  Tray,
  nativeImage,
  safeStorage,
  globalShortcut,
} = require('electron')
const path = require('node:path')
const { fileURLToPath } = require('node:url')
const fs = require('node:fs')
const zlib = require('node:zlib')
const http = require('node:http')
const https = require('node:https')
const dns = require('node:dns')
const crypto = require('node:crypto')
const { DiscordRPC } = require('./discord-rpc')

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36'
const API = 'https://api-v2.soundcloud.com'

// Медиа-CDN SoundCloud. В некоторых сетях (например, у российских
// провайдеров) они блокируются по SNI: TLS-соединение устанавливается, но
// данные не приходят. Те же файлы доступны через канонический домен
// CloudFront, поэтому запросы к ним идут через локальный прокси.
const MEDIA_HOSTS = [
  'playback.media-streaming.soundcloud.cloud',
  'cf-media.sndcdn.com',
  'cf-hls-media.sndcdn.com',
  'cf-preview-media.sndcdn.com',
  'i1.sndcdn.com',
  'i2.sndcdn.com',
  'i3.sndcdn.com',
  'i4.sndcdn.com',
]
const MEDIA_CDN_FALLBACKS = {
  'playback.media-streaming.soundcloud.cloud': 'd1txhlldn8l7m5.cloudfront.net',
  'cf-media.sndcdn.com': 'd3mym4xnhdwip8.cloudfront.net',
  'cf-hls-media.sndcdn.com': 'd1ws1c3tu8ejje.cloudfront.net',
  'cf-preview-media.sndcdn.com': 'dzgayf87dgjeq.cloudfront.net',
  'i1.sndcdn.com': 'd36lkcxq7qra7v.cloudfront.net',
  'i2.sndcdn.com': 'd36lkcxq7qra7v.cloudfront.net',
  'i3.sndcdn.com': 'd36lkcxq7qra7v.cloudfront.net',
  'i4.sndcdn.com': 'd36lkcxq7qra7v.cloudfront.net',
}

function isMediaHost(host) {
  return MEDIA_HOSTS.includes(host)
}

// Discord Rich Presence: публичный Application ID мода.
// Пользователю не нужно ничего настраивать — этот ID используется,
// если в настройках не указан свой.
const DEFAULT_DISCORD_CLIENT_ID = '1577410017030701116'
const MOD_GITHUB_URL = 'https://github.com/dxcad/soundcloud-mod'
const MOD_ICON_URL =
  'https://raw.githubusercontent.com/dxcad/soundcloud-mod/main/assets/icon.png'
// Ассет из Discord Developer Portal. Нужен как запасной вариант: Discord
// скрывает изображение целиком, если внешняя ссылка пустая или не https.
const DEFAULT_DISCORD_ASSET = 'soundcloud_logo'

// Проверка обновлений через GitHub Releases.
// В релизной сборке проверяем автоматически при запуске, в dev — только
// с SC_UPDATE_CHECK=1 (удобно для тестов).
const UPDATE_REPO = process.env.SC_UPDATE_REPO || 'dxcad/soundcloud-mod'
const UPDATE_LATEST_URL =
  process.env.SC_UPDATE_URL || `https://github.com/${UPDATE_REPO}/releases/latest`
const UPDATE_ATOM_URL = `https://github.com/${UPDATE_REPO}/releases.atom`
const UPDATE_CACHE_MS = 6 * 60 * 60 * 1000
const UPDATE_TEST_TAG = !app.isPackaged
  ? String(process.env.SC_UPDATE_TEST_TAG || '').trim()
  : ''

// Имя приложения определяет папку данных (%APPDATA%\SoundCloud Mod).
app.setName('SoundCloud Mod')
app.setAppUserModelId('com.soundcloudmod.desktop')

// В dev-режиме используем отдельный профиль, чтобы не смешивать его
// с установленной версией и не читать её настройки/аккаунт.
if (!app.isPackaged) {
  app.setPath('userData', path.join(app.getPath('appData'), 'SoundCloud Mod Dev'))
}

const ASSETS_DIR = path.join(__dirname, 'assets')
const ICON_PNG = path.join(ASSETS_DIR, 'icon.png')

// Настройки всегда живут в профиле пользователя, а не в папке проекта.
// Это не даёт случайно закоммитить config.json с токеном аккаунта.
const CONFIG_PATH = path.join(app.getPath('userData'), 'config.json')

try {
  fs.mkdirSync(path.dirname(CONFIG_PATH), { recursive: true })
} catch {}

// Необязательный .env: удобно для локальной разработки и CI.
// В обычной работе ключи задаются в настройках приложения.
function loadEnvFile() {
  const candidates = [path.join(process.cwd(), '.env'), path.join(__dirname, '.env')]
  for (const file of candidates) {
    let text = ''
    try {
      text = fs.readFileSync(file, 'utf8')
    } catch {
      continue
    }
    for (const line of text.split(/\r?\n/)) {
      const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/)
      if (!match) continue
      const key = match[1]
      let value = match[2].trim()
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1)
      }
      if (process.env[key] === undefined) process.env[key] = value
    }
  }
}

loadEnvFile()

const THEMES = ['soundcloud', 'midnight', 'neon', 'sunset', 'mint', 'cyberpunk', 'mono', 'amoled']

const SETTINGS_DEFAULTS = {
  theme: 'soundcloud',
  progressStyle: 'wave',
  reduceMotion: false,
  monochrome: false,
  accent: '#ff5500',
  compact: false,
  hidePromo: false,
  alwaysOnTop: false,
  rememberBounds: true,
  closeToTray: false,
  startMinimized: false,
  launchAtLogin: false,
  autoplayNext: true,
  repeat: false,
  shuffle: false,
  seekStep: 5,
  quality: 'high',
  discordEnabled: true,
  discordType: 'listening',
  discordShowProgress: true,
  discordShowButtons: true,
}

const DEFAULTS = {
  discordAppId: process.env.SC_DISCORD_APP_ID || '',
  largeImageKey: process.env.SC_DISCORD_LARGE_IMAGE_KEY || '',
  clientId: process.env.SC_CLIENT_ID || '',
  youtubeApiKey: process.env.SC_YOUTUBE_API_KEY || '',
  youtubeApiKeyEnc: '',
  account: null,
  settings: {},
  window: null,
}

const SELF_TEST = process.argv.includes('--self-test')
const AUTH_PROBE = process.argv.includes('--auth-probe')
const LIKE_PROBE = process.argv.includes('--like-probe')
const LYRICS_PROBE = process.argv.includes('--lyrics-probe')
const LYRICS_SEARCH_PROBE = process.argv.includes('--lyrics-search-probe')
const HIDDEN_START = process.argv.includes('--hidden')

app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required')
if (SELF_TEST) {
  app.commandLine.appendSwitch('disable-renderer-backgrounding')
  app.commandLine.appendSwitch('disable-backgrounding-occluded-windows')
}

let config = loadConfig()
let clientIdCache = config.clientId || ''
let clientIdPromise = null
let win = null
let rpc = null
let tray = null
let quitting = false
let autostartApplied = null
let lastActivityPayload = null
let rpcShutdownStarted = false
let boundsTimer = null
let waveCache = null
let mediaShortcutsRegistered = false

const MEDIA_SHORTCUTS = [
  ['MediaPlayPause', 'playpause'],
  ['MediaNextTrack', 'next'],
  ['MediaPreviousTrack', 'previous'],
]

/* ------------------------------------------------------------------ cache */

const PROFILE_CACHE_TTL = 5 * 60 * 1000
const PLAYLIST_CACHE_TTL = 5 * 60 * 1000
const LYRICS_RESULT_TTL = 10 * 60 * 1000
const COMMENTS_CACHE_TTL = 2 * 60 * 1000

const profileCache = new Map()
const playlistCache = new Map()
const lyricsResultCache = new Map()
const commentsCache = new Map()

function cachedValue(store, key) {
  const entry = store.get(key)
  if (!entry) return null
  if (Date.now() - entry.at > entry.ttl) {
    store.delete(key)
    return null
  }
  return entry.value
}

function storeCached(store, key, value, ttl, limit = 120) {
  if (!value) return value
  if (store.size >= limit && !store.has(key)) {
    const oldest = store.keys().next().value
    if (oldest !== undefined) store.delete(oldest)
  }
  // Перезапись должна обновлять порядок вытеснения.
  store.delete(key)
  store.set(key, { at: Date.now(), ttl, value })
  return value
}

function clearProfileCache() {
  profileCache.clear()
}

function clearCommentsCache(trackId = null) {
  if (trackId == null) {
    commentsCache.clear()
    return
  }
  const prefix = String(trackId) + ':'
  for (const key of commentsCache.keys()) {
    if (key.startsWith(prefix)) commentsCache.delete(key)
  }
}

/* ------------------------------------------------------------------ config */

const SECRET_PREFIX = 'safe:v1:'

// Секреты (OAuth-токен и API-ключи) шифруются средствами ОС через safeStorage.
// На диске остаётся только зашифрованный blob; в памяти приложения токен нужен
// для запросов к SoundCloud и наружу в renderer не отдаётся.
function encryptSecret(value) {
  const text = String(value || '')
  if (!text) return ''
  try {
    if (!safeStorage.isEncryptionAvailable()) return ''
    const encrypted = safeStorage.encryptString(text)
    return SECRET_PREFIX + encrypted.toString('base64')
  } catch {
    return ''
  }
}

function decryptSecret(value) {
  const raw = String(value || '')
  if (!raw.startsWith(SECRET_PREFIX)) return ''
  try {
    if (!safeStorage.isEncryptionAvailable()) return ''
    return safeStorage.decryptString(Buffer.from(raw.slice(SECRET_PREFIX.length), 'base64'))
  } catch {
    return ''
  }
}

function configForDisk() {
  const disk = JSON.parse(JSON.stringify(config))

  if (disk.account) {
    const { token, tokenEnc, ...rest } = disk.account
    disk.account = rest
    if (token) {
      const encrypted = encryptSecret(token)
      if (encrypted) disk.account.tokenEnc = encrypted
      else disk.account.token = token
    } else if (tokenEnc) {
      disk.account.tokenEnc = tokenEnc
    }
  }

  if (disk.youtubeApiKey) {
    const encrypted = encryptSecret(disk.youtubeApiKey)
    if (encrypted) {
      disk.youtubeApiKeyEnc = encrypted
      delete disk.youtubeApiKey
    }
  }

  return disk
}

function hydrateSecrets() {
  let changed = false

  if (config.account && !config.account.token && config.account.tokenEnc) {
    const token = decryptSecret(config.account.tokenEnc)
    if (token) {
      config.account.token = token
      changed = true
    }
  }

  if (!config.youtubeApiKey && config.youtubeApiKeyEnc) {
    const key = decryptSecret(config.youtubeApiKeyEnc)
    if (key) {
      config.youtubeApiKey = key
      changed = true
    }
  }

  return changed
}

function loadConfig() {
  let parsed = null
  try {
    parsed = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'))
  } catch {}

  if (!parsed) {
    const fresh = { ...DEFAULTS, settings: { ...SETTINGS_DEFAULTS } }
    try {
      fs.writeFileSync(CONFIG_PATH, JSON.stringify(fresh, null, 2), 'utf8')
    } catch {}
    return fresh
  }

  const savedSettings = { ...SETTINGS_DEFAULTS, ...(parsed.settings || {}) }
  const settings = {}
  for (const key of Object.keys(SETTINGS_DEFAULTS)) settings[key] = savedSettings[key]

  // Храним только известную схему: старые ключи удалённых функций не должны
  // оставаться в config.json после обновления приложения.
  const clean = { ...DEFAULTS }
  for (const key of Object.keys(DEFAULTS)) {
    if (Object.prototype.hasOwnProperty.call(parsed, key)) clean[key] = parsed[key]
  }
  clean.settings = settings
  return clean
}

function saveConfig(patch) {
  config = { ...DEFAULTS, ...config, ...patch }
  try {
    fs.writeFileSync(CONFIG_PATH, JSON.stringify(configForDisk(), null, 2), 'utf8')
  } catch (err) {
    console.error('Не удалось записать config.json:', err && err.message)
  }
  return config
}

// Однократная миграция: старые версии хранили токен и ключ YouTube открытым
// текстом. Перезаписываем config.json, чтобы на диске остались только
// зашифрованные safeStorage значения.
function migrateSecrets() {
  const hadPlainToken = Boolean(config.account && config.account.token && !config.account.tokenEnc)
  const hadPlainKey = Boolean(config.youtubeApiKey && !config.youtubeApiKeyEnc)
  const hydrated = hydrateSecrets()
  if (!hydrated && !hadPlainToken && !hadPlainKey) return
  try {
    fs.writeFileSync(CONFIG_PATH, JSON.stringify(configForDisk(), null, 2), 'utf8')
  } catch (err) {
    console.error('Не удалось зашифровать секреты config.json:', err && err.message)
  }
}

function getSettings() {
  return { ...SETTINGS_DEFAULTS, ...(config.settings || {}) }
}

function sanitizeSettings(patch = {}) {
  const next = { ...getSettings() }

  const booleans = [
    'reduceMotion',
    'monochrome',
    'compact',
    'hidePromo',
    'alwaysOnTop',
    'rememberBounds',
    'closeToTray',
    'startMinimized',
    'launchAtLogin',
    'autoplayNext',
    'repeat',
    'shuffle',
    'discordEnabled',
    'discordShowProgress',
    'discordShowButtons',
  ]
  for (const key of booleans) {
    if (typeof patch[key] === 'boolean') next[key] = patch[key]
  }

  if (THEMES.includes(patch.theme)) next.theme = patch.theme
  if (patch.progressStyle === 'wave' || patch.progressStyle === 'line' || patch.progressStyle === 'smooth') {
    next.progressStyle = patch.progressStyle
  }
  if (patch.quality === 'high' || patch.quality === 'low') next.quality = patch.quality
  if (patch.discordType === 'listening' || patch.discordType === 'playing') {
    next.discordType = patch.discordType
  }

  if (typeof patch.accent === 'string') {
    const accent = patch.accent.trim()
    if (!accent) next.accent = ''
    else if (/^#[0-9a-f]{6}$/i.test(accent)) next.accent = accent.toLowerCase()
  }

  const step = Number(patch.seekStep)
  if ([3, 5, 10, 15, 30].includes(step)) next.seekStep = step

  return next
}

/* -------------------------------------------------------------------- http */

function withParam(rawUrl, key, value) {
  try {
    const url = new URL(rawUrl)
    url.searchParams.set(key, value)
    return url.toString()
  } catch {
    return rawUrl
  }
}

async function httpGet(url, { json = true, timeout = 20000, retries = 1 } = {}) {
  const headers = {
    'User-Agent': UA,
    Accept: json
      ? 'application/json'
      : 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    'Accept-Language': 'en-US,en;q=0.9',
  }

  let res
  try {
    res = await net.fetch(url, { headers, signal: AbortSignal.timeout(timeout) })
  } catch (chromiumError) {
    try {
      // Chromium-стек может быть недоступен (VPN/прокси) — пробуем Node-стек
      res = await fetch(url, { headers, signal: AbortSignal.timeout(timeout) })
    } catch (nodeError) {
      if (retries > 0) return httpGet(url, { json, timeout, retries: retries - 1 })
      const reason = (nodeError.cause && nodeError.cause.code) || nodeError.message || chromiumError.message
      throw new Error('Сеть недоступна: ' + reason)
    }
  }

  if (!res.ok) {
    const err = new Error(`HTTP ${res.status} — ${url.slice(0, 120)}`)
    err.status = res.status
    throw err
  }
  return json ? res.json() : res.text()
}

// Запросы с методом и заголовками нужны для авторизованных действий
// (лайки): GET-хелпера выше недостаточно.
async function httpRequest(
  url,
  { method = 'GET', headers = {}, body, timeout = 20000, retries = 0 } = {},
) {
  const finalHeaders = {
    'User-Agent': UA,
    Accept: 'application/json',
    'Accept-Language': 'en-US,en;q=0.9',
    ...headers,
  }

  let res
  try {
    res = await net.fetch(url, {
      method,
      headers: finalHeaders,
      body,
      signal: AbortSignal.timeout(timeout),
    })
  } catch (chromiumError) {
    try {
      res = await fetch(url, {
        method,
        headers: finalHeaders,
        body,
        signal: AbortSignal.timeout(timeout),
      })
    } catch (nodeError) {
      if (retries > 0) {
        return httpRequest(url, { method, headers, body, timeout, retries: retries - 1 })
      }
      const reason =
        (nodeError.cause && nodeError.cause.code) || nodeError.message || chromiumError.message
      throw new Error('Сеть недоступна: ' + reason)
    }
  }

  if (!res.ok) {
    const err = new Error(`HTTP ${res.status} — ${url.slice(0, 120)}`)
    err.status = res.status
    try {
      err.body = (await res.text()).slice(0, 500)
    } catch {}
    throw err
  }

  const text = await res.text()
  if (!text) return null
  try {
    return JSON.parse(text)
  } catch {
    return text
  }
}

/* --------------------------------------------------------------- youtube */

function parseYouTubeDuration(value) {
  const match = String(value || '').match(
    /^P(?:(\d+)D)?T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?$/i,
  )
  if (!match) return 0
  const days = Number(match[1]) || 0
  const hours = Number(match[2]) || 0
  const minutes = Number(match[3]) || 0
  const seconds = Number(match[4]) || 0
  return Math.round((((days * 24 + hours) * 60 + minutes) * 60 + seconds) * 1000)
}

async function youtubeApiGet(url, timeout = 20000) {
  const headers = { 'User-Agent': UA, Accept: 'application/json' }
  let res
  try {
    res = await net.fetch(url, { headers, signal: AbortSignal.timeout(timeout) })
  } catch (chromiumError) {
    try {
      res = await fetch(url, { headers, signal: AbortSignal.timeout(timeout) })
    } catch (nodeError) {
      const reason =
        (nodeError.cause && nodeError.cause.code) ||
        nodeError.message ||
        chromiumError.message
      throw new Error('YouTube недоступен: ' + reason)
    }
  }

  let body = null
  try {
    body = await res.json()
  } catch {}

  if (!res.ok) {
    const details =
      body && body.error && Array.isArray(body.error.errors) ? body.error.errors[0] : null
    const err = new Error((body && body.error && body.error.message) || `HTTP ${res.status}`)
    err.status = res.status
    err.reason = (details && details.reason) || ''
    throw err
  }
  return body || {}
}

function youtubeErrorMessage(err) {
  const reason = String((err && err.reason) || '')
  const status = Number(err && err.status) || 0
  if (reason === 'quotaExceeded' || reason === 'dailyLimitExceeded') {
    return 'квота YouTube API на сегодня исчерпана'
  }
  if (reason === 'keyInvalid' || reason === 'badRequest' || status === 400) {
    return 'проверьте ключ YouTube API'
  }
  if (reason === 'accessNotConfigured') {
    return 'включите YouTube Data API v3 для этого ключа'
  }
  if (status === 403) return 'YouTube API отклонил запрос — проверьте ключ и квоту'
  return (err && err.message) || 'не удалось получить ответ'
}

function mapYouTubeTrack(item, details) {
  const videoId = String((item && item.id && item.id.videoId) || (item && item.id) || '')
  if (!videoId) return null

  const snippet = (details && details.snippet) || (item && item.snippet) || {}
  const content = (details && details.contentDetails) || {}
  const thumbnails = snippet.thumbnails || {}
  const thumb =
    thumbnails.maxres || thumbnails.high || thumbnails.medium || thumbnails.default || {}

  return {
    id: 'yt:' + videoId,
    source: 'youtube',
    videoId,
    title: snippet.title || 'Без названия',
    user: snippet.channelTitle || 'YouTube',
    userId: 0,
    userPermalink: '',
    permalink: 'https://www.youtube.com/watch?v=' + encodeURIComponent(videoId),
    artwork: thumb.url || '',
    duration: parseYouTubeDuration(content.duration),
    plays: 0,
    likes: 0,
    reposts: 0,
    comments: 0,
    genre: '',
    createdAt: snippet.publishedAt || '',
    policy: 'ALLOW',
    streamable: true,
    goPlus: false,
  }
}

async function searchYouTubeApi(query, key, limit = 20) {
  const searchParams = new URLSearchParams({
    part: 'snippet',
    type: 'video',
    maxResults: String(Math.min(Math.max(limit, 1), 25)),
    q: query,
    videoCategoryId: '10',
    videoEmbeddable: 'true',
    key,
    order: 'relevance',
    safeSearch: 'moderate',
  })
  const search = await youtubeApiGet(
    'https://www.googleapis.com/youtube/v3/search?' + searchParams.toString(),
  )

  const items = Array.isArray(search.items) ? search.items : []
  const pairs = items
    .map((item) => ({
      item,
      id: String((item.id && item.id.videoId) || ''),
    }))
    .filter((pair) => pair.id)
  const ids = pairs.map((pair) => pair.id)
  if (!ids.length) return []

  const detailsParams = new URLSearchParams({
    part: 'snippet,contentDetails',
    id: ids.join(','),
    key,
  })
  const details = await youtubeApiGet(
    'https://www.googleapis.com/youtube/v3/videos?' + detailsParams.toString(),
  )
  const byId = new Map(
    (Array.isArray(details.items) ? details.items : []).map((item) => [
      String(item.id),
      item,
    ]),
  )

  return pairs.map((pair) => mapYouTubeTrack(pair.item, byId.get(pair.id))).filter(Boolean)
}

// Извлекаем JSON-объект начиная с позиции start, корректно пропуская строки.
function extractJsonObject(text, start) {
  let depth = 0
  let inString = false
  let escaped = false

  for (let i = start; i < text.length; i++) {
    const char = text[i]
    if (inString) {
      if (escaped) escaped = false
      else if (char === '\\') escaped = true
      else if (char === '"') inString = false
      continue
    }
    if (char === '"') {
      inString = true
      continue
    }
    if (char === '{') depth++
    else if (char === '}') {
      depth--
      if (depth === 0) return text.slice(start, i + 1)
    }
  }

  return ''
}

function extractYouTubeInitialData(html) {
  const marker =
    /(?:var\s+)?(?:window(?:\[["']ytInitialData["']\]|\.ytInitialData)\s*=|ytInitialData\s*=)\s*\{/.exec(
      html,
    )
  if (!marker) return null
  const start = html.indexOf('{', marker.index)
  const json = extractJsonObject(html, start)
  if (!json) return null
  return JSON.parse(json)
}

function youtubeText(value) {
  if (!value) return ''
  if (typeof value === 'string') return value
  if (typeof value.simpleText === 'string') return value.simpleText
  if (Array.isArray(value.runs)) {
    return value.runs.map((run) => (run && run.text) || '').join('')
  }
  return ''
}

function parseYouTubeClock(value) {
  const text = String(value || '').trim()
  if (!text || /live/i.test(text)) return 0

  const match = text.match(/^(\d+):(\d{1,2})(?::(\d{1,2}))?$/)
  if (!match) return 0
  const first = Number(match[1]) || 0
  const second = Number(match[2]) || 0
  const third = Number(match[3]) || 0
  return match[3] != null
    ? ((first * 60 + second) * 60 + third) * 1000
    : (first * 60 + second) * 1000
}

function collectYouTubeVideos(node, out, seen, limit) {
  if (!node || typeof node !== 'object' || out.length >= limit) return

  if (Array.isArray(node)) {
    for (const item of node) {
      if (out.length >= limit) break
      collectYouTubeVideos(item, out, seen, limit)
    }
    return
  }

  if (Object.prototype.hasOwnProperty.call(node, 'videoRenderer')) {
    const renderer = node.videoRenderer
    const videoId = String((renderer && renderer.videoId) || '')
    if (videoId && !renderer.upcomingEventData && !seen.has(videoId)) {
      seen.add(videoId)
      out.push(renderer)
    }
    return
  }

  for (const value of Object.values(node)) {
    if (out.length >= limit) break
    collectYouTubeVideos(value, out, seen, limit)
  }
}

function mapKeylessYouTubeTrack(video) {
  const videoId = String((video && video.videoId) || '')
  if (!videoId) return null

  const owner =
    youtubeText(video.ownerText) ||
    youtubeText(video.longBylineText) ||
    youtubeText(video.shortBylineText) ||
    'YouTube'
  const channelId =
    (video.ownerText &&
      video.ownerText.runs &&
      video.ownerText.runs[0] &&
      video.ownerText.runs[0].navigationEndpoint &&
      video.ownerText.runs[0].navigationEndpoint.browseEndpoint &&
      video.ownerText.runs[0].navigationEndpoint.browseEndpoint.browseId) ||
    ''
  const thumbnails = (video.thumbnail && video.thumbnail.thumbnails) || []
  const thumb = thumbnails.length ? thumbnails[thumbnails.length - 1].url : ''
  const lengthText =
    (video.lengthText && video.lengthText.simpleText) ||
    (video.lengthText &&
      video.lengthText.accessibility &&
      video.lengthText.accessibility.accessibilityData &&
      video.lengthText.accessibility.accessibilityData.label) ||
    ''
  const overlayTime = (video.thumbnailOverlays || []).find(
    (item) => item && item.thumbnailOverlayTimeStatusRenderer,
  )
  const overlayText = overlayTime
    ? youtubeText(overlayTime.thumbnailOverlayTimeStatusRenderer.text)
    : ''

  return {
    id: 'yt:' + videoId,
    source: 'youtube',
    videoId,
    title: youtubeText(video.title) || 'Без названия',
    user: owner,
    userId: 0,
    userPermalink: channelId ? 'https://www.youtube.com/channel/' + channelId : '',
    permalink: 'https://www.youtube.com/watch?v=' + encodeURIComponent(videoId),
    artwork: thumb || 'https://i.ytimg.com/vi/' + videoId + '/hqdefault.jpg',
    duration: parseYouTubeClock(lengthText || overlayText),
    plays: 0,
    likes: 0,
    reposts: 0,
    comments: 0,
    genre: '',
    createdAt: youtubeText(video.publishedTimeText),
    policy: 'ALLOW',
    streamable: true,
    goPlus: false,
  }
}

async function searchYouTubeKeyless(query, limit = 20) {
  const url =
    'https://www.youtube.com/results?search_query=' +
    encodeURIComponent(query) +
    '&hl=en&sp=EgIQAQ%3D%3D'
  const headers = {
    'User-Agent': UA,
    'Accept-Language': 'en-US,en;q=0.9',
    Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
  }

  let res
  try {
    res = await net.fetch(url, { headers, signal: AbortSignal.timeout(20000) })
  } catch (chromiumError) {
    try {
      res = await fetch(url, { headers, signal: AbortSignal.timeout(20000) })
    } catch (nodeError) {
      const reason =
        (nodeError.cause && nodeError.cause.code) ||
        nodeError.message ||
        chromiumError.message
      throw new Error('YouTube недоступен: ' + reason)
    }
  }

  if (!res.ok) throw new Error('YouTube вернул HTTP ' + res.status)
  const html = await res.text()
  const data = extractYouTubeInitialData(html)
  if (!data) throw new Error('не удалось разобрать страницу поиска YouTube')

  const videos = []
  collectYouTubeVideos(data, videos, new Set(), Math.min(Math.max(limit, 1), 25))
  return videos.map(mapKeylessYouTubeTrack).filter(Boolean)
}

async function searchYouTube(query, apiKey, limit = 20) {
  const key = String(apiKey || '').trim()

  if (key) {
    try {
      const tracks = await searchYouTubeApi(query, key, limit)
      return {
        configured: true,
        available: true,
        mode: 'api',
        tracks,
        error: '',
        warning: '',
      }
    } catch (err) {
      const apiError = youtubeErrorMessage(err)
      try {
        const tracks = await searchYouTubeKeyless(query, limit)
        return {
          configured: true,
          available: true,
          mode: 'keyless',
          tracks,
          error: '',
          warning: apiError,
        }
      } catch {
        return {
          configured: true,
          available: false,
          mode: 'api',
          tracks: [],
          error: apiError,
          warning: '',
        }
      }
    }
  }

  try {
    const tracks = await searchYouTubeKeyless(query, limit)
    return {
      configured: false,
      available: true,
      mode: 'keyless',
      tracks,
      error: '',
      warning: '',
    }
  } catch (err) {
    return {
      configured: false,
      available: false,
      mode: 'keyless',
      tracks: [],
      error: 'встроенный поиск YouTube недоступен: ' + ((err && err.message) || 'ошибка'),
      warning: '',
    }
  }
}

// YouTube IFrame API не запускается со страницы file:// (ошибка 153),
// поэтому отдаём крошечную страницу-мост с локального HTTP-сервера.
const YOUTUBE_BRIDGE_HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>YouTube bridge</title>
<style>html,body{margin:0;height:100%;background:#000;overflow:hidden}#player{width:100%;height:100%}</style>
</head>
<body>
<div id="player"></div>
<script>
(function () {
  var params = new URLSearchParams(location.search);
  var token = params.get('token') || '';
  var startMuted = params.get('mute') === '1';
  var player = null;
  var ready = false;
  var pending = [];
  var lastPost = 0;
  var currentVideoId = '';
  var poll = 0;
  var apiTimer = setTimeout(function () {
    if (!window.YT || !window.YT.Player) {
      if (bootPoll) {
        clearInterval(bootPoll);
        bootPoll = 0;
      }
      send('yt:event', { event: 'error', errorCode: 'api' });
    }
  }, 12000);

  function send(type, data) {
    try {
      window.parent.postMessage(
        Object.assign({ type: type, token: token }, data || {}),
        '*'
      );
    } catch (e) {}
  }

  function postState(force) {
    if (!ready || !player || typeof player.getCurrentTime !== 'function') return;
    var now = Date.now();
    if (!force && now - lastPost < 450) return;
    lastPost = now;
    var duration = 0;
    var current = 0;
    var playerState = -1;
    var muted = false;
    try { duration = player.getDuration() * 1000 || 0; } catch (e) {}
    try { current = player.getCurrentTime() * 1000 || 0; } catch (e) {}
    try { playerState = player.getPlayerState(); } catch (e) {}
    try { muted = player.isMuted(); } catch (e) {}
    send('yt:event', {
      event: 'time',
      videoId: currentVideoId,
      current: current,
      duration: duration,
      state: playerState,
      muted: muted
    });
  }

  function disableCaptions() {
    if (!player) return;
    try { player.setOption('captions', 'track', {}); } catch (e) {}
  }

  function apply(command) {
    if (!ready || !player) {
      pending.push(command);
      return;
    }
    if (command.action === 'load') {
      pending = [];
      currentVideoId = String(command.videoId || '');
      try {
        if (command.autoplay === false) {
          player.cueVideoById({
            videoId: command.videoId,
            startSeconds: Number(command.start) || 0
          });
        } else {
          player.loadVideoById({
            videoId: command.videoId,
            startSeconds: Number(command.start) || 0
          });
        }
        setTimeout(disableCaptions, 350);
      } catch (e) {
        send('yt:event', { event: 'error', errorCode: -1 });
      }
    } else if (command.action === 'play') {
      try { player.playVideo(); } catch (e) {}
    } else if (command.action === 'pause') {
      try { player.pauseVideo(); } catch (e) {}
    } else if (command.action === 'seek') {
      try {
        player.seekTo(Number(command.seconds) || 0, true);
        postState(true);
      } catch (e) {}
    } else if (command.action === 'volume') {
      try {
        player.setVolume(Math.max(0, Math.min(100, Number(command.volume) || 0)));
      } catch (e) {}
    } else if (command.action === 'mute') {
      try { player.mute(); } catch (e) {}
    } else if (command.action === 'unmute') {
      try { player.unMute(); } catch (e) {}
    } else if (command.action === 'stop') {
      try { player.stopVideo(); } catch (e) {}
    }
  }

  window.addEventListener('message', function (event) {
    if (event.source !== window.parent) return;
    var data = event.data;
    if (!data || data.type !== 'yt:command' || data.token !== token) return;
    apply(data);
  });

  function initPlayer() {
    if (player) return;
    clearTimeout(apiTimer);
    if (bootPoll) {
      clearInterval(bootPoll);
      bootPoll = 0;
    }
    player = new YT.Player('player', {
      width: '100%',
      height: '100%',
      playerVars: {
        autoplay: 0,
        cc_load_policy: 0,
        controls: 0,
        disablekb: 1,
        enablejsapi: 1,
        fs: 0,
        iv_load_policy: 3,
        modestbranding: 1,
        mute: startMuted ? 1 : 0,
        playsinline: 1,
        rel: 0,
        origin: location.origin
      },
      events: {
        onReady: function () {
          ready = true;
          if (startMuted) {
            try { player.mute(); } catch (e) {}
          }
          disableCaptions();
          send('yt:event', { event: 'ready' });
          var queued = pending;
          pending = [];
          for (var i = 0; i < queued.length; i++) apply(queued[i]);
          if (!poll) poll = setInterval(function () { disableCaptions(); postState(false); }, 500);
        },
        onStateChange: function (event) {
          disableCaptions();
          send('yt:event', {
            event: 'state',
            videoId: currentVideoId,
            state: event.data
          });
          postState(true);
        },
        onError: function (event) {
          send('yt:event', {
            event: 'error',
            videoId: currentVideoId,
            errorCode: event.data
          });
        }
      }
    });
  }

  var bootPoll = setInterval(function () {
    if (!window.YT || !window.YT.Player) return;
    initPlayer();
  }, 250);

  window.onYouTubeIframeAPIReady = initPlayer;

  send('yt:event', { event: 'bridge' });
})();
</script>
<script src="https://www.youtube.com/iframe_api"></script>
</body>
</html>`

let youtubeBridge = null
let youtubeBridgePromise = null

function ensureYoutubeBridge() {
  if (youtubeBridge) return Promise.resolve(youtubeBridge)
  if (youtubeBridgePromise) return youtubeBridgePromise

  youtubeBridgePromise = new Promise((resolve, reject) => {
    const token = crypto.randomBytes(24).toString('hex')
    const server = http.createServer((req, res) => {
      let url
      try {
        url = new URL(req.url || '/', 'http://127.0.0.1')
      } catch {
        res.writeHead(400)
        res.end()
        return
      }

      if (url.pathname === '/favicon.ico') {
        res.writeHead(204)
        res.end()
        return
      }

      if (url.pathname !== '/player.html' || url.searchParams.get('token') !== token) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
        res.end('Not found')
        return
      }

      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      })
      res.end(YOUTUBE_BRIDGE_HTML)
    })

    server.on('error', (err) => {
      youtubeBridgePromise = null
      reject(err)
    })

    server.listen(0, '127.0.0.1', () => {
      const address = server.address()
      const port = address && address.port
      youtubeBridge = {
        server,
        token,
        url: 'http://127.0.0.1:' + port + '/player.html?token=' + token,
      }
      youtubeBridgePromise = null
      resolve(youtubeBridge)
    })
  })

  return youtubeBridgePromise
}

function closeYoutubeBridge() {
  if (!youtubeBridge) return
  try {
    youtubeBridge.server.close()
  } catch {}
  youtubeBridge = null
}

/* ---------------------------------------------------------------- lyrics */

const LRCLIB_API = 'https://lrclib.net/api'

function escapeRegex(value) {
  return String(value || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function lyricsKey(value) {
  return String(value || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

const LYRICS_BRACKETS_RE = /[\(\[\{][^\)\]\}]*[\)\]\}]/g
const LYRICS_URL_RE = /(?:https?:\/\/|www\.)\S+/gi
const LYRICS_FEAT_RE = /\s+(?:feat(?:uring)?|ft)\.?\s+.*$/i
const LYRICS_PROD_RE = /\s+(?:prod(?:uced)?\.?(?:\s+by)?|beat\s+by)\s+.*$/i
const LYRICS_NOISE_RE =
  /\b(?:official(?:\s+(?:audio|video|music\s+video|lyric\s+video|visuali[sz]er))?|audio|video|music\s+video|lyric\s+video|lyrics?|visuali[sz]er|premiere|exclusive|free\s+download|out\s+now|new\s+(?:song|single)|hq|hd|4k|8d\s+audio|bass\s+boosted|boosted|slowed(?:\s*\+\s*reverb)?|reverb|sped\s+up|speed\s+up|nightcore|clean|explicit|radio\s+edit|instrumental|karaoke)\b/gi
const LYRICS_VERSION_RE =
  /\b(?:remix|rmx|bootleg|flip|mashup|edit|cover|live|acoustic|extended\s+mix|club\s+mix|original\s+mix)\b/gi

function normalizeLyricsText(value) {
  return String(value || '')
    .normalize('NFKC')
    .replace(/\u00a0/g, ' ')
    .replace(/[“”„«»]/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
}

function stripLyricsBrackets(value) {
  return normalizeLyricsText(String(value || '').replace(LYRICS_BRACKETS_RE, ' '))
}

// Оставляет содержимое скобок, чтобы поймать версию трека (Remix, Live, Cover),
// когда оригинальная запись в LRCLIB не нашлась.
function unwrapLyricsBrackets(value) {
  return normalizeLyricsText(
    String(value || '')
      .replace(/[\(\[\{]/g, ' ')
      .replace(/[\)\]\}]/g, ' '),
  )
}

function stripLyricsNoise(value, { keepVersions = false } = {}) {
  let result = stripLyricsBrackets(value)
  result = result.replace(LYRICS_URL_RE, ' ')
  result = result.replace(/[@#]\S+/g, ' ')
  result = result.replace(LYRICS_FEAT_RE, ' ')
  result = result.replace(LYRICS_PROD_RE, ' ')
  result = result.replace(LYRICS_NOISE_RE, ' ')
  if (!keepVersions) result = result.replace(LYRICS_VERSION_RE, ' ')
  result = result.replace(/\s*[-–—]\s*(?:official|audio|video|lyrics?|visuali[sz]er)\s*$/i, ' ')
  result = result.replace(/\s*[\(\[]\s*[\)\]]/g, ' ')
  result = result.replace(/^[\s\-–—:|,]+|[\s\-–—:|,]+$/g, ' ')
  result = result.replace(/^[\s/\\]+|[\s/\\]+$/g, ' ')
  result = result.replace(/\s{2,}/g, ' ').trim()
  return result
}

function splitArtistFromTitle(title, artist) {
  const raw = normalizeLyricsText(title)
  const empty = { title: '', artist: '', altTitle: '', altArtist: '' }
  const match = raw.match(/^(.{1,90}?)\s+([-–—:|])\s+(.{1,140})$/)
  if (!match) return empty

  const left = match[1].trim()
  const separator = match[2]
  const right = match[3].trim()
  const leftKey = lyricsKey(left)
  const rightKey = lyricsKey(right)
  const artistKey = lyricsKey(artist)

  if (artistKey && (leftKey === artistKey || leftKey.includes(artistKey) || artistKey.includes(leftKey))) {
    return { ...empty, title: right }
  }
  if (artistKey && (rightKey === artistKey || rightKey.includes(artistKey) || artistKey.includes(rightKey))) {
    return { ...empty, title: left }
  }
  // Двоеточие часто встречается в обычных названиях («Love: Part 2»),
  // поэтому делим по нему только при явном совпадении исполнителя выше.
  if (separator !== ':' && left.split(/\s+/).length <= 6 && right.split(/\s+/).length <= 20) {
    // SoundCloud не всегда следует формату «Artist - Track»: бывает и
    // «Track - Artist». Оставляем обе трактовки, чтобы не потерять текст.
    return { title: right, artist: left, altTitle: left, altArtist: right }
  }
  return empty
}

function lyricsTitleVariants(title, artist) {
  const raw = normalizeLyricsText(title)
  const split = splitArtistFromTitle(raw, artist)
  const variants = []
  const add = (value) => {
    const clean = normalizeLyricsText(value)
    if (!clean) return
    const key = lyricsKey(clean)
    if (!key) return
    if (!variants.some((item) => lyricsKey(item) === key)) variants.push(clean)
  }

  const noBrackets = stripLyricsBrackets(raw)
  const primaryWhole = stripLyricsNoise(noBrackets)
  const primary = stripLyricsNoise(split.title || noBrackets)
  const altPrimary = split.altTitle ? stripLyricsNoise(split.altTitle) : ''

  // В неоднозначном «A - B» первой пробуем сторону, которая похожа на трек:
  // для «Track - Artist» это левая часть, для «Artist - Track» — правая.
  if (altPrimary) add(altPrimary)
  add(primary)
  add(primaryWhole)
  add(noBrackets)
  add(raw)
  if (split.title) add(split.title)
  if (split.altTitle) {
    add(stripLyricsBrackets(split.altTitle))
    add(stripLyricsNoise(split.altTitle, { keepVersions: true }))
    add(split.altTitle)
  }
  add(stripLyricsNoise(unwrapLyricsBrackets(split.title || raw), { keepVersions: true }))
  if (split.altTitle) {
    add(stripLyricsNoise(unwrapLyricsBrackets(split.altTitle), { keepVersions: true }))
  }
  if (!split.title) add(primaryWhole.split(/\s+[-–—]\s+/)[0])

  if (artist) {
    const prefix = new RegExp('^' + escapeRegex(artist) + '\\s*[-–—:|]\\s*', 'i')
    add(stripLyricsNoise(raw.replace(prefix, '')))
    add(noBrackets.replace(prefix, ''))
  }

  return variants.slice(0, 10)
}

function lyricsArtistVariants(artist, splitArtist, splitAltArtist) {
  const raw = normalizeLyricsText(artist)
  const variants = []
  const add = (value) => {
    const clean = stripLyricsNoise(value, { keepVersions: true })
    if (!clean) return
    const key = lyricsKey(clean)
    if (!key) return
    if (!variants.some((item) => lyricsKey(item) === key)) variants.push(clean)
  }

  add(raw)
  add(stripLyricsBrackets(raw))
  add(raw.replace(LYRICS_FEAT_RE, ' '))
  if (splitArtist) add(splitArtist)
  if (splitAltArtist) add(splitAltArtist)

  const first = raw.split(/\s*(?:,|&|\band\b|\bx\b|\bvs\.?\b)\s*/i)[0]
  add(first)
  add(stripLyricsBrackets(raw).split(/\s*(?:,|&|\band\b|\bx\b|\bvs\.?\b)\s*/i)[0])

  return variants.slice(0, 8)
}

function lyricsBigrams(value) {
  const compact = lyricsKey(value).replace(/ /g, '')
  const grams = new Map()
  if (compact.length < 2) return grams
  for (let i = 0; i < compact.length - 1; i++) {
    const gram = compact.slice(i, i + 2)
    grams.set(gram, (grams.get(gram) || 0) + 1)
  }
  return grams
}

// Коэффициент схожести 0..1: точное совпадение, вхождение, совпадение слов
// и символьных биграмм. Нужен, чтобы «Love» не считалось совпадением с
// «Love Story», но «Red Lipstick + 2 Lines» находило оригинал.
function lyricsSimilarity(left, right) {
  const a = lyricsKey(left)
  const b = lyricsKey(right)
  if (!a || !b) return 0
  if (a === b) return 1

  const aTokens = a.split(' ').filter((token) => token.length > 1)
  const bTokens = b.split(' ').filter((token) => token.length > 1)
  const bSet = new Set(bTokens)
  let common = 0
  for (const token of aTokens) if (bSet.has(token)) common += 1

  const diceTokens =
    aTokens.length && bTokens.length
      ? (2 * common) / (aTokens.length + bTokens.length)
      : 0

  const ga = lyricsBigrams(a)
  const gb = lyricsBigrams(b)
  let totalA = 0
  let totalB = 0
  let commonGrams = 0
  for (const count of ga.values()) totalA += count
  for (const count of gb.values()) totalB += count
  for (const [gram, count] of ga) commonGrams += Math.min(count, gb.get(gram) || 0)
  const diceGrams = totalA && totalB ? (2 * commonGrams) / (totalA + totalB) : 0

  let score = Math.max(diceTokens * 0.9, diceGrams)

  // Вхождение даёт бонус только для содержательных названий из 2+ слов.
  if ((a.includes(b) || b.includes(a)) && Math.min(aTokens.length, bTokens.length) >= 2) {
    const shorter = Math.min(a.length, b.length)
    if (shorter >= 6) {
      score = Math.max(score, 0.78 + 0.15 * (shorter / Math.max(a.length, b.length)))
    }
  }

  return Math.min(1, score)
}

function cleanLyricsArtist(value) {
  return normalizeLyricsText(value)
    .replace(/\s*-\s*topic\s*$/i, ' ')
    .replace(/\s*\bvevo\b\s*$/i, ' ')
    .replace(/\s*\bofficial\b\s*$/i, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

// Последний таймкод в syncedLyrics. Нужен, чтобы отсеять записи, где
// метаданные совпали, а сам текст взят от полной версии/другого трека.
function lastLyricsTimestamp(raw) {
  let last = 0
  const re = /\[(\d{1,3}):(\d{1,2})(?:[.:](\d{1,3}))?\]/g
  let match
  while ((match = re.exec(String(raw || '')))) {
    const minutes = Number(match[1]) || 0
    const seconds = Number(match[2]) || 0
    if (seconds > 59) continue
    last = Math.max(last, minutes * 60 + seconds)
  }
  return last
}

function scoreLyricsRecord(item, titleVariants, artistVariants, duration) {
  if (!item || typeof item !== 'object') return null

  const itemTitle = normalizeLyricsText(item.trackName || item.name)
  if (!itemTitle) return null

  let titleScore = 0
  let titleTokens = 0
  for (const variant of titleVariants) {
    const score = lyricsSimilarity(itemTitle, variant)
    if (score > titleScore) {
      titleScore = score
      titleTokens = Math.min(
        lyricsKey(itemTitle).split(' ').filter((token) => token.length > 1).length,
        lyricsKey(variant).split(' ').filter((token) => token.length > 1).length,
      )
    }
  }

  let artistScore = 0
  if (artistVariants.length) {
    const itemArtist = cleanLyricsArtist(item.artistName)
    for (const variant of artistVariants) {
      artistScore = Math.max(
        artistScore,
        lyricsSimilarity(itemArtist, cleanLyricsArtist(variant)),
      )
    }
  } else {
    // Исполнитель неизвестен — не наказываем за это, но название всё равно
    // должно быть точным.
    artistScore = 1
  }

  const wantedDuration = Number(duration) || 0
  const actualDuration = Number(item.duration) || 0
  const durationDiff =
    wantedDuration && actualDuration ? Math.abs(wantedDuration - actualDuration) : 0

  // Жёсткое правило: расхождение больше ±5 секунд — это другая версия
  // (slowed/sped up/ремикс) либо другая песня. Тайминги гарантированно
  // разъедутся, поэтому такой вариант не берём.
  if (wantedDuration && actualDuration && durationDiff > 5) return null

  // В LRCLIB встречаются записи с верной длительностью, но текстом от
  // полной версии. Если последняя строка выходит далеко за пределы трека,
  // караоке всё равно не сойдётся.
  if (wantedDuration && item.syncedLyrics) {
    if (lastLyricsTimestamp(item.syncedLyrics) > wantedDuration + 15) return null
  }

  // Название должно реально совпадать. Небольшая поблажка возможна только
  // при почти идеальном исполнителе и длительности.
  if (titleScore < 0.62) {
    const closeEnough =
      titleScore >= 0.52 &&
      titleTokens >= 2 &&
      artistScore >= 0.8 &&
      wantedDuration &&
      actualDuration &&
      durationDiff <= 2
    if (!closeEnough) return null
  }

  // Если исполнитель известен, он обязан совпасть. Чужой текст лучше не
  // показывать вовсе.
  if (artistVariants.length && artistScore < 0.45) return null

  let durationScore = 0
  if (wantedDuration && actualDuration) {
    if (durationDiff <= 1) durationScore = 18
    else if (durationDiff <= 3) durationScore = 12
    else durationScore = 6
  }

  let score = titleScore * 70 + artistScore * 24 + durationScore
  if (item.syncedLyrics) score += 8
  if (item.instrumental) score -= 90

  return {
    score,
    artistScore: Math.round(artistScore * 100),
    titleScore: Math.round(titleScore * 100),
    durationScore,
    durationDiff,
  }
}

async function lrclibFetch(pathname, params = {}, deadline = 0) {
  const url = new URL(LRCLIB_API + pathname)
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') continue
    url.searchParams.set(key, String(value))
  }

  const headers = {
    'User-Agent': `SoundCloudMod/${app.getVersion()} (Electron desktop player)`,
    Accept: 'application/json',
  }

  // Первый запрос через Chromium-стек иногда «просыпается» больше десяти секунд.
  // Node-fetch отвечает сразу; при ошибке прокси/сети остаётся запасной путь.
  // Если задан общий дедлайн поиска, не выходим за его рамки.
  const budget = deadline ? Math.max(1200, deadline - Date.now()) : 7000
  let res
  try {
    res = await fetch(url, {
      headers,
      signal: AbortSignal.timeout(Math.min(7000, budget)),
    })
  } catch (err) {
    if (err && err.status) throw err
    if (deadline && Date.now() >= deadline) throw err
    const fallbackBudget = deadline
      ? Math.max(1500, Math.min(12000, deadline - Date.now()))
      : 12000
    return httpRequest(url.toString(), { headers, timeout: fallbackBudget })
  }

  if (!res.ok) {
    const err = new Error(`HTTP ${res.status} — ${url.toString().slice(0, 120)}`)
    err.status = res.status
    throw err
  }

  const text = await res.text()
  if (!text) return null
  try {
    return JSON.parse(text)
  } catch {
    return text
  }
}

function mapLyricsRecord(data) {
  return {
    found: true,
    source: 'LRCLIB',
    id: data.id || null,
    trackName: data.trackName || data.name || '',
    artistName: data.artistName || '',
    duration: Number(data.duration) || 0,
    instrumental: Boolean(data.instrumental),
    syncedLyrics: String(data.syncedLyrics || ''),
    plainLyrics: String(data.plainLyrics || ''),
  }
}

function buildLyricsQueries(titleVariants, artistVariants, versionTitle) {
  const queries = []
  const add = (value) => {
    const clean = normalizeLyricsText(value)
    const key = lyricsKey(clean)
    if (!key) return
    if (!queries.some((item) => lyricsKey(item) === key)) queries.push(clean)
  }

  const title = titleVariants[0] || ''
  const artist = artistVariants[0] || ''
  if (title && artist) {
    add(`${artist} ${title}`)
    add(`${title} ${artist}`)
  }
  if (title) add(title)
  for (const variant of titleVariants.slice(1, 3)) {
    if (!variant) continue
    add(variant)
    if (artist) add(`${artist} ${variant}`)
  }
  // Версия (Remix/Live/Cover) — только запасной вариант, когда оригинал не нашёлся.
  if (artist && versionTitle) add(`${artist} ${versionTitle}`)

  return queries.slice(0, 8)
}

function buildLyricsVersionQueries(artistVariants, versionTitle) {
  const queries = []
  const add = (value) => {
    const clean = normalizeLyricsText(value)
    const key = lyricsKey(clean)
    if (!key) return
    if (!queries.some((item) => lyricsKey(item) === key)) queries.push(clean)
  }

  const artist = artistVariants[0] || ''
  if (artist && versionTitle) {
    add(`${artist} ${versionTitle}`)
    add(`${versionTitle} ${artist}`)
  }
  add(versionTitle)
  return queries.slice(0, 4)
}

async function findLyrics(title, artist, duration) {
  const cacheKey = [lyricsKey(title), lyricsKey(artist), Number(duration) || 0].join('\u0001')
  const cached = cachedValue(lyricsResultCache, cacheKey)
  if (cached) return cached

  const result = await findLyricsUncached(title, artist, duration)
  return storeCached(lyricsResultCache, cacheKey, result, LYRICS_RESULT_TTL, 120)
}

async function findLyricsUncached(title, artist, duration) {
  const split = splitArtistFromTitle(title, artist)
  const titleVariants = lyricsTitleVariants(title, artist)
  const artistVariants = lyricsArtistVariants(artist, split.artist, split.altArtist)
  const versionSources = []
  if (split.title) versionSources.push(split.title)
  if (split.altTitle) versionSources.push(split.altTitle)
  if (!versionSources.length) versionSources.push(title)
  const versionTitles = []
  for (const source of versionSources) {
    const clean = stripLyricsNoise(unwrapLyricsBrackets(source), { keepVersions: true })
    const key = lyricsKey(clean)
    if (!key) continue
    if (!versionTitles.some((item) => lyricsKey(item) === key)) versionTitles.push(clean)
  }
  if (!titleVariants.length) return { found: false, instrumental: false }

  let networkError = null
  let instrumental = false
  let sawResponse = false

  // Общий бюджет поиска. LRCLIB иногда отвечает очень медленно, а
  // пользователь не должен ждать минутами: лучше быстро показать «не найден»
  // и дать возможность вставить текст вручную.
  const deadline = Date.now() + 20000
  const outOfTime = () => Date.now() >= deadline

  const primaryPairs = []
  const versionPairs = []
  const addPair = (list, trackName, artistName) => {
    if (!trackName || !artistName) return
    const key = lyricsKey(trackName) + '\u0001' + lyricsKey(artistName)
    if (list.some((item) => item.key === key)) return
    list.push({ trackName, artistName, key })
  }

  // Первые два варианта названия и три варианта исполнителя покрывают
  // как «Artist - Track», так и «Track - Artist» без лишних запросов.
  for (let i = 0; i < Math.min(2, titleVariants.length); i++) {
    for (let j = 0; j < Math.min(3, artistVariants.length); j++) {
      addPair(primaryPairs, titleVariants[i], artistVariants[j])
    }
  }
  for (const versionTitle of versionTitles) {
    if (lyricsKey(versionTitle) === lyricsKey(titleVariants[0])) continue
    addPair(versionPairs, versionTitle, artistVariants[0])
    addPair(versionPairs, versionTitle, artistVariants[1])
    addPair(versionPairs, versionTitle, artistVariants[2])
  }

  const tryExact = async (pairs) => {
    for (const pair of pairs.slice(0, 6)) {
      if (outOfTime()) return null
      const attempts = []
      if (duration) {
        attempts.push({
          track_name: pair.trackName,
          artist_name: pair.artistName,
          duration,
        })
      }
      attempts.push({ track_name: pair.trackName, artist_name: pair.artistName })

      for (const params of attempts) {
        if (outOfTime()) return null
        try {
          const data = await lrclibFetch('/get', params, deadline)
          sawResponse = true
          if (!data || typeof data !== 'object') continue
          if (!data.syncedLyrics && !data.plainLyrics) continue

          const scored = scoreLyricsRecord(data, titleVariants, artistVariants, duration)
          if (!scored) continue
          if (data.instrumental) instrumental = true
          return data
        } catch (err) {
          if (err.status === 404) sawResponse = true
          else networkError = err
        }
      }
    }
    return null
  }

  // 1. Точный поиск по очищенному названию/исполнителю/длительности.
  // Версию (Remix/Live/Cover) сюда не подмешиваем: сначала ищем оригинал.
  const exact = await tryExact(primaryPairs)
  if (exact) return mapLyricsRecord(exact)

  // 2. Нечёткий поиск: SoundCloud часто добавляет к названию feat./remix/скобки.
  let best = null
  let bestWeight = 0
  let bestDiff = Infinity
  const consider = (item) => {
    if (!item || typeof item !== 'object') return
    if (!item.syncedLyrics && !item.plainLyrics) return

    const scored = scoreLyricsRecord(item, titleVariants, artistVariants, duration)
    if (!scored || scored.score < 55) return

    if (item.instrumental) {
      instrumental = true
      return
    }

    // Синхронизированный текст важнее: он даёт караоке-подсветку.
    const weight = scored.score + (item.syncedLyrics ? 10 : 0)

    if (
      !best ||
      weight > bestWeight ||
      (weight === bestWeight && scored.durationDiff < bestDiff)
    ) {
      best = item
      bestWeight = weight
      bestDiff = scored.durationDiff
    }
  }

  const searched = new Set()
  const search = async (queries) => {
    for (const query of queries) {
      if (outOfTime()) break
      const queryKey = lyricsKey(query)
      if (!queryKey || searched.has(queryKey)) continue
      searched.add(queryKey)

      let list
      try {
        // /api/search?q=... ищет и по названию, и по исполнителю; часто находит
        // трек даже когда SoundCloud-название забито рекламными приставками.
        list = await lrclibFetch('/search', { q: query }, deadline)
        sawResponse = true
      } catch (err) {
        if (err.status === 404) sawResponse = true
        else networkError = err
        continue
      }
      if (!Array.isArray(list)) continue
      for (const item of list) consider(item)
    }
  }

  await search(buildLyricsQueries(titleVariants, artistVariants, ''))
  if (best) return mapLyricsRecord(best)

  if (primaryPairs[0] && !outOfTime()) {
    try {
      const list = await lrclibFetch(
        '/search',
        {
          track_name: primaryPairs[0].trackName,
          artist_name: primaryPairs[0].artistName,
        },
        deadline,
      )
      sawResponse = true
      if (Array.isArray(list)) for (const item of list) consider(item)
    } catch (err) {
      if (err.status === 404) sawResponse = true
      else networkError = err
    }
  }

  if (best) return mapLyricsRecord(best)

  // 3. Оригинала нет — только теперь пробуем версию из скобок/названия.
  const versionExact = await tryExact(versionPairs)
  if (versionExact) return mapLyricsRecord(versionExact)

  const versionQueries = []
  for (const versionTitle of versionTitles) {
    if (lyricsKey(versionTitle) === lyricsKey(titleVariants[0])) continue
    versionQueries.push(...buildLyricsVersionQueries(artistVariants, versionTitle))
  }
  if (versionQueries.length) await search(versionQueries)

  if (best) return mapLyricsRecord(best)
  // Если хотя бы часть запросов дошла до LRCLIB, считаем, что текста нет.
  // Ошибку показываем только когда сеть не ответила вообще.
  if (networkError && !sawResponse) throw networkError
  return { found: false, instrumental }
}

const CLIENT_ID_PATTERNS = [
  /client_id\s*[:=]\s*["']([a-zA-Z0-9]{32})["']/,
  /"client_id"\s*:\s*"([a-zA-Z0-9]{32})"/,
  /"clientId"\s*:\s*"([a-zA-Z0-9]{32})"/,
  /[?&]client_id=([a-zA-Z0-9]{32})/,
]

function findClientId(text) {
  if (!text) return null
  for (const re of CLIENT_ID_PATTERNS) {
    const match = text.match(re)
    if (match) return match[1]
  }
  return null
}

async function scrapeClientId() {
  // Основной сайт может быть недоступен (в РФ soundcloud.com часто
  // отваливается по таймауту), а мобильная версия отдаёт тот же clientId
  // в __NEXT_DATA__. Поэтому пробуем несколько страниц по очереди.
  const pages = [
    { url: 'https://m.soundcloud.com/', timeout: 10000, retries: 1 },
    { url: 'https://soundcloud.com/', timeout: 5000, retries: 0 },
  ]

  let lastError = null

  for (const page of pages) {
    let html = ''
    try {
      html = await httpGet(page.url, {
        json: false,
        timeout: page.timeout,
        retries: page.retries,
      })
    } catch (error) {
      lastError = error
      continue
    }

    const direct = findClientId(html)
    if (direct) return direct

    const scripts = Array.from(html.matchAll(/<script[^>]+src="([^"]+\.js)"/g))
      .map((m) => m[1])
      .filter((src) => /sndcdn\.com/.test(src))

    // client_id живёт в JS-бандлах, свежие обычно в конце списка
    for (const src of scripts.slice(-10).reverse()) {
      try {
        const js = await httpGet(src, { json: false, timeout: 8000, retries: 0 })
        const id = findClientId(js)
        if (id) return id
      } catch {}
    }
  }

  throw new Error(
    'Не удалось получить client_id автоматически' +
      (lastError && lastError.message ? `: ${lastError.message}` : ''),
  )
}

async function getClientId(force = false) {
  if (!force && clientIdCache) return clientIdCache
  // Несколько параллельных запросов не должны запускать несколько скрейпов.
  if (clientIdPromise) return clientIdPromise

  clientIdPromise = (async () => {
    clientIdCache = ''
    const id = await scrapeClientId()
    clientIdCache = id
    return id
  })()

  try {
    return await clientIdPromise
  } finally {
    clientIdPromise = null
  }
}

async function apiGet(pathOrUrl, retried = false) {
  const base = /^https?:\/\//i.test(pathOrUrl) ? pathOrUrl : API + pathOrUrl
  const cid = await getClientId()
  const url = withParam(base, 'client_id', cid)
  try {
    return await httpGet(url)
  } catch (err) {
    if (!retried && (err.status === 401 || err.status === 403)) {
      clientIdCache = ''
      return apiGet(pathOrUrl, true)
    }
    throw err
  }
}

/* -------------------------------------------------------------- soundcloud */

function cdnImage(raw, size = 't500x500') {
  let url = String(raw || '')
  if (!url) return ''
  if (size) url = url.replace('-large.', `-${size}.`)
  // i1-i4.sndcdn.com отдают одни и те же файлы, но в некоторых сетях
  // они блокируются по SNI. Проксируем через локальный медиа-сервер.
  url = url.replace(/\/\/i[1-4]\.sndcdn\.com\//, '//i2.sndcdn.com/')
  return proxyMediaUrl(url)
}

function artworkOf(track) {
  const raw = track.artwork_url || (track.user && track.user.avatar_url) || ''
  return cdnImage(raw)
}

function mapTrack(track) {
  if (!track || !track.id) return null

  const transcodings = (track.media && track.media.transcodings) || []
  const encryptedOnly =
    transcodings.length > 0 &&
    transcodings.every((item) =>
      /encrypted/i.test(String(item.format && item.format.protocol)),
    )

  return {
    id: track.id,
    source: 'soundcloud',
    title: track.title || 'Без названия',
    user: (track.user && track.user.username) || 'Неизвестный автор',
    userId: (track.user && track.user.id) || track.user_id || 0,
    userPermalink: (track.user && track.user.permalink_url) || '',
    permalink: track.permalink_url || '',
    artwork: artworkOf(track),
    duration: track.duration || 0,
    plays: track.playback_count || 0,
    likes: track.likes_count || 0,
    reposts: track.reposts_count || 0,
    comments: track.comment_count || 0,
    genre: track.genre || '',
    createdAt: track.created_at || track.display_date || '',
    policy: track.policy || 'ALLOW',
    streamable: track.streamable !== false,
    goPlus: track.policy === 'BLOCK' || encryptedOnly,
  }
}

function mapPlaylist(playlist) {
  if (!playlist || !playlist.id) return null
  return {
    id: playlist.id,
    title: playlist.title || 'Без названия',
    user: (playlist.user && playlist.user.username) || 'Неизвестный автор',
    userId: (playlist.user && playlist.user.id) || playlist.user_id || 0,
    artwork: artworkOf({
      artwork_url: playlist.artwork_url,
      user: playlist.user,
    }),
    trackCount: playlist.track_count || (playlist.tracks && playlist.tracks.length) || 0,
    createdAt: playlist.created_at || playlist.display_date || '',
    permalink: playlist.permalink_url || '',
    isAlbum: Boolean(
      playlist.is_album ||
        playlist.set_type === 'album' ||
        playlist.kind === 'album',
    ),
  }
}

// Элемент ленты SoundCloud: обычный трек или репост. Для репоста важно
// сохранить автора оригинала и владельца профиля отдельно.
function mapFeedItem(item, forceRepost = false) {
  if (!item) return null
  const origin =
    item.origin &&
    (item.origin.kind === 'track' || item.origin.title || item.origin.permalink_url)
      ? item.origin
      : null
  const rawTrack =
    item.track ||
    origin ||
    (item.kind === 'track' ||
    item.type === 'track' ||
    (item.id && (item.title || item.permalink_url))
      ? item
      : null)
  if (!rawTrack) return null

  const track = mapTrack(rawTrack)
  if (!track) return null

  const actor = item.user || item.origin || null
  const originalUser = rawTrack.user || null
  const repost =
    forceRepost ||
    /repost/i.test(String(item.type || item.kind || '')) ||
    Boolean(
      actor &&
        originalUser &&
        actor.id &&
        originalUser.id &&
        String(actor.id) !== String(originalUser.id),
    )

  return {
    ...track,
    feedAt: item.created_at || item.display_date || track.createdAt || '',
    feedType: item.type || item.kind || 'track',
    repostBy: repost ? (actor && actor.username) || '' : '',
    repostById: repost ? (actor && actor.id) || 0 : 0,
  }
}

function mapUser(user) {
  if (!user || !user.id) return null
  const visuals =
    user.visuals && Array.isArray(user.visuals.visuals) ? user.visuals.visuals : []
  return {
    id: user.id,
    username: user.username || '',
    name: user.full_name || user.username || '',
    permalink: user.permalink_url || '',
    avatar: cdnImage(user.avatar_url),
    banner: cdnImage((visuals[0] && visuals[0].visual_url) || '', ''),
    description: user.description || '',
    verified: Boolean(user.verified),
    followers: user.followers_count || 0,
    followings: user.followings_count || 0,
    tracks: user.track_count || 0,
    likes: user.likes_count || 0,
    city: user.city || '',
    country: user.country_code || '',
  }
}

function normalizeProfileInput(input) {
  let value = String(input || '').trim()
  if (!value) throw new Error('Укажи ссылку на профиль или ник')
  if (/^https?:\/\//i.test(value)) return value
  value = value.replace(/^@+/, '').replace(/\/+$/, '')
  return 'https://soundcloud.com/' + encodeURIComponent(value)
}

/* ------------------------------------------------------- вход в SoundCloud */

let loginWindow = null

function accountToken() {
  return config.account && config.account.token ? String(config.account.token) : ''
}

// Токен не должен попадать в renderer — наружу отдаём только флаг входа.
function publicAccount(account = config.account) {
  if (!account) return null
  const { token, tokenEnc, ...rest } = account
  return { ...rest, authenticated: Boolean(token) }
}

function cleanToken(value) {
  let token = String(value || '').trim()
  try {
    token = decodeURIComponent(token)
  } catch {}
  return token.replace(/^OAuth\s+/i, '').replace(/^["']|["']$/g, '').trim()
}

function extractToken(text) {
  const raw = String(text || '')
  if (!raw) return ''
  let value = raw
  try {
    value = decodeURIComponent(raw)
  } catch {}

  const patterns = [
    /(?:oauth_token|access_token)["']?\s*[:=]\s*["']?([A-Za-z0-9._~-]{20,})/i,
    /(?:^|[?&;,\s])oauth_token=([A-Za-z0-9._~-]{20,})/i,
  ]
  for (const re of patterns) {
    const match = value.match(re)
    if (match) return cleanToken(match[1])
  }
  return ''
}

async function readLoginToken(browserWindow) {
  const session = browserWindow.webContents.session
  const cookies = await session.cookies.get({})

  const named = cookies.find((cookie) => /^oauth_token$/i.test(cookie.name))
  if (named && named.value) return cleanToken(named.value)

  for (const cookie of cookies) {
    if (!/token|oauth/i.test(cookie.name)) continue
    const token = extractToken(cookie.value)
    if (token) return token
    if (/^[A-Za-z0-9._~-]{24,}$/.test(cleanToken(cookie.value))) return cleanToken(cookie.value)
  }

  try {
    const items = await browserWindow.webContents.executeJavaScript(`(() => {
      const out = []
      const scan = (store, area) => {
        try {
          for (let i = 0; i < store.length; i++) {
            const key = store.key(i)
            const value = String(store.getItem(key) || '')
            if (/token|oauth/i.test(key) || /oauth_token|access_token/i.test(value)) {
              out.push({ area, key, value })
            }
          }
        } catch {}
      }
      scan(localStorage, 'local')
      scan(sessionStorage, 'session')
      return out
    })()`)

    for (const item of items || []) {
      const token = extractToken(item.value)
      if (token) return token
      if (/oauth_token/i.test(item.key || '') && /^[A-Za-z0-9._~-]{24,}$/.test(cleanToken(item.value))) {
        return cleanToken(item.value)
      }
    }
  } catch {}

  return ''
}

async function fetchMe(token) {
  const cid = await getClientId()
  const url = withParam(API + '/me', 'client_id', cid)
  const me = await httpRequest(url, { headers: { Authorization: 'OAuth ' + token } })
  if (!me || !me.id) throw new Error('SoundCloud не подтвердил вход')
  return me
}

async function openSoundCloudLogin() {
  if (loginWindow && !loginWindow.isDestroyed()) {
    loginWindow.focus()
    throw new Error('Окно входа уже открыто')
  }

  loginWindow = new BrowserWindow({
    parent: win || undefined,
    modal: Boolean(win),
    width: 520,
    height: 760,
    minWidth: 420,
    minHeight: 560,
    title: 'Вход в SoundCloud',
    icon: ICON_PNG,
    autoHideMenuBar: true,
    webPreferences: {
      partition: 'persist:soundcloud-auth',
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  })
  loginWindow.setMenuBarVisibility(false)
  loginWindow.webContents.setUserAgent(UA)

  const current = loginWindow
  try {
    await current.loadURL('https://soundcloud.com/signin')
  } catch {
    try {
      await current.loadURL('https://secure.soundcloud.com/signin')
    } catch {}
  }

  const started = Date.now()
  let closed = false
  current.once('closed', () => {
    closed = true
  })

  while (!closed && !current.isDestroyed() && Date.now() - started < 5 * 60 * 1000) {
    await new Promise((resolve) => setTimeout(resolve, 1500))
    if (closed || current.isDestroyed()) break

    const token = await readLoginToken(current)
    if (!token) continue

    try {
      const me = await fetchMe(token)
      const account = mapUser(me)
      if (!account) continue
      saveConfig({ account: { ...account, token } })
      try {
        current.close()
      } catch {}
      loginWindow = null
      return publicAccount()
    } catch {}
  }

  try {
    if (!current.isDestroyed()) current.close()
  } catch {}
  loginWindow = null
  throw new Error('Вход не завершён — попробуй ещё раз')
}

async function apiAuth(pathOrUrl, options = {}) {
  const token = accountToken()
  if (!token) throw new Error('Войди в SoundCloud, чтобы ставить лайки')

  const method = options.method || 'GET'
  const base = /^https?:\/\//i.test(pathOrUrl) ? pathOrUrl : API + pathOrUrl
  const cid = await getClientId()
  const url = withParam(base, 'client_id', cid)
  const sendsBody = method === 'POST' || method === 'PUT'

  return httpRequest(url, {
    method,
    headers: {
      Authorization: 'OAuth ' + token,
      ...(method !== 'GET' ? { 'Content-Type': 'application/json' } : {}),
    },
    body: sendsBody ? options.body || '{}' : undefined,
  })
}

function dropAccountToken() {
  if (!config.account || (!config.account.token && !config.account.tokenEnc)) return
  const { token, tokenEnc, ...rest } = config.account
  saveConfig({ account: rest })
  resetPlaylistLikeCache()
}

async function currentUserId() {
  if (config.account && config.account.id) return config.account.id
  const me = await fetchMe(accountToken())
  return me.id
}

/* -------------------------------------------------- лайки в браузерном окне */

// SoundCloud прикрыт антиботом DataDome: он пропускает GET-запросы,
// но отвечает 403 на PUT/DELETE из главного процесса. Запрос на изменение
// лайка делаем из скрытого окна на soundcloud.com — у него есть cookie
// сессии и полноценный браузерный контекст.

let writeWindow = null
let writeWindowFull = false

async function getWriteWindow({ full = writeWindowFull } = {}) {
  if (writeWindow && !writeWindow.isDestroyed() && full === writeWindowFull) return writeWindow

  closeWriteWindow()
  writeWindowFull = full

  writeWindow = new BrowserWindow({
    show: false,
    width: 420,
    height: 320,
    webPreferences: {
      partition: 'persist:soundcloud-auth',
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      backgroundThrottling: false,
    },
  })
  writeWindow.webContents.setUserAgent(UA)
  writeWindow.webContents.setWindowOpenHandler(() => ({ action: 'deny' }))
  writeWindow.on('closed', () => {
    writeWindow = null
  })

  // Лёгкая страница того же домена: нужен только origin soundcloud.com,
  // cookie сессии и запущенный антибот-скрипт. Полная SPA грузится долго.
  const page = full ? 'https://soundcloud.com/' : 'https://soundcloud.com/robots.txt'
  await writeWindow.loadURL(page)
  await new Promise((resolve) => setTimeout(resolve, full ? 1000 : 250))
  return writeWindow
}

function closeWriteWindow() {
  try {
    if (writeWindow && !writeWindow.isDestroyed()) writeWindow.destroy()
  } catch {}
  writeWindow = null
  writeWindowFull = false
}

async function writeRequestInBrowser(method, url, token, options = {}) {
  const { full, body, contentType = 'application/json' } = options
  const target = await getWriteWindow({ full })
  const sendsBody = method === 'PUT' || method === 'POST'
  const payload = sendsBody
    ? JSON.stringify(body == null ? '{}' : String(body))
    : 'undefined'

  const script = `(async () => {
    try {
      const res = await fetch(${JSON.stringify(url)}, {
        method: ${JSON.stringify(method)},
        credentials: 'include',
        headers: {
          Authorization: 'OAuth ' + ${JSON.stringify(token)},
          'Content-Type': ${JSON.stringify(contentType)},
        },
        body: ${payload},
      })
      let text = ''
      try { text = await res.text() } catch {}
      return { ok: res.ok, status: res.status, body: String(text || '').slice(0, 4000) }
    } catch (err) {
      return { ok: false, status: 0, error: String((err && err.message) || err) }
    }
  })()`

  return target.webContents.executeJavaScript(script, true)
}

// SoundCloud больше не отдаёт user_favorite в ответе на трек, поэтому
// статус лайка читаем из списка лайкнутых треков (новые идут первыми).
async function likedTrackIds(maxPages = 5, stopAt = null) {
  const ids = []
  let next = `/me/track_likes/ids?limit=200`

  for (let page = 0; page < maxPages && next; page++) {
    const data = await apiAuth(next)
    const list = Array.isArray(data)
      ? data
      : (data && (data.collection || data.ids || data.track_likes)) || []

    for (const item of list) {
      const id = String(item && (item.id || item.track_id) || item)
      ids.push(id)
      if (stopAt && id === String(stopAt)) return ids
    }

    next = !Array.isArray(data) && data && data.next_href ? data.next_href : null
  }

  return ids
}

async function fetchLikeStatus(trackId) {
  if (!accountToken()) return { authenticated: false, liked: false }

  try {
    const ids = await likedTrackIds(5, trackId)
    return { authenticated: true, liked: ids.includes(String(trackId)) }
  } catch (err) {
    if (err.status === 401 || err.status === 403) {
      try {
        await fetchMe(accountToken())
      } catch {
        dropAccountToken()
        return { authenticated: false, liked: false }
      }
    }
    return { authenticated: Boolean(accountToken()), liked: false }
  }
}

async function setLike(trackId, liked) {
  if (!accountToken()) throw new Error('Войди в SoundCloud, чтобы ставить лайки')

  const token = accountToken()
  const userId = await currentUserId()
  const cid = await getClientId()
  const method = liked ? 'PUT' : 'DELETE'
  const url = `${API}/users/${userId}/track_likes/${trackId}?client_id=${cid}`

  // Основной путь — запрос из браузерного окна на soundcloud.com.
  // Иначе антибот SoundCloud (DataDome) отвечает 403 на PUT/DELETE
  // из главного процесса, хотя GET-запросы проходят.
  let status = 0
  let browserError = null

  try {
    let result = await writeRequestInBrowser(method, url, token)

    // Окно могло «протухнуть» по антибот-cookie — перезагружаем и пробуем снова.
    if (result && result.status === 403) {
      closeWriteWindow()
      result = await writeRequestInBrowser(method, url, token, { full: true })
    }

    if (result && result.ok) {
      const confirmed = await likeApplied(trackId, liked)
      if (confirmed) {
        // Если пришлось поднимать тяжёлую страницу — в следующий раз снова лёгкая.
        if (writeWindowFull) closeWriteWindow()
        clearProfileCache()
        return { ok: true, liked }
      }
      throw new Error('SoundCloud не подтвердил изменение лайка')
    }

    status = (result && result.status) || 0
    browserError = (result && (result.body || result.error)) || null
  } catch (err) {
    if (err && /не подтвердил/.test(err.message)) throw err
    browserError = (err && err.message) || browserError
  }

  if (status === 401 || status === 403) {
    try {
      await fetchMe(token)
    } catch {
      dropAccountToken()
      throw new Error('SoundCloud отклонил запрос — войди в аккаунт заново')
    }
    throw new Error('SoundCloud заблокировал запрос — попробуй ещё раз')
  }

  if (status === 400 || status === 404 || status === 422) {
    throw new Error('SoundCloud не принял лайк — попробуй ещё раз')
  }

  if (browserError) console.warn('[like]', method, status, browserError)
  throw new Error('Не удалось изменить лайк в SoundCloud')
}

// Проверяем, что SoundCloud действительно применил изменение,
// прежде чем обновлять интерфейс.
async function likeApplied(trackId, liked) {
  const delays = [500, 1100, 1900]
  for (const delay of delays) {
    await new Promise((resolve) => setTimeout(resolve, delay))
    try {
      const ids = await likedTrackIds(2, trackId)
      if (ids.includes(String(trackId)) === Boolean(liked)) return true
    } catch {}
  }
  return false
}

/* ------------------------------------------------------ комментарии трека */

function mapComment(item) {
  if (!item || !item.id) return null
  const rawUser = item.user && typeof item.user === 'object' ? item.user : null
  const user = mapUser(rawUser) || {}
  return {
    id: item.id,
    body: String(item.body || ''),
    timestamp: Math.max(0, Number(item.timestamp) || 0),
    createdAt: item.created_at || '',
    trackId: Number(item.track_id) || 0,
    user: {
      id: Number(user.id || item.user_id) || 0,
      username: String(user.username || (rawUser && rawUser.username) || ''),
      name: String(user.name || ''),
      permalink: String(user.permalink || ''),
      avatar: String(user.avatar || ''),
    },
  }
}

async function getTrackComments(trackId, offset = 0, limit = 50) {
  const id = Number(trackId)
  if (!id) throw new Error('Не выбран трек')

  const safeLimit = Math.min(Math.max(Number(limit) || 50, 1), 100)
  const safeOffset = Math.max(Number(offset) || 0, 0)
  const cacheKey = `${id}:${safeOffset}:${safeLimit}`
  const cached = cachedValue(commentsCache, cacheKey)
  if (cached) return cached

  // threaded=0 обязателен: без него API отвечает 400.
  const data = await apiGet(
    `/tracks/${id}/comments?threaded=0&filter_replies=0&limit=${safeLimit}&offset=${safeOffset}`,
  )
  const collection = Array.isArray(data.collection) ? data.collection : []
  const comments = collection
    .map((item) => mapComment(item && item.comment ? item.comment : item))
    .filter(Boolean)

  const result = {
    trackId: id,
    comments,
    offset: safeOffset,
    next: Boolean(data.next_href),
    total: Number(data.total_count) || 0,
  }
  return storeCached(commentsCache, cacheKey, result, COMMENTS_CACHE_TTL, 80)
}

async function postTrackComment(trackId, body, timestamp) {
  const id = Number(trackId)
  const text = String(body || '').trim()
  if (!id) throw new Error('Не выбран трек')
  if (!text) throw new Error('Комментарий пустой')
  if (text.length > 5000) throw new Error('Комментарий слишком длинный')
  if (!accountToken()) throw new Error('Войди в SoundCloud, чтобы оставлять комментарии')

  const token = accountToken()
  const cid = await getClientId()
  const hasTimestamp =
    timestamp != null && Number.isFinite(Number(timestamp)) && Number(timestamp) >= 0
  const ts = hasTimestamp ? Math.floor(Number(timestamp)) : null

  const payload = { comment: { body: text } }
  if (ts != null) payload.comment.timestamp = ts
  const json = JSON.stringify(payload)
  const url = `${API}/tracks/${id}/comments?client_id=${encodeURIComponent(cid)}`

  let result = null
  let lastStatus = 0
  let lastBody = ''

  const attempt = async (options) => {
    try {
      const response = await writeRequestInBrowser('POST', url, token, options)
      lastStatus = (response && response.status) || 0
      lastBody = (response && (response.body || response.error)) || ''
      return response
    } catch (err) {
      lastBody = (err && err.message) || String(err)
      return null
    }
  }

  result = await attempt({ body: json, contentType: 'application/json' })
  if (result && !result.ok && result.status === 403) {
    // DataDome иногда пропускает только полноценную страницу SoundCloud.
    closeWriteWindow()
    result = await attempt({
      full: true,
      body: json,
      contentType: 'application/json',
    })
  }

  if (!result || !result.ok) {
    // Часть сессий принимает только form-urlencoded.
    const form = new URLSearchParams({ 'comment[body]': text })
    if (ts != null) form.set('comment[timestamp]', String(ts))
    const formResult = await attempt({
      body: form.toString(),
      contentType: 'application/x-www-form-urlencoded',
    })
    if (formResult && formResult.ok) result = formResult
  }

  if (result && result.ok) {
    let comment = null
    try {
      const parsed = JSON.parse(result.body || '{}')
      comment = mapComment(parsed.comment || parsed)
    } catch {}

    clearCommentsCache(id)

    if (!comment) {
      comment = {
        id: Date.now(),
        body: text,
        timestamp: ts || 0,
        createdAt: new Date().toISOString(),
        trackId: id,
        localOnly: true,
        user: {
          id: Number(config.account && config.account.id) || 0,
          username: String((config.account && config.account.username) || ''),
          name: String((config.account && config.account.name) || ''),
          permalink: String((config.account && config.account.permalink) || ''),
          avatar: String((config.account && config.account.avatar) || ''),
        },
      }
    }
    return { ok: true, comment }
  }

  if (lastStatus === 401 || lastStatus === 403) {
    throw new Error('SoundCloud отклонил запрос — проверь вход в аккаунт')
  }
  if (lastStatus === 422) {
    throw new Error('SoundCloud не принял комментарий — возможно, они отключены')
  }
  if (lastStatus === 404) {
    throw new Error('Трек не найден или комментарии недоступны')
  }
  throw new Error(
    'Не удалось отправить комментарий' +
      (lastBody ? ': ' + String(lastBody).replace(/\s+/g, ' ').slice(0, 120) : ''),
  )
}

/* --------------------------------------------------- лайки плейлистов */

const PLAYLIST_LIKES_TTL = 60 * 1000
let playlistLikeIdsCache = null
let playlistLikeIdsPromise = null
let playlistLikeFetchSeq = 0

function resetPlaylistLikeCache() {
  playlistLikeIdsCache = null
  playlistLikeIdsPromise = null
  playlistLikeFetchSeq += 1
  // Профили содержат флаги подписки и списки лайков — после смены
  // аккаунта их нельзя отдавать из кеша.
  clearProfileCache()
}

function addPlaylistIdsFromPayload(payload, ids) {
  const list = Array.isArray(payload)
    ? payload
    : (payload && (payload.collection || payload.ids || payload.playlist_likes)) || []

  for (const item of list) {
    if (item == null) continue
    const raw = item.playlist || item.playlist_like || item
    const value =
      (raw && (raw.id || raw.playlist_id)) ||
      (item && (item.id || item.playlist_id)) ||
      item
    const id = String(value == null ? '' : value).trim()
    if (/^\d+$/.test(id)) ids.add(id)
  }
}

function playlistLikeEndpoints(userId) {
  return [
    '/me/playlist_likes/ids?limit=200',
    `/users/${userId}/playlist_likes/ids?limit=200`,
    '/me/likes/playlists/ids?limit=200',
  ]
}

// ID лайкнутых плейлистов меняются редко, поэтому держим их в памяти
// и обновляем после каждого PUT/DELETE. Это избавляет карточки от
// отдельного сетевого запроса на каждое сердечко.
async function fetchLikedPlaylistIds({ force = false, maxPages = 10, fresh = false } = {}) {
  if (!accountToken()) return new Set()

  const userId = String(await currentUserId())
  if (
    !force &&
    playlistLikeIdsCache &&
    playlistLikeIdsCache.userId === userId &&
    Date.now() - playlistLikeIdsCache.at < PLAYLIST_LIKES_TTL
  ) {
    return playlistLikeIdsCache.ids
  }

  // После записи нужен гарантированно свежий ответ, даже если прямо сейчас
  // выполняется запрос, начатый до PUT/DELETE.
  if (!fresh && playlistLikeIdsPromise) return playlistLikeIdsPromise

  const seq = ++playlistLikeFetchSeq
  const request = (async () => {
    const me = await currentUserId()
    let payload = null
    let lastError = null

    for (const endpoint of playlistLikeEndpoints(me)) {
      try {
        payload = await apiAuth(endpoint)
        lastError = null
        break
      } catch (err) {
        lastError = err
        if (err && (err.status === 401 || err.status === 403)) break
      }
    }

    if (payload == null) {
      if (playlistLikeIdsCache && playlistLikeIdsCache.userId === userId) {
        return playlistLikeIdsCache.ids
      }
      throw lastError || new Error('SoundCloud не отдал список лайкнутых плейлистов')
    }

    const ids = new Set()
    addPlaylistIdsFromPayload(payload, ids)

    let next = !Array.isArray(payload) && payload && payload.next_href ? payload.next_href : ''
    for (let page = 1; page < maxPages && next; page++) {
      const more = await apiAuth(next)
      addPlaylistIdsFromPayload(more, ids)
      next = !Array.isArray(more) && more && more.next_href ? more.next_href : ''
    }

    // Более новый запрос уже мог обновить кэш — не перезаписываем его старыми данными.
    if (seq === playlistLikeFetchSeq) {
      playlistLikeIdsCache = { userId, ids, at: Date.now() }
    }
    return ids
  })()

  playlistLikeIdsPromise = request
  try {
    return await request
  } finally {
    if (playlistLikeIdsPromise === request) playlistLikeIdsPromise = null
  }
}

async function fetchPlaylistLikeStatus(playlistId, force = false) {
  if (!accountToken()) return { authenticated: false, liked: false }

  const userId = String(await currentUserId())

  try {
    const ids = await fetchLikedPlaylistIds({ force })
    const latest =
      playlistLikeIdsCache && playlistLikeIdsCache.userId === userId
        ? playlistLikeIdsCache.ids
        : ids
    return { authenticated: true, liked: latest.has(String(playlistId)) }
  } catch (err) {
    if (err && (err.status === 401 || err.status === 403)) {
      try {
        await fetchMe(accountToken())
      } catch {
        dropAccountToken()
        return { authenticated: false, liked: false }
      }
    }

    // Если сеть/эндпоинт временно недоступны, не сбрасываем уже
    // известное состояние сердечка.
    if (playlistLikeIdsCache && playlistLikeIdsCache.userId === userId) {
      return {
        authenticated: Boolean(accountToken()),
        liked: playlistLikeIdsCache.ids.has(String(playlistId)),
      }
    }
    return { authenticated: Boolean(accountToken()), liked: false }
  }
}

async function playlistLikeApplied(playlistId, liked) {
  const delays = [500, 1100, 1900]
  for (const delay of delays) {
    await new Promise((resolve) => setTimeout(resolve, delay))
    try {
      const ids = await fetchLikedPlaylistIds({ force: true, fresh: true, maxPages: 2 })
      if (ids.has(String(playlistId)) === Boolean(liked)) return true
    } catch {}
  }
  return false
}

async function setPlaylistLike(playlistId, liked) {
  if (!accountToken()) throw new Error('Войди в SoundCloud, чтобы лайкать плейлисты')

  const token = accountToken()
  const userId = await currentUserId()
  const cid = await getClientId()
  const method = liked ? 'PUT' : 'DELETE'
  const urls = [
    `${API}/users/${userId}/playlist_likes/${playlistId}?client_id=${cid}`,
    `https://soundcloud.com/users/${userId}/playlist_likes/${playlistId}?oauth_token=${encodeURIComponent(token)}&client_id=${cid}`,
  ]

  let status = 0
  let browserError = null

  try {
    for (const url of urls) {
      let result = await writeRequestInBrowser(method, url, token)

      // Окно могло «протухнуть» по антибот-cookie — перезагружаем и пробуем снова.
      if (result && result.status === 403) {
        closeWriteWindow()
        result = await writeRequestInBrowser(method, url, token, { full: true })
      }

      if (result && result.ok) {
        const confirmed = await playlistLikeApplied(playlistId, liked)
        if (confirmed) {
          // Если пришлось поднимать тяжёлую страницу — в следующий раз снова лёгкая.
          if (writeWindowFull) closeWriteWindow()
          clearProfileCache()
          return { ok: true, liked }
        }
        throw new Error('SoundCloud не подтвердил изменение лайка плейлиста')
      }

      status = (result && result.status) || 0
      browserError = (result && (result.body || result.error)) || null
      if (status !== 403 && status !== 404 && status !== 405) break
    }
  } catch (err) {
    if (err && /не подтвердил/.test(err.message)) throw err
    browserError = (err && err.message) || browserError
  }

  if (status === 401 || status === 403) {
    try {
      await fetchMe(token)
    } catch {
      dropAccountToken()
      throw new Error('SoundCloud отклонил запрос — войди в аккаунт заново')
    }
    throw new Error('SoundCloud заблокировал запрос — попробуй ещё раз')
  }

  if (status === 400 || status === 404 || status === 422) {
    throw new Error('SoundCloud не принял лайк плейлиста — попробуй ещё раз')
  }

  if (browserError) console.warn('[playlist-like]', method, status, browserError)
  throw new Error('Не удалось изменить лайк плейлиста в SoundCloud')
}

/* ------------------------------------------------------------- подписки */

async function userTracks(userId, offset = 0, limit = 30, cursor = '') {
  const data = await apiGet(
    cursor || `/users/${userId}/tracks?limit=${limit}&offset=${offset}&linked_partitioning=1`,
  )
  return {
    tracks: (data.collection || []).map(mapTrack).filter(Boolean),
    next: Boolean(data.next_href),
    nextHref: data.next_href || '',
    offset,
  }
}

async function userLikesPage(userId, offset = 0, limit = 3, cursor = '') {
  const data = await apiGet(
    cursor || `/users/${userId}/likes?limit=${limit}&offset=${offset}&linked_partitioning=1`,
  )
  return {
    tracks: (data.collection || [])
      .map((item) => mapTrack(item && item.track ? item.track : item))
      .filter(Boolean),
    next: Boolean(data.next_href),
    nextHref: data.next_href || '',
    offset,
  }
}

async function userFollowPage(userId, kind, offset = 0, limit = 3, cursor = '') {
  const data = await apiGet(
    cursor || `/users/${userId}/${kind}?limit=${limit}&offset=${offset}&linked_partitioning=1`,
  )
  return {
    users: (data.collection || [])
      .map((item) => mapUser(item && item.user ? item.user : item))
      .filter(Boolean),
    next: Boolean(data.next_href),
    nextHref: data.next_href || '',
    offset,
  }
}

async function userPlaylistsPage(userId, offset = 0, limit = 30, cursor = '') {
  const data = await apiGet(
    cursor || `/users/${userId}/playlists?limit=${limit}&offset=${offset}&linked_partitioning=1`,
  )
  return {
    playlists: (data.collection || []).map(mapPlaylist).filter(Boolean),
    next: Boolean(data.next_href),
    nextHref: data.next_href || '',
    offset,
  }
}

function normalizePlaylistCollection(data) {
  const list =
    (data && (data.collection || data.playlists)) ||
    (Array.isArray(data) ? data : [])
  return list
    .map((item) => {
      if (!item) return null
      const raw = item.playlist || item.playlist_like || item
      return mapPlaylist(raw)
    })
    .filter(Boolean)
}

const PLAYLIST_HYDRATE_CHUNK = 50
const PLAYLIST_HYDRATE_CONCURRENCY = 4

function playlistRawTrack(item) {
  if (!item) return null
  return item.track || item
}

function playlistTrackNeedsHydration(item) {
  const track = playlistRawTrack(item)
  return Boolean(track && track.id && (!track.title || !track.user))
}

// Массив /tracks?ids= возвращает полные объекты, но порядок в ответе не
// гарантирован. Складываем их в Map и потом восстанавливаем порядок плейлиста.
async function fetchPlaylistTracksByIds(ids) {
  const unique = [...new Set(ids.map((id) => String(id)))]
  const chunks = []
  for (let i = 0; i < unique.length; i += PLAYLIST_HYDRATE_CHUNK) {
    chunks.push(unique.slice(i, i + PLAYLIST_HYDRATE_CHUNK))
  }

  const found = new Map()
  let cursor = 0

  const runChunk = async (chunk) => {
    const query = chunk.map((id) => encodeURIComponent(id)).join(',')
    let data
    if (accountToken()) {
      try {
        data = await apiAuth(`/tracks?ids=${query}`)
      } catch {
        data = await apiGet(`/tracks?ids=${query}`)
      }
    } else {
      data = await apiGet(`/tracks?ids=${query}`)
    }

    const list = Array.isArray(data)
      ? data
      : data && Array.isArray(data.collection)
        ? data.collection
        : []
    for (const track of list) {
      if (track && track.id) found.set(String(track.id), track)
    }
  }

  const worker = async () => {
    while (cursor < chunks.length) {
      const chunk = chunks[cursor]
      cursor += 1
      try {
        await runChunk(chunk)
      } catch (err) {
        console.error(
          'Не удалось дозагрузить треки плейлиста:',
          err && err.message ? err.message : err,
        )
      }
    }
  }

  const workers = Math.min(PLAYLIST_HYDRATE_CONCURRENCY, chunks.length)
  await Promise.all(Array.from({ length: workers }, () => worker()))
  return found
}

async function getPlaylistData(playlistId, { force = false } = {}) {
  const id = Number(playlistId)
  if (!id) throw new Error('Не выбран плейлист')

  if (!force) {
    const cached = cachedValue(playlistCache, String(id))
    if (cached) return cached
  }

  let data
  if (accountToken()) {
    try {
      data = await apiAuth(`/playlists/${id}`)
    } catch {
      data = await apiGet(`/playlists/${id}`)
    }
  } else {
    data = await apiGet(`/playlists/${id}`)
  }

  const playlist = mapPlaylist(data)
  if (!playlist) throw new Error('Плейлист не найден')

  const rawTracks = Array.isArray(data.tracks) ? data.tracks.slice() : []
  const missingIds = rawTracks
    .filter((item) => playlistTrackNeedsHydration(item))
    .map((item) => playlistRawTrack(item).id)

  const hydrated = missingIds.length
    ? await fetchPlaylistTracksByIds(missingIds)
    : new Map()

  const tracks = rawTracks
    .map((item) => {
      const raw = playlistRawTrack(item)
      if (!raw || !raw.id) return null
      return mapTrack(hydrated.get(String(raw.id)) || raw)
    })
    .filter(Boolean)

  return storeCached(playlistCache, String(id), { playlist, tracks }, PLAYLIST_CACHE_TTL, 20)
}

// Собственные и понравившиеся плейлисты. Официальный API отдаёт /me/playlists
// и /me/likes/playlists, но у части аккаунтов эти пути закрыты — тогда
// используем эквивалентные /users/:id/... с тем же токеном.
async function accountPlaylistsPage(kind, offset = 0, limit = 50) {
  if (!accountToken()) throw new Error('Войди в SoundCloud, чтобы открыть библиотеку')
  const liked = kind === 'liked'
  const me = await currentUserId()
  const query = `limit=${limit}&offset=${offset}&linked_partitioning=1`
  const endpoints = liked
    ? [
        `/me/likes/playlists?${query}`,
        `/users/${me}/likes/playlists?${query}`,
        `/me/playlist_likes?${query}`,
        `/users/${me}/playlist_likes?${query}`,
      ]
    : [`/me/playlists?${query}`, `/users/${me}/playlists?${query}`]

  let data = null
  let lastError = null
  for (const endpoint of endpoints) {
    try {
      data = await apiAuth(endpoint)
      lastError = null
      break
    } catch (err) {
      lastError = err
    }
  }
  if (data == null) throw lastError || new Error('SoundCloud не отдал список плейлистов')

  const playlists = normalizePlaylistCollection(data).map((playlist) =>
    liked ? { ...playlist, liked: true } : playlist,
  )

  return {
    playlists,
    next: Boolean(data && data.next_href),
    offset,
  }
}

// Лента профиля: треки и репосты в одном потоке. stream/users отдаёт
// активности, users/:id/reposts — только репосты; если stream недоступен,
// аккуратно откатываемся к списку треков.
async function userFeedPage(userId, offset = 0, limit = 20, cursor = '') {
  try {
    const data = await apiGet(
      cursor || `/stream/users/${userId}?limit=${limit}&offset=${offset}&linked_partitioning=1`,
    )
    return {
      items: (data.collection || []).map((item) => mapFeedItem(item)).filter(Boolean),
      next: Boolean(data.next_href),
      nextHref: data.next_href || '',
      offset,
    }
  } catch (err) {
    if (cursor) throw err
    const page = await userTracks(userId, offset, limit)
    return {
      items: page.tracks.map((track) => ({
        ...track,
        feedAt: track.createdAt,
        feedType: 'track',
      })),
      next: page.next,
      nextHref: page.nextHref,
      offset,
    }
  }
}

async function followedIdsSafe() {
  if (!accountToken()) return null
  try {
    return await followedUserIds(10)
  } catch {
    return null
  }
}

function markFollowing(users, ids) {
  if (!ids) return users
  return users.map((user) => ({
    ...user,
    following: ids.has(String(user.id)),
  }))
}

// Проверка подписки: список тех, на кого подписан текущий аккаунт.
// Эндпоинт followers/followed_by отдаёт не то, что нужно (взаимные подписки),
// поэтому сверяемся с users/{me}/followings/ids.
async function followedUserIds(maxPages = 10) {
  const me = await currentUserId()
  const ids = new Set()
  let next = `/users/${me}/followings/ids?limit=200`

  for (let page = 0; page < maxPages && next; page++) {
    const data = await apiAuth(next)
    const list = Array.isArray(data) ? data : (data && data.collection) || []

    for (const item of list) {
      const id = String((item && item.id) || item)
      if (id) ids.add(id)
    }

    next = !Array.isArray(data) && data && data.next_href ? data.next_href : null
  }

  return ids
}

async function followsUser(userId) {
  if (!accountToken()) return false
  try {
    const ids = await followedUserIds(10)
    return ids.has(String(userId))
  } catch {
    return false
  }
}

async function followApplied(userId, following) {
  const delays = [400, 900, 1600]
  for (const delay of delays) {
    await new Promise((resolve) => setTimeout(resolve, delay))
    try {
      if ((await followsUser(userId)) === Boolean(following)) return true
    } catch {}
  }
  return false
}

// SoundCloud подписывает PUT /me/followings/:id параметром signature.
// Алгоритм вытащен из веб-клиента: version + secret + client_id + secret +
// target_id + my_id + фрагмент User-Agent, затем 24-битный rolling-хеш.
//
// Это публичная соль веб-клиента SoundCloud, а не пользовательский токен.
// При необходимости её можно переопределить через SC_FOLLOWS_SIGNATURE_SECRET.
const FOLLOWS_SIGNATURE_VERSION = '1'
const FOLLOWS_SIGNATURE_SECRET =
  process.env.SC_FOLLOWS_SIGNATURE_SECRET || '5Dpr3ubBw8LFtbvQcd4Hx6hU'

function followSignature(myId, targetId, clientId) {
  const agent = UA.split(/[ /]/)
  const tail = agent[agent[0].length % agent.length] || ''
  const source =
    FOLLOWS_SIGNATURE_VERSION +
    FOLLOWS_SIGNATURE_SECRET +
    clientId +
    FOLLOWS_SIGNATURE_SECRET +
    targetId +
    myId +
    tail
  const bytes = Buffer.from(source, 'utf8').toString('latin1')

  let hash = 7996111
  for (let index = 0; index < bytes.length; index++) {
    hash = (hash >> 1) + ((1 & hash) << 23)
    hash += bytes.charCodeAt(index)
    hash &= 16777215
  }

  return FOLLOWS_SIGNATURE_VERSION + ':' + hash.toString(16)
}

async function setFollow(userId, following) {
  if (!accountToken()) throw new Error('Войди в SoundCloud, чтобы подписываться')

  const token = accountToken()
  const myId = await currentUserId()
  const cid = await getClientId()
  const method = following ? 'POST' : 'DELETE'
  let url = `${API}/me/followings/${userId}?client_id=${cid}`

  if (following) {
    url += '&signature=' + encodeURIComponent(followSignature(myId, userId, cid))
  }

  // Как и лайки, подписка меняется из браузерного окна — иначе DataDome
  // отвечает 403 на PUT/DELETE из главного процесса.
  let status = 0
  let browserError = null

  try {
    let result = await writeRequestInBrowser(method, url, token)

    if (result && result.status === 403) {
      closeWriteWindow()
      result = await writeRequestInBrowser(method, url, token, { full: true })
    }

    if (result && result.ok) {
      const confirmed = await followApplied(userId, following)
      if (confirmed) {
        if (writeWindowFull) closeWriteWindow()
        clearProfileCache()
        return { ok: true, following: Boolean(following) }
      }
      throw new Error('SoundCloud не подтвердил изменение подписки')
    }

    status = (result && result.status) || 0
    browserError = (result && (result.body || result.error)) || null
  } catch (err) {
    if (err && /не подтвердил/.test(err.message)) throw err
    browserError = (err && err.message) || browserError
  }

  if (status === 401 || status === 403) {
    try {
      await fetchMe(token)
    } catch {
      dropAccountToken()
      throw new Error('SoundCloud отклонил запрос — войди в аккаунт заново')
    }
    throw new Error('SoundCloud заблокировал запрос — попробуй ещё раз')
  }

  if (status === 400 || status === 404 || status === 422) {
    throw new Error('SoundCloud не принял подписку — попробуй ещё раз')
  }

  if (browserError) console.warn('[follow]', method, status, browserError)
  throw new Error('Не удалось изменить подписку в SoundCloud')
}

// Репост трека. Эндпоинт не документирован, поэтому меняем через браузерное
// окно и не считаем успех критичным для интерфейса.
async function setTrackRepost(trackId, reposted) {
  if (!accountToken()) throw new Error('Войди в SoundCloud, чтобы делать репосты')

  const token = accountToken()
  const cid = await getClientId()
  const method = reposted ? 'PUT' : 'DELETE'
  const url = `${API}/me/track_reposts/${trackId}?client_id=${cid}`

  let result = await writeRequestInBrowser(method, url, token)
  if (result && result.status === 403) {
    closeWriteWindow()
    result = await writeRequestInBrowser(method, url, token, { full: true })
  }

  if (result && result.ok) {
    if (writeWindowFull) closeWriteWindow()
    clearProfileCache()
    return { ok: true, reposted: Boolean(reposted) }
  }

  const status = (result && result.status) || 0
  if (status === 401 || status === 403) {
    throw new Error('SoundCloud заблокировал репост — войди в аккаунт заново')
  }
  throw new Error('SoundCloud не принял репост — попробуй ещё раз')
}

/* --------------------------------------------------------------- моя волна */

const WAVE_SEEDS_MIN = 4
const WAVE_SEEDS_MAX = 5
const WAVE_TARGET = 60
const WAVE_CANDIDATES = 120
const WAVE_LIKES_POOL = 250
const WAVE_FOLLOW_LIMIT = 3
const WAVE_TTL = 10 * 60 * 1000

async function filterPlayable(tracks) {
  const result = []

  for (let index = 0; index < tracks.length; index += 50) {
    const batch = tracks.slice(index, index + 50)
    let full = []
    try {
      full = await tracksByIds(batch.map((track) => track.id))
    } catch {}

    const byId = new Map(full.map((track) => [String(track.id), track]))

    for (const track of batch) {
      const raw = byId.get(String(track.id))
      if (!raw) {
        result.push(track)
        continue
      }

      const transcodings = (raw.media && raw.media.transcodings) || []
      const encryptedOnly =
        transcodings.length > 0 &&
        transcodings.every((item) =>
          /encrypted/i.test(String(item.format && item.format.protocol)),
        )

      if (raw.policy === 'BLOCK' || raw.streamable === false || encryptedOnly) continue
      result.push(track)
    }
  }

  return result
}

function shuffleList(list) {
  const out = list.slice()
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const tmp = out[i]
    out[i] = out[j]
    out[j] = tmp
  }
  return out
}

function normalizeMixText(value) {
  return String(value || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function mixNameKey(track) {
  return normalizeMixText(track && track.user) + '|' + normalizeMixText(track && track.title)
}

function mixArtistKey(track) {
  return normalizeMixText(track && track.user) || 'unknown'
}

function dedupeMixTracks(tracks, blockedIds = new Set()) {
  const result = []
  const ids = new Set()
  const names = new Set()

  for (const track of tracks) {
    if (!track || !track.id) continue
    const id = String(track.id)
    if (blockedIds.has(id) || ids.has(id)) continue
    const name = mixNameKey(track)
    if (names.has(name)) continue
    ids.add(id)
    names.add(name)
    result.push(track)
  }

  return result
}

function interleaveMixArtists(tracks) {
  const pool = tracks.slice()
  const result = []
  let lastArtist = ''

  while (pool.length) {
    let index = pool.findIndex((track) => mixArtistKey(track) !== lastArtist)
    if (index < 0) index = 0
    const [track] = pool.splice(index, 1)
    result.push(track)
    lastArtist = mixArtistKey(track)
  }

  return result
}

function collectionOf(data) {
  if (!data) return []
  if (Array.isArray(data)) return data
  if (Array.isArray(data.collection)) return data.collection
  if (Array.isArray(data.tracks)) return data.tracks
  if (Array.isArray(data.related_tracks)) return data.related_tracks
  return []
}

async function tracksByIds(ids) {
  const clean = ids
    .map((value) => Number(value))
    .filter((value) => Number.isFinite(value) && value > 0)
    .slice(0, 50)
  if (!clean.length) return []
  const data = await apiGet(`/tracks?ids=${clean.join(',')}`)
  return collectionOf(data)
}

async function relatedTracks(trackId, limit = 30, offset = 0) {
  const safeOffset = Math.max(0, Math.floor(Number(offset) || 0))
  const attempts = [
    `/tracks/${trackId}/related?limit=${limit}&offset=${safeOffset}&linked_partitioning=1`,
  ]

  if (safeOffset > 0) {
    attempts.push(`/tracks/${trackId}/related?limit=${limit}&offset=0&linked_partitioning=1`)
  }

  attempts.push(
    `/stations/soundcloud:track-stations:${trackId}?limit=${limit}`,
    `/stations/soundcloud:track-stations:${trackId}/tracks?limit=${limit}`,
  )

  for (const path of attempts) {
    try {
      const data = await apiGet(path)
      let list = collectionOf(data)
      if (list.length && typeof list[0] === 'number') list = await tracksByIds(list)
      const tracks = list
        .map((item) => mapTrack(item && item.track ? item.track : item))
        .filter(Boolean)
      if (tracks.length) return tracks
    } catch {}
  }

  return []
}

async function loadLikedTrackPool(userId, max = WAVE_LIKES_POOL) {
  const pageSize = 50
  let totalLikes = 0

  try {
    const profile = await apiGet(`/users/${userId}`)
    totalLikes = Math.max(0, Number(profile && profile.likes_count) || 0)
  } catch {}

  const pageCount = Math.max(1, Math.ceil((totalLikes || max) / pageSize))
  const maxPages = Math.max(1, Math.ceil(max / pageSize))
  const offsets = shuffleList(Array.from({ length: pageCount }, (_, index) => index))
    .slice(0, Math.min(maxPages, pageCount))
    .map((page) => page * pageSize)

  const settled = await Promise.allSettled(
    offsets.map((offset) =>
      apiGet(`/users/${userId}/likes?limit=${pageSize}&offset=${offset}&linked_partitioning=1`),
    ),
  )

  const tracks = []
  const seen = new Set()

  for (const entry of settled) {
    if (entry.status !== 'fulfilled') continue
    const page = ((entry.value && entry.value.collection) || [])
      .map((item) => mapTrack(item && item.track ? item.track : null))
      .filter(Boolean)

    for (const track of page) {
      const key = String(track.id)
      if (seen.has(key)) continue
      seen.add(key)
      tracks.push(track)
    }
  }

  return { tracks, totalLikes: totalLikes || tracks.length }
}

async function loadOwnRepostTracks(userId) {
  try {
    const page = await userFeedPage(userId, 0, 40)
    return page.items.filter((item) => item.repostBy)
  } catch {
    return []
  }
}

async function loadFollowingMixTracks() {
  let followed = []

  try {
    const ids = await followedUserIds(3)
    followed = shuffleList(Array.from(ids)).slice(0, WAVE_FOLLOW_LIMIT)
  } catch {
    return []
  }

  if (!followed.length) return []

  const jobs = []
  for (const followedId of followed) {
    jobs.push(
      userLikesPage(followedId, Math.floor(Math.random() * 4) * 20, 20)
        .then((page) => page.tracks)
        .catch(() => []),
    )
    jobs.push(
      userFeedPage(followedId, 0, 30)
        .then((page) => page.items.filter((item) => item.repostBy))
        .catch(() => []),
    )
  }

  const settled = await Promise.allSettled(jobs)
  const tracks = []

  for (const entry of settled) {
    if (entry.status === 'fulfilled' && Array.isArray(entry.value)) {
      tracks.push(...entry.value)
    }
  }

  return tracks
}

async function buildMyWave(userId, force = false, recentIds = new Set()) {
  const id = userId || (config.account && config.account.id)
  if (!id) throw new Error('Сначала подключи аккаунт SoundCloud')

  const cacheKey = String(id)
  if (!force && waveCache && waveCache.key === cacheKey && Date.now() - waveCache.at < WAVE_TTL) {
    return { ...waveCache.data, fromCache: true }
  }

  const likedPool = await loadLikedTrackPool(id)
  const liked = likedPool.tracks

  if (!liked.length) {
    const empty = { tracks: [], seeds: [], totalLikes: likedPool.totalLikes || 0 }
    waveCache = { key: cacheKey, at: Date.now(), data: empty }
    return empty
  }

  const blocked = new Set(
    (recentIds instanceof Set ? Array.from(recentIds) : Array.isArray(recentIds) ? recentIds : [])
      .map((value) => String(value))
      .filter(Boolean),
  )
  liked.forEach((track) => blocked.add(String(track.id)))

  const seedCount = Math.min(
    liked.length,
    WAVE_SEEDS_MIN + Math.floor(Math.random() * (WAVE_SEEDS_MAX - WAVE_SEEDS_MIN + 1)),
  )
  const seeds = shuffleList(liked).slice(0, seedCount)

  const [relatedSettled, ownReposts, followingTracks] = await Promise.all([
    Promise.allSettled(
      seeds.map((seed) => relatedTracks(seed.id, 40, Math.floor(Math.random() * 3) * 30)),
    ),
    loadOwnRepostTracks(id),
    loadFollowingMixTracks(),
  ])

  const related = []
  for (const entry of relatedSettled) {
    if (entry.status === 'fulfilled') related.push(...entry.value)
  }

  const candidates = dedupeMixTracks(
    shuffleList([...related, ...ownReposts, ...followingTracks]),
    blocked,
  ).slice(0, WAVE_CANDIDATES)

  // SoundCloud отдаёт в related и Go+-треки: проверяем полные данные пачками
  // и оставляем только те, у которых есть обычный поток.
  const playable = await filterPlayable(candidates)
  const fresh = dedupeMixTracks(playable, blocked)
  const tracks = interleaveMixArtists(shuffleList(fresh)).slice(0, WAVE_TARGET)

  const data = {
    tracks,
    seeds: seeds.map((track) => ({ id: track.id, title: track.title, user: track.user })),
    totalLikes: likedPool.totalLikes || liked.length,
  }
  waveCache = { key: cacheKey, at: Date.now(), data }
  return data
}

function isEncryptedTranscoding(item) {
  return /encrypted/i.test(String(item && item.format && item.format.protocol))
}

function goPlusStreamError() {
  const err = new Error('Трек доступен только в SoundCloud Go+')
  err.status = 403
  err.goPlus = true
  return err
}

// SoundCloud отдаёт полные транскодинги только авторизованному запросу:
// публичный /tracks/:id может вернуть policy SNIP и одни DRM-потоки даже
// при активной подписке. Поэтому данные трека и поток запрашиваем с OAuth,
// а публичный вариант оставляем запасным на случай истёкшего токена.
async function fetchFreshTrack(trackId) {
  const token = accountToken()
  if (!token) {
    // Шифрованный токен есть, но расшифровать его не удалось (например,
    // профиль перенесён с другого компьютера). Это не отсутствие подписки,
    // а истёкшая сессия — предложим войти заново.
    const authExpired = Boolean(config.account && config.account.tokenEnc)
    return { track: await apiGet(`/tracks/${trackId}`), token: '', authExpired }
  }

  try {
    return { track: await apiAuth(`/tracks/${trackId}`), token, authExpired: false }
  } catch (err) {
    if (err.status === 401) {
      const track = await apiGet(`/tracks/${trackId}`)
      return { track, token: '', authExpired: true }
    }
    if (err.status === 403) throw goPlusStreamError()
    throw err
  }
}

async function fetchTranscoding(pathOrUrl, token) {
  if (!token) return apiGet(pathOrUrl)

  try {
    return await apiAuth(pathOrUrl)
  } catch (err) {
    if (err.status !== 401 && err.status !== 403) throw err
    // Токен мог не подойти конкретному CDN-запросу; пробуем публично.
    // Решение о Go+ принимаем по policy трека, а не по одному этому коду.
    return apiGet(pathOrUrl)
  }
}

function scoreTranscoding(item) {
  const format = (item && item.format) || {}
  const protocol = String(format.protocol || '')
  const preset = String(format.preset || '')
  const mime = String(format.mime_type || '')

  if (!protocol) return 0
  if (/encrypted/i.test(protocol)) return 0 // DRM-поток (SoundCloud Go+), не играется
  if (protocol !== 'progressive' && protocol !== 'hls') return 0

  let quality = 2
  if (/160/.test(preset)) quality = 6
  else if (/128/.test(preset)) quality = 5
  else if (/hls/.test(preset)) quality = 4
  else if (/64|32/.test(preset)) quality = 1
  if (/mpeg|mp3/i.test(mime)) quality += 0.5

  // progressive-поток отдаётся напрямую в <audio>, HLS требует hls.js
  return protocol === 'progressive' ? 100 + quality : quality
}

function parseBitrate(url) {
  const match = String(url || '').match(/(?:aac|mp3|opus|mpeg)[_-](\d+)k?/i)
  return match ? Number(match[1]) : 160
}

async function getStream(trackId, quality = 'high', options = {}) {
  const { track, token, authExpired } = await fetchFreshTrack(trackId)
  if (!track || !track.media) throw new Error('Трек недоступен')

  if (track.policy === 'BLOCK') {
    throw new Error('Трек заблокирован правообладателем')
  }
  if (track.streamable === false) {
    throw new Error('Автор запретил стриминг этого трека')
  }

  const all = track.media.transcodings || []
  const encryptedOnly = all.length > 0 && all.every(isEncryptedTranscoding)
  const goPlusPolicy = track.policy === 'SNIP'

  // Токен был, но SoundCloud его не принял. Не выдаём это за отсутствие
  // подписки и не запускаем 30-секундное превью вместо полного трека.
  if (authExpired && (goPlusPolicy || encryptedOnly)) {
    throw new Error('Сессия SoundCloud истекла — войди в аккаунт заново')
  }

  // Подписка уже подтверждена токеном, но сервер всё равно отдал превью
  // или только DRM-потоки — вот теперь это действительно Go+.
  if (token && (goPlusPolicy || encryptedOnly)) throw goPlusStreamError()

  const preferred =
    options.protocol === 'hls' || options.protocol === 'progressive'
      ? options.protocol
      : ''

  const transcodings = all
    .map((item) => ({ item, score: scoreTranscoding(item) }))
    .filter((entry) => entry.score > 0)
    .filter(
      (entry) =>
        !preferred || String(entry.item.format && entry.item.format.protocol) === preferred,
    )
    .sort((a, b) => b.score - a.score)

  if (!transcodings.length) {
    if (authExpired && (goPlusPolicy || encryptedOnly)) {
      throw new Error('Сессия SoundCloud истекла — войди в аккаунт заново')
    }
    if (goPlusPolicy || encryptedOnly) throw goPlusStreamError()
    if (preferred === 'hls') throw new Error('HLS-поток для трека недоступен')
    if (preferred === 'progressive') throw new Error('MP3-поток для трека недоступен')
    throw new Error('Нет доступных потоков для этого трека')
  }

  // SoundCloud иногда отдаёт 404 на конкретный транскодинг — пробуем по очереди.
  // В режиме «экономии» перебираем варианты и берём поток с меньшим битрейтом.
  const wanted = quality === 'low' ? transcodings.slice(0, 4) : transcodings.slice(0, 3)

  let best = null
  let lastError = null

  for (const entry of wanted) {
    try {
      const media = await fetchTranscoding(entry.item.url, token)
      if (!media || !media.url) throw new Error('пустой ответ')

      const bitrate = parseBitrate(media.url)
      const candidate = { entry, media, bitrate }

      if (!best) best = candidate
      else if (quality === 'low' ? bitrate < best.bitrate : bitrate > best.bitrate) {
        best = candidate
      }

      if (quality !== 'low') break
      if (best.bitrate <= 96) break
    } catch (err) {
      lastError = err
    }
  }

  if (!best) {
    if (goPlusPolicy || encryptedOnly) throw goPlusStreamError()
    if (authExpired) throw new Error('Сессия SoundCloud истекла — войди в аккаунт заново')
    if (token && lastError && lastError.status === 403) throw goPlusStreamError()
    throw new Error(
      'SoundCloud не отдал поток' +
        (lastError && lastError.status ? ` (HTTP ${lastError.status})` : '') +
        '. Попробуй ещё раз или другой трек.',
    )
  }

  await startMediaProxy()

  const format = best.entry.item.format || {}
  return {
    url: proxyMediaUrl(best.media.url),
    protocol: format.protocol || 'progressive',
    mime: format.mime_type || 'audio/mpeg',
    duration: track.duration || 0,
    policy: track.policy || 'ALLOW',
    bitrate: best.bitrate,
  }
}

/* ----------------------------------------------------------------- discord */

function truncate(value, limit = 128) {
  const text = String(value == null ? '' : value).replace(/\s+/g, ' ').trim()
  return text.length > limit ? text.slice(0, limit - 1) + '…' : text
}

function discordButton(label, url) {
  const text = truncate(label, 32)
  const href = String(url || '').trim()
  if (!text || !/^https?:\/\//i.test(href)) return null
  return { label: text, url: href }
}

// Локальный медиа-прокси отдаёт обложки с 127.0.0.1, а Discord принимает
// только публичные https-ссылки. Возвращаем исходный адрес CDN.
function unproxyDiscordImage(raw) {
  const value = String(raw || '').trim()
  if (!value) return ''
  try {
    const url = new URL(value)
    if (url.hostname !== '127.0.0.1' && url.hostname !== 'localhost') return value
    const match = url.pathname.match(/^\/sc-media\/([^/]+)(\/.*)$/)
    if (!match || !isMediaHost(match[1])) return value
    return `https://${match[1]}${match[2]}${url.search}`
  } catch {
    return value
  }
}

function cleanDiscordImageUrl(raw) {
  let value = unproxyDiscordImage(raw)
  if (!value) return ''
  value = value.replace(/[\s\u0000-\u001f\u007f]+/g, '')
  if (/^http:\/\//i.test(value)) value = value.replace(/^http:/i, 'https:')
  if (!/^https:\/\//i.test(value)) return ''

  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' || !url.hostname) return ''
    // SoundCloud отдаёт artwork_url размером 100×100 с суффиксом -large.
    // Для статуса нужна картинка покрупнее.
    url.pathname = url.pathname.replace(/-large\./i, '-t500x500.')
    // Убираем трекинговые параметры: Discord-прокси они не нужны.
    if (/(^|\.)sndcdn\.com$/i.test(url.hostname) || /(^|\.)ytimg\.com$/i.test(url.hostname)) {
      url.search = ''
      url.hash = ''
    }
    return url.toString()
  } catch {
    return ''
  }
}

function discordArtworkFor(payload) {
  const id = String((payload && payload.id) || '')
  const videoId = String(
    (payload && payload.videoId) || (id.startsWith('yt:') ? id.slice(3) : ''),
  ).trim()
  if (videoId) {
    return `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`
  }

  const artwork = cleanDiscordImageUrl(payload && payload.artwork)
  if (artwork) return artwork
  return ''
}

function discordFallbackImage() {
  const configured = String(config.largeImageKey || '').trim()
  if (/^https:\/\//i.test(configured)) {
    return cleanDiscordImageUrl(configured) || DEFAULT_DISCORD_ASSET
  }
  if (/^[A-Za-z0-9_-]{2,64}$/.test(configured)) return configured
  return DEFAULT_DISCORD_ASSET
}

function buildActivity(payload) {
  if (!payload || !payload.title) return null

  const settings = getSettings()
  if (!settings.discordEnabled) return null

  const now = Date.now()
  const duration = Number(payload.duration) || 0
  const position = Math.max(0, Math.min(Number(payload.position) || 0, duration || Infinity))
  const artist = String(payload.artist || '').trim()
  const paused = !payload.playing

  const stateText = artist ? `by ${artist}` : 'SoundCloud'
  const activity = {
    type: settings.discordType === 'playing' ? 0 : 2, // 2 = «Слушает», 0 = «Играет»
    details: truncate(payload.title, 128),
    state: truncate(paused ? `${stateText} • На паузе` : stateText, 128),
    instance: false,
  }

  const largeImageKey = discordArtworkFor(payload) || discordFallbackImage()
  activity.assets = {
    large_image: largeImageKey,
    large_text: 'SoundCloud Mod',
  }

  if (!paused && settings.discordShowProgress) {
    const start = Math.round(now - position)
    activity.timestamps = duration ? { start, end: Math.round(start + duration) } : { start }
  }

  if (settings.discordShowButtons) {
    const buttons = []
    const trackButton = discordButton('Слушать трек', payload.permalink)
    if (trackButton) buttons.push(trackButton)
    const modButton = discordButton('Скачать SoundCloud Mod', MOD_GITHUB_URL)
    if (modButton) buttons.push(modButton)
    if (buttons.length) activity.buttons = buttons
  }

  return activity
}

let lastRpcState = null

function sendRpcState(state) {
  lastRpcState = state
  if (win && !win.isDestroyed()) win.webContents.send('rpc:state', state)
}

function effectiveDiscordAppId() {
  return String(config.discordAppId || DEFAULT_DISCORD_CLIENT_ID).trim()
}

function initRpc() {
  if (rpc) {
    rpc.stop()
    rpc = null
  }
  if (!getSettings().discordEnabled) {
    sendRpcState({ connected: false, reason: 'disabled' })
    return
  }
  const clientId = effectiveDiscordAppId()
  if (!clientId) {
    sendRpcState({ connected: false, reason: 'no-app-id' })
    return
  }
  rpc = new DiscordRPC({ clientId, onState: sendRpcState })
  rpc.start()
  // приложение могло успеть отправить статус до подключения
  if (lastActivityPayload) rpc.setActivity(buildActivity(lastActivityPayload))
}

/* ------------------------------------------------------ трей и поведение */

let crcTable = null

function crc32(buf) {
  if (!crcTable) {
    crcTable = new Int32Array(256)
    for (let n = 0; n < 256; n++) {
      let c = n
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
      crcTable[n] = c
    }
  }
  let crc = -1
  for (let i = 0; i < buf.length; i++) crc = (crc >>> 8) ^ crcTable[(crc ^ buf[i]) & 0xff]
  return (crc ^ -1) >>> 0
}

function pngChunk(type, data) {
  const length = Buffer.alloc(4)
  length.writeUInt32BE(data.length, 0)
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body), 0)
  return Buffer.concat([length, body, crc])
}

function encodePng(size, rgba) {
  const stride = size * 4
  const raw = Buffer.alloc((stride + 1) * size)
  for (let y = 0; y < size; y++) {
    raw[y * (stride + 1)] = 0
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride)
  }

  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8
  ihdr[9] = 6

  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    pngChunk('IEND', Buffer.alloc(0)),
  ])
}

/** Иконка трея рисуется кодом: оранжевый скруглённый квадрат с облаком. */
function createTrayIconPng(size = 32) {
  const img = nativeImage.createFromPath(ICON_PNG)
  if (!img.isEmpty()) {
    const resized = img.resize({ width: size, height: size })
    if (!resized.isEmpty()) return resized.toPNG()
  }

  const ss = 4
  const rgba = Buffer.alloc(size * size * 4)

  const insideRounded = (u, v) => {
    const pad = 0.06
    const radius = 0.24
    const x0 = pad
    const y0 = pad
    const x1 = 1 - pad
    const y1 = 1 - pad
    const cx = Math.min(Math.max(u, x0 + radius), x1 - radius)
    const cy = Math.min(Math.max(v, y0 + radius), y1 - radius)
    const dx = u - cx
    const dy = v - cy
    return dx * dx + dy * dy <= radius * radius
  }

  const insideCloud = (u, v) => {
    const circles = [
      [0.36, 0.55, 0.145],
      [0.53, 0.45, 0.185],
      [0.71, 0.56, 0.13],
    ]
    for (const [cx, cy, r] of circles) {
      const dx = u - cx
      const dy = v - cy
      if (dx * dx + dy * dy <= r * r) return true
    }
    return u >= 0.23 && u <= 0.82 && v >= 0.57 && v <= 0.73
  }

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let bg = 0
      let cloud = 0
      for (let sy = 0; sy < ss; sy++) {
        for (let sx = 0; sx < ss; sx++) {
          const u = (x + (sx + 0.5) / ss) / size
          const v = (y + (sy + 0.5) / ss) / size
          if (insideRounded(u, v)) bg++
          if (insideCloud(u, v)) cloud++
        }
      }
      const total = ss * ss
      const alpha = bg / total
      if (alpha <= 0) continue

      const white = Math.min(1, cloud / Math.max(alpha, 1e-6))
      const index = (y * size + x) * 4
      rgba[index] = 255
      rgba[index + 1] = Math.round(255 * white + 85 * (1 - white))
      rgba[index + 2] = Math.round(255 * white)
      rgba[index + 3] = Math.round(255 * alpha)
    }
  }

  return encodePng(size, rgba)
}

function ensureTray() {
  if (tray) return
  try {
    tray = new Tray(nativeImage.createFromBuffer(createTrayIconPng(32)))
    tray.setToolTip('SoundCloud Mod')
    tray.setContextMenu(
      Menu.buildFromTemplate([
        { label: 'Открыть плеер', click: () => showWindow() },
        {
          label: 'Настройки',
          click: () => {
            showWindow()
            if (win) win.webContents.send('app:open-settings', 'launcher')
          },
        },
        { type: 'separator' },
        {
          label: 'Выход',
          click: () => {
            quitting = true
            app.quit()
          },
        },
      ]),
    )
    tray.on('click', () => {
      if (win && win.isVisible() && !win.isMinimized()) win.hide()
      else showWindow()
    })
  } catch (err) {
    console.error('Трей не создан:', err && err.message)
    tray = null
  }
}

function destroyTray() {
  if (!tray) return
  try {
    tray.destroy()
  } catch {}
  tray = null
}

function sendMediaKey(action) {
  if (!win || win.isDestroyed()) return
  const contents = win.webContents
  if (!contents || contents.isDestroyed()) return
  contents.send('media:key', action)
}

// Глобальные мультимедиа-клавиши работают, даже когда окно свёрнуто или
// скрыто в трей. Media Session остаётся основным каналом для оверлея Windows,
// а globalShortcut — надёжным запасным путём для клавиатуры.
function registerMediaShortcuts() {
  if (mediaShortcutsRegistered) return

  for (const [accelerator, action] of MEDIA_SHORTCUTS) {
    try {
      if (globalShortcut.isRegistered(accelerator)) continue
      const ok = globalShortcut.register(accelerator, () => sendMediaKey(action))
      if (!ok) console.warn('Мультимедиа-клавиша не зарегистрирована:', accelerator)
    } catch (err) {
      console.warn('Мультимедиа-клавиша:', accelerator, err && err.message)
    }
  }

  mediaShortcutsRegistered = true
}

function unregisterMediaShortcuts() {
  if (!mediaShortcutsRegistered) return
  for (const [accelerator] of MEDIA_SHORTCUTS) {
    try {
      if (globalShortcut.isRegistered(accelerator)) globalShortcut.unregister(accelerator)
    } catch {}
  }
  mediaShortcutsRegistered = false
}

function showWindow() {
  if (!win || win.isDestroyed()) {
    createWindow()
    return
  }
  if (win.isMinimized()) win.restore()
  win.show()
  win.focus()
}

function applyAutostart(enabled) {
  const value = Boolean(enabled)
  if (autostartApplied === value) return
  autostartApplied = value
  try {
    app.setLoginItemSettings({
      openAtLogin: value,
      openAsHidden: value,
      path: process.execPath,
      args: app.isPackaged ? ['--hidden'] : [__dirname, '--hidden'],
    })
  } catch (err) {
    console.error('Автозапуск:', err && err.message)
  }
}

function applySettings(settings) {
  if (win && !win.isDestroyed()) win.setAlwaysOnTop(Boolean(settings.alwaysOnTop))
  if (settings.closeToTray || settings.startMinimized) ensureTray()
  else destroyTray()
  applyAutostart(settings.launchAtLogin)
  if (!settings.discordEnabled) {
    if (rpc) {
      rpc.clearActivity()
      rpc.stop()
      rpc = null
    }
    sendRpcState({ connected: false, reason: 'disabled' })
    return
  }
  if (rpc && lastActivityPayload) rpc.setActivity(buildActivity(lastActivityPayload))
}

function saveWindowBounds() {
  if (!win || win.isDestroyed()) return
  if (!getSettings().rememberBounds) return
  if (win.isFullScreen()) return
  try {
    const bounds = win.getNormalBounds()
    if (!bounds || bounds.width < 200 || bounds.height < 200) return
    saveConfig({
      window: {
        width: bounds.width,
        height: bounds.height,
        x: bounds.x,
        y: bounds.y,
        maximized: win.isMaximized(),
      },
    })
  } catch {}
}

function scheduleBoundsSave() {
  clearTimeout(boundsTimer)
  boundsTimer = setTimeout(saveWindowBounds, 600)
}

function restoredWindowOptions() {
  if (!getSettings().rememberBounds) return {}
  const saved = config.window
  if (!saved) return {}

  const options = {}
  if (Number.isFinite(saved.width) && saved.width >= 700) options.width = saved.width
  if (Number.isFinite(saved.height) && saved.height >= 500) options.height = saved.height
  if (Number.isFinite(saved.x)) options.x = saved.x
  if (Number.isFinite(saved.y)) options.y = saved.y
  return options
}

/* --------------------------------------------------- медиа-прокси SoundCloud */

const mediaProxy = {
  server: null,
  port: 0,
  starting: null,
  cnames: new Map(),
}

async function mediaCdnCname(host) {
  const cached = mediaProxy.cnames.get(host)
  if (cached && Date.now() - cached.at < 10 * 60 * 1000) return cached.cname

  try {
    const names = await dns.promises.resolveCname(host)
    const cname = (names || []).find((name) => /\.cloudfront\.net$/i.test(name))
    if (cname) {
      mediaProxy.cnames.set(host, { cname, at: Date.now() })
      return cname
    }
  } catch {}

  const fallback = MEDIA_CDN_FALLBACKS[host]
  if (fallback) return fallback
  return host
}

function mediaProxyBase(host = '') {
  return `http://127.0.0.1:${mediaProxy.port}/sc-media${host ? `/${host}` : ''}`
}

function proxyMediaUrl(raw) {
  if (!raw || !mediaProxy.port) return raw
  try {
    const url = new URL(raw)
    if (!isMediaHost(url.hostname)) return raw
    return mediaProxyBase(url.hostname) + url.pathname + url.search
  } catch {
    return raw
  }
}

function proxyResponseHeaders(upstream) {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
    'Access-Control-Allow-Headers': 'Range, Accept, Origin, Referer, User-Agent, Content-Type',
    'Access-Control-Expose-Headers': '*',
    'Content-Type': upstream.headers['content-type'] || 'application/octet-stream',
  }
  for (const key of [
    'content-length',
    'content-range',
    'accept-ranges',
    'etag',
    'last-modified',
    'cache-control',
  ]) {
    const value = upstream.headers[key]
    if (value != null) headers[key] = value
  }
  return headers
}

async function handleMediaProxy(req, res) {
  const cors = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
    'Access-Control-Allow-Headers': 'Range, Accept, Origin, Referer, User-Agent, Content-Type',
    'Access-Control-Expose-Headers': '*',
  }

  if (req.method === 'OPTIONS') {
    res.writeHead(204, cors)
    res.end()
    return
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, cors)
    res.end()
    return
  }
  const prefix = '/sc-media/'
  if (!req.url || !req.url.startsWith(prefix)) {
    res.writeHead(404, cors)
    res.end('Not found')
    return
  }

  const rest = req.url.slice(prefix.length)
  const slash = rest.indexOf('/')
  const host = slash > 0 ? rest.slice(0, slash) : ''
  if (!host || !isMediaHost(host)) {
    res.writeHead(404, cors)
    res.end('Not found')
    return
  }

  const upstreamPath = rest.slice(slash)
  const cname = await mediaCdnCname(host)
  const headers = {
    Host: host,
    'User-Agent': UA,
    Accept: req.headers.accept || '*/*',
    'Accept-Encoding': 'identity',
  }
  if (req.headers.range) headers.Range = req.headers.range
  if (req.headers['if-none-match']) headers['If-None-Match'] = req.headers['if-none-match']
  if (req.headers['if-modified-since']) {
    headers['If-Modified-Since'] = req.headers['if-modified-since']
  }

  const upstream = https.request({
    host: cname,
    servername: cname,
    port: 443,
    path: upstreamPath,
    method: req.method,
    headers,
    timeout: 60000,
  })

  let closed = false
  res.on('close', () => {
    closed = true
    if (!res.writableEnded) upstream.destroy()
  })

  upstream.on('response', (upstreamRes) => {
    const status = upstreamRes.statusCode || 502
    const headersOut = proxyResponseHeaders(upstreamRes)

    if (/mpegurl|m3u8/i.test(headersOut['Content-Type'])) {
      const chunks = []
      upstreamRes.on('data', (chunk) => chunks.push(chunk))
      upstreamRes.on('end', () => {
        if (closed) return
        let body = Buffer.concat(chunks).toString('utf8')
        for (const mediaHost of MEDIA_HOSTS) {
          body = body.split(`https://${mediaHost}`).join(mediaProxyBase(mediaHost))
          body = body.split(`http://${mediaHost}`).join(mediaProxyBase(mediaHost))
        }
        const buffer = Buffer.from(body, 'utf8')
        delete headersOut['content-length']
        headersOut['Content-Length'] = String(buffer.length)
        res.writeHead(status, headersOut)
        res.end(req.method === 'HEAD' ? undefined : buffer)
      })
      upstreamRes.on('error', () => {
        if (!res.headersSent) {
          res.writeHead(502, cors)
          res.end()
        }
      })
      return
    }

    res.writeHead(status, headersOut)
    if (req.method === 'HEAD') {
      upstreamRes.resume()
      res.end()
      return
    }
    upstreamRes.pipe(res)
  })

  upstream.on('timeout', () => upstream.destroy(new Error('media upstream timeout')))
  upstream.on('error', (error) => {
    if (res.headersSent) {
      res.destroy(error)
      return
    }
    res.writeHead(502, { ...cors, 'Content-Type': 'text/plain; charset=utf-8' })
    res.end('Media proxy error: ' + (error && error.message ? error.message : 'unknown'))
  })
  upstream.end()
}

function startMediaProxy() {
  if (mediaProxy.server) return Promise.resolve(mediaProxy.port)
  if (mediaProxy.starting) return mediaProxy.starting

  mediaProxy.starting = new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      handleMediaProxy(req, res).catch((error) => {
        if (!res.headersSent) {
          res.writeHead(502, { 'Content-Type': 'text/plain; charset=utf-8' })
        }
        try {
          res.end('Media proxy error')
        } catch {}
        console.error('[media-proxy]', error && error.message)
      })
    })

    server.on('clientError', (_error, socket) => {
      try {
        socket.destroy()
      } catch {}
    })

    server.on('error', (error) => {
      console.error('[media-proxy] server error:', error && error.message)
      mediaProxy.starting = null
      resolve(0)
    })

    server.listen(0, '127.0.0.1', () => {
      mediaProxy.port = server.address().port
      mediaProxy.server = server
      resolve(mediaProxy.port)
    })
  })

  return mediaProxy.starting
}

/* -------------------------------------------------------------------- окно */

const APP_INDEX_PATH = path.resolve(path.join(__dirname, 'src', 'index.html'))

// Наружу открываем только https-ссылки: file://, javascript:, data: и
// прочие схемы не должны попадать в системный браузер.
function safeExternalUrl(raw) {
  try {
    const url = new URL(String(raw || '').trim())
    if (url.protocol !== 'https:') return ''
    if (url.username || url.password) return ''
    return url.toString()
  } catch {
    return ''
  }
}

// Навигация внутри приложения разрешена только на локальный index.html.
function isInternalAppUrl(raw) {
  try {
    const url = new URL(String(raw || ''))
    if (url.protocol !== 'file:') return false
    const target = path.resolve(fileURLToPath(url))
    return target.toLowerCase() === APP_INDEX_PATH.toLowerCase()
  } catch {
    return false
  }
}

/**
 * CDN SoundCloud (playback.media-streaming.soundcloud.cloud, *.sndcdn.com)
 * не отдаёт Access-Control-Allow-Origin, из-за чего hls.js в renderer
 * ловит CORS-ошибку. Добавляем заголовок сами — только для медиа-доменов.
 */
function installMediaCorsBypass() {
  session.defaultSession.webRequest.onHeadersReceived(
    {
      urls: [
        'https://*.sndcdn.com/*',
        'https://*.soundcloud.cloud/*',
        'https://api-v2.soundcloud.com/*',
      ],
    },
    (details, callback) => {
      const headers = details.responseHeaders || {}
      for (const key of Object.keys(headers)) {
        if (/^access-control-allow-origin$/i.test(key)) delete headers[key]
      }
      headers['Access-Control-Allow-Origin'] = ['*']
      callback({ responseHeaders: headers })
    },
  )
}

function createWindow() {
  const settings = getSettings()
  const restored = restoredWindowOptions()

  win = new BrowserWindow({
    width: 1240,
    height: 840,
    minWidth: 900,
    minHeight: 620,
    ...restored,
    show: false,
    frame: false,
    backgroundColor: '#08080a',
    title: 'SoundCloud Mod',
    icon: ICON_PNG,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false,
      autoplayPolicy: 'no-user-gesture-required',
    },
  })

  win.setAlwaysOnTop(Boolean(settings.alwaysOnTop))

  win.loadFile(path.join(__dirname, 'src', 'index.html'))

  win.once('ready-to-show', () => {
    if (SELF_TEST) {
      if (process.argv.includes('--shots')) win.showInactive()
      return
    }

    // Фоновые сервисы не должны задерживать первый кадр интерфейса.
    setImmediate(() => initRpc())

    if (HIDDEN_START || settings.startMinimized) {
      ensureTray()
      return
    }
    win.show()
    if (config.window && config.window.maximized && settings.rememberBounds) win.maximize()
  })

  win.on('maximize', () => {
    win.webContents.send('win:state', { maximized: true })
    scheduleBoundsSave()
  })
  win.on('unmaximize', () => {
    win.webContents.send('win:state', { maximized: false })
    scheduleBoundsSave()
  })

  win.on('resize', scheduleBoundsSave)
  win.on('move', scheduleBoundsSave)

  win.on('close', (event) => {
    saveWindowBounds()
    if (quitting) return
    if (getSettings().closeToTray) {
      event.preventDefault()
      win.hide()
      ensureTray()
    }
  })

  win.webContents.setWindowOpenHandler(({ url }) => {
    const safe = safeExternalUrl(url)
    if (safe) shell.openExternal(safe)
    return { action: 'deny' }
  })

  win.webContents.on('will-navigate', (event, url) => {
    if (isInternalAppUrl(url)) return
    event.preventDefault()
    const safe = safeExternalUrl(url)
    if (safe) shell.openExternal(safe)
  })

  win.on('closed', () => {
    win = null
  })
}

/* ------------------------------------------------------------- updates */

let updateCache = null
let updateCheckedAt = 0
let updateCheckPromise = null

function versionParts(value) {
  return String(value || '')
    .trim()
    .replace(/^v/i, '')
    .split(/[.+-]/)
    .map((part) => {
      const number = Number.parseInt(part, 10)
      return Number.isFinite(number) ? number : 0
    })
}

function isNewerVersion(candidate, current) {
  const next = versionParts(candidate)
  const now = versionParts(current)
  const length = Math.max(next.length, now.length)
  for (let index = 0; index < length; index += 1) {
    const a = next[index] || 0
    const b = now[index] || 0
    if (a !== b) return a > b
  }
  return false
}

function updateResultFromTag(tag, current) {
  const version = String(tag || '').replace(/^v/i, '')
  return {
    available: isNewerVersion(version, current),
    current,
    version,
    tag: String(tag || ''),
    url: `https://github.com/${UPDATE_REPO}/releases/tag/${encodeURIComponent(tag)}`,
  }
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 8000) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    return await net.fetch(url, { ...options, signal: controller.signal })
  } finally {
    clearTimeout(timer)
  }
}

async function fetchLatestReleaseTag() {
  const headers = {
    'User-Agent': `SoundCloudMod/${app.getVersion()} (update check)`,
    Accept: 'text/html,application/xhtml+xml',
  }
  const response = await fetchWithTimeout(UPDATE_LATEST_URL, {
    headers,
    redirect: 'follow',
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)

  const finalUrl = response.url || ''
  const direct = finalUrl.match(/\/releases\/tag\/([^/?#]+)/i)
  if (direct) return decodeURIComponent(direct[1])

  // Electron net.fetch может не отдать конечный URL после редиректа,
  // поэтому ищем ссылку на тег в HTML страницы релиза. Берём только
  // версионные теги, чтобы не поймать служебный шаблон route-pattern.
  const html = await response.text()
  const bodyMatch = html.match(/\/releases\/tag\/(v?\d[0-9A-Za-z._-]*)/i)
  if (bodyMatch) return decodeURIComponent(bodyMatch[1])

  // Крайний случай — читаем Atom-ленту релизов.
  const atom = await fetchWithTimeout(UPDATE_ATOM_URL, {
    headers: { ...headers, Accept: 'application/atom+xml' },
  })
  if (!atom.ok) throw new Error(`HTTP ${atom.status}`)
  const xml = await atom.text()
  const match = xml.match(/<link[^>]+href="[^"]*\/releases\/tag\/([^"]+)"/i)
  if (!match) throw new Error('Не удалось найти релиз')
  return decodeURIComponent(match[1])
}

async function checkForUpdates({ force = false } = {}) {
  const current = app.getVersion()

  if (SELF_TEST) return { available: false, current, skipped: true }
  if (!app.isPackaged && process.env.SC_UPDATE_CHECK !== '1') {
    return { available: false, current, skipped: true }
  }

  if (!force && updateCache && Date.now() - updateCheckedAt < UPDATE_CACHE_MS) {
    return updateCache
  }
  if (updateCheckPromise) return updateCheckPromise

  updateCheckPromise = (async () => {
    try {
      const tag = UPDATE_TEST_TAG || (await fetchLatestReleaseTag())
      const result = updateResultFromTag(tag, current)
      updateCache = result
      updateCheckedAt = Date.now()
      return result
    } catch (err) {
      return {
        available: false,
        current,
        error: (err && err.message) || 'update check failed',
      }
    } finally {
      updateCheckPromise = null
    }
  })()

  return updateCheckPromise
}

/* --------------------------------------------------------------------- IPC */

ipcMain.handle('sc:search', async (_event, payload) => {
  const { q, offset = 0 } = payload || {}
  const query = String(q || '').trim()
  if (!query) {
    return {
      tracks: [],
      users: [],
      playlists: [],
      next: false,
      youtube: {
        configured: false,
        available: true,
        mode: 'keyless',
        tracks: [],
        error: '',
        warning: '',
      },
    }
  }

  const youtubeKey = String(config.youtubeApiKey || '').trim()
  const [tracksResult, usersResult, playlistsResult, youtubeResult] = await Promise.allSettled([
    apiGet(
      `/search/tracks?q=${encodeURIComponent(query)}&limit=30&offset=${offset}&linked_partitioning=1`,
    ),
    apiGet(
      `/search/users?q=${encodeURIComponent(query)}&limit=12&offset=0&linked_partitioning=1`,
    ),
    // Плейлисты показываем только на первой странице: отдельного
    // листания секции в интерфейсе нет.
    offset > 0
      ? Promise.resolve({ collection: [] })
      : apiGet(
          `/search/playlists?q=${encodeURIComponent(query)}&limit=12&offset=0&linked_partitioning=1`,
        ),
    // YouTube отдаём только для первой страницы: поиск в приложении
    // не листается, а дублировать выдачу при offset > 0 не нужно.
    offset > 0
      ? Promise.resolve({
          configured: Boolean(youtubeKey),
          available: true,
          mode: youtubeKey ? 'api' : 'keyless',
          tracks: [],
          error: '',
          warning: '',
        })
      : searchYouTube(query, youtubeKey),
  ])

  if (tracksResult.status !== 'fulfilled') throw tracksResult.reason

  const data = tracksResult.value
  const userData =
    usersResult.status === 'fulfilled' && usersResult.value
      ? usersResult.value
      : { collection: [] }
  const playlistData =
    playlistsResult.status === 'fulfilled' && playlistsResult.value
      ? playlistsResult.value
      : { collection: [] }

  const youtube =
    youtubeResult.status === 'fulfilled'
      ? youtubeResult.value
      : {
          configured: Boolean(youtubeKey),
          available: false,
          mode: youtubeKey ? 'api' : 'keyless',
          tracks: [],
          error: 'YouTube недоступен',
          warning: '',
        }

  return {
    tracks: (data.collection || []).map(mapTrack).filter(Boolean),
    users: (userData.collection || []).map(mapUser).filter(Boolean),
    playlists: normalizePlaylistCollection(playlistData),
    next: Boolean(data.next_href),
    youtube,
  }
})

ipcMain.handle('yt:bridge', async () => {
  const bridge = await ensureYoutubeBridge()
  return { url: bridge.url }
})

// Отдельная проверка YouTube для кнопки в настройках: не зависит от
// доступности SoundCloud и не ждёт его ответа.
ipcMain.handle('yt:search', async (_event, q) => {
  const query = String(q || '').trim() || 'lofi'
  return searchYouTube(query, config.youtubeApiKey)
})

ipcMain.handle('sc:resolve', async (_event, url) => {
  const data = await apiGet(`/resolve?url=${encodeURIComponent(url)}`)
  const kind = data.kind || data.type || 'unknown'
  if (kind === 'user') {
    return {
      kind,
      title: data.username || '',
      user: mapUser(data),
      tracks: [],
    }
  }
  if (kind === 'track') {
    return { kind, title: data.title, tracks: [mapTrack(data)].filter(Boolean) }
  }
  const list = data.tracks || data.collection || []
  return {
    kind,
    title: data.title || '',
    playlist: kind === 'playlist' ? mapPlaylist(data) : null,
    tracks: list.map(mapTrack).filter(Boolean),
  }
})

ipcMain.handle('sc:user:profile', async (_event, options = {}) => {
  const userId = Number(options.userId)
  if (!userId) throw new Error('Не выбран профиль')

  const limit = Math.min(Math.max(Number(options.limit) || 20, 1), 50)
  const cacheKey = `profile:${userId}:${limit}`
  if (!options.force) {
    const cached = cachedValue(profileCache, cacheKey)
    if (cached) return cached
  }

  const [raw, ids, feed, likes, followings, playlists, tracks] = await Promise.all([
    apiGet(`/users/${userId}`),
    followedIdsSafe(),
    userFeedPage(userId, 0, limit).catch(() => ({ items: [], next: false })),
    userLikesPage(userId, 0, 3).catch(() => ({ tracks: [], next: false })),
    userFollowPage(userId, 'followings', 0, 3).catch(() => ({ users: [], next: false })),
    userPlaylistsPage(userId, 0, 30).catch(() => ({ playlists: [], next: false })),
    userTracks(userId, 0, 30).catch(() => ({ tracks: [], next: false })),
  ])

  const user = mapUser(raw)
  if (!user) throw new Error('Профиль пользователя не найден')

  const feedItems = feed.items.length
    ? feed.items
    : tracks.tracks.map((track) => ({
        ...track,
        feedAt: track.createdAt,
        feedType: 'track',
      }))

  const payload = {
    user,
    isSelf: Boolean(config.account && String(config.account.id) === String(userId)),
    following: ids ? ids.has(String(userId)) : false,
    feed: feedItems,
    feedNext: Boolean(feed.next),
    feedNextHref: feed.nextHref || '',
    tracks: tracks.tracks,
    tracksNext: Boolean(tracks.next),
    tracksNextHref: tracks.nextHref || '',
    likes: likes.tracks,
    likesNext: Boolean(likes.next),
    likesNextHref: likes.nextHref || '',
    followings: markFollowing(followings.users, ids),
    followingsNext: Boolean(followings.next),
    followingsNextHref: followings.nextHref || '',
    playlists: playlists.playlists,
    playlistsNext: Boolean(playlists.next),
    playlistsNextHref: playlists.nextHref || '',
  }

  return storeCached(profileCache, cacheKey, payload, PROFILE_CACHE_TTL, 40)
})

ipcMain.handle('sc:user:list', async (_event, options = {}) => {
  const userId = Number(options.userId)
  if (!userId) throw new Error('Не выбран профиль')

  const kind = String(options.kind || 'followings')
  const offset = Math.max(Number(options.offset) || 0, 0)
  const limit = Math.min(Math.max(Number(options.limit) || 30, 1), 100)
  const cursor = String(options.cursor || '')

  if (kind === 'likes') return userLikesPage(userId, offset, limit, cursor)
  if (kind === 'feed') return userFeedPage(userId, offset, limit, cursor)
  if (kind === 'reposts') {
    const page = await userFeedPage(userId, offset, limit, cursor)
    return {
      items: page.items.filter((item) => item.repostBy),
      next: page.next,
      nextHref: page.nextHref,
      offset,
    }
  }
  if (kind === 'followers' || kind === 'followings') {
    const page = await userFollowPage(userId, kind, offset, limit, cursor)
    const ids = await followedIdsSafe()
    return { ...page, users: markFollowing(page.users, ids) }
  }

  throw new Error('Неизвестный список профиля')
})

ipcMain.handle('sc:user:repost', async (_event, options = {}) => {
  const trackId = Number(options.trackId)
  if (!trackId) throw new Error('Не выбран трек')
  return setTrackRepost(trackId, Boolean(options.reposted))
})

ipcMain.handle('sc:user:get', async (_event, options = {}) => {
  const userId = Number(options.userId)
  if (!userId) throw new Error('Не выбран артист')

  const limit = Math.min(Math.max(Number(options.limit) || 30, 1), 50)
  const cacheKey = `artist:${userId}:${limit}`
  if (!options.force) {
    const cached = cachedValue(profileCache, cacheKey)
    if (cached) return cached
  }

  const [raw, page] = await Promise.all([
    apiGet(`/users/${userId}`),
    userTracks(userId, 0, limit),
  ])

  const artist = mapUser(raw)
  if (!artist) throw new Error('Профиль артиста не найден')

  const payload = {
    artist,
    tracks: page.tracks,
    next: page.next,
    offset: page.offset,
    following: await followsUser(userId),
  }

  return storeCached(profileCache, cacheKey, payload, PROFILE_CACHE_TTL, 40)
})

ipcMain.handle('sc:user:tracks', async (_event, options = {}) => {
  const userId = Number(options.userId)
  if (!userId) throw new Error('Не выбран артист')
  const offset = Math.max(Number(options.offset) || 0, 0)
  const limit = Math.min(Math.max(Number(options.limit) || 30, 1), 50)
  return userTracks(userId, offset, limit, String(options.cursor || ''))
})

ipcMain.handle('sc:user:playlists', async (_event, options = {}) => {
  const userId = Number(options.userId)
  if (!userId) throw new Error('Не выбран профиль')
  const offset = Math.max(Number(options.offset) || 0, 0)
  const limit = Math.min(Math.max(Number(options.limit) || 30, 1), 50)
  return userPlaylistsPage(userId, offset, limit, String(options.cursor || ''))
})

ipcMain.handle('sc:account:playlists', async (_event, options = {}) => {
  const kind = options && options.kind === 'liked' ? 'liked' : 'own'
  const offset = Math.max(Number(options && options.offset) || 0, 0)
  const limit = Math.min(Math.max(Number(options && options.limit) || 50, 1), 100)
  return accountPlaylistsPage(kind, offset, limit)
})

ipcMain.handle('sc:playlist', async (_event, options = {}) => {
  const id = Number(options && (options.id || options.playlistId || options))
  return getPlaylistData(id, { force: Boolean(options && options.force) })
})

ipcMain.handle('sc:user:follow', async (_event, options = {}) => {
  const userId = Number(options.userId)
  if (!userId) throw new Error('Не выбран артист')
  return setFollow(userId, Boolean(options.following))
})

ipcMain.handle('sc:account:get', () => publicAccount())

ipcMain.handle('sc:account:resolve', async (_event, input) => {
  const url = normalizeProfileInput(input)
  const data = await apiGet(`/resolve?url=${encodeURIComponent(url)}`)
  const kind = data.kind || data.type || ''
  if (kind !== 'user') {
    throw new Error('Это не профиль — нужна ссылка вида soundcloud.com/ник')
  }
  const account = mapUser(data)
  if (!account) throw new Error('Профиль SoundCloud не найден')
  return account
})

ipcMain.handle('sc:account:set', (_event, account) => {
  const current = config.account
  const sameUser = current && account && String(current.id) === String(account.id)
  const next =
    account && account.id
      ? {
          id: account.id,
          username: String(account.username || ''),
          name: String(account.name || ''),
          permalink: String(account.permalink || ''),
          avatar: String(account.avatar || ''),
          followers: Number(account.followers) || 0,
          tracks: Number(account.tracks) || 0,
          likes: Number(account.likes) || 0,
        }
      : null

  // Если профиль тот же, сохраняем OAuth-токен от входа в SoundCloud.
  if (next && sameUser && current.token) next.token = current.token

  saveConfig({ account: next })
  resetPlaylistLikeCache()
  return publicAccount()
})

ipcMain.handle('sc:account:clear', () => {
  saveConfig({ account: null })
  resetPlaylistLikeCache()
  return null
})

ipcMain.handle('sc:account:login', async () => {
  const account = await openSoundCloudLogin()
  resetPlaylistLikeCache()
  return account
})

ipcMain.handle('sc:account:logout', () => {
  if (config.account && (config.account.token || config.account.tokenEnc)) {
    const { token, tokenEnc, ...rest } = config.account
    saveConfig({ account: rest })
  }
  closeWriteWindow()
  resetPlaylistLikeCache()
  return publicAccount()
})

ipcMain.handle('sc:playlist:like-status', async (_event, options = {}) => {
  const id = Number(options.playlistId || options.id || options)
  if (!id) return { authenticated: false, liked: false }
  return fetchPlaylistLikeStatus(id, Boolean(options.force))
})

ipcMain.handle('sc:playlist:like-set', async (_event, options = {}) => {
  const id = Number(options.playlistId)
  if (!id) throw new Error('Не выбран плейлист')
  return setPlaylistLike(id, Boolean(options.liked))
})

ipcMain.handle('sc:like:status', async (_event, trackId) => {
  const id = Number(trackId)
  if (!id) return { authenticated: false, liked: false }
  return fetchLikeStatus(id)
})

ipcMain.handle('sc:like:set', async (_event, options = {}) => {
  const id = Number(options.trackId)
  if (!id) throw new Error('Не выбран трек')
  return setLike(id, Boolean(options.liked))
})

ipcMain.handle('sc:comments:get', async (_event, options = {}) => {
  return getTrackComments(options.trackId, options.offset, options.limit)
})

ipcMain.handle('sc:comments:post', async (_event, options = {}) => {
  return postTrackComment(options.trackId, options.body, options.timestamp)
})

ipcMain.handle('sc:account:likes', async (_event, options = {}) => {
  const userId = options.userId || (config.account && config.account.id)
  if (!userId) throw new Error('Аккаунт не подключён')
  const limit = Math.min(Math.max(Number(options.limit) || 48, 1), 100)
  const offset = Math.max(Number(options.offset) || 0, 0)
  const data = await apiGet(
    `/users/${userId}/likes?limit=${limit}&offset=${offset}&linked_partitioning=1`,
  )
  const tracks = (data.collection || [])
    .map((item) => mapTrack(item && item.track ? item.track : null))
    .filter(Boolean)
  return { tracks, next: Boolean(data.next_href), offset }
})

ipcMain.handle('sc:wave', async (_event, options = {}) => {
  const userId = options.userId || (config.account && config.account.id)
  const recentIds = new Set(
    (Array.isArray(options.recentIds) ? options.recentIds : [])
      .slice(0, 300)
      .map((value) => String(value))
      .filter(Boolean),
  )
  return buildMyWave(userId, Boolean(options.force), recentIds)
})

ipcMain.handle('sc:stream', async (_event, id, options = {}) =>
  getStream(id, getSettings().quality, options),
)

ipcMain.handle('lyrics:get', async (_event, options = {}) => {
  const title = String(options.title || '').trim()
  const artist = String(options.artist || '').trim()
  const durationMs = Number(options.durationMs) || 0
  if (!title) return { found: false, instrumental: false }
  return findLyrics(title, artist, durationMs > 0 ? Math.round(durationMs / 1000) : 0)
})

ipcMain.handle('sc:client-id', async () => {
  if (config.clientId) clientIdCache = config.clientId
  const id = await getClientId()
  return { clientId: id }
})

ipcMain.handle('rpc:update', (_event, payload) => {
  lastActivityPayload = payload
  if (!getSettings().discordEnabled) return { ok: false, disabled: true }
  const activity = buildActivity(payload)
  if (process.env.SC_RPC_DEBUG === '1') {
    console.log('[rpc-activity]', JSON.stringify(activity))
  }
  if (rpc) rpc.setActivity(activity)
  return { ok: Boolean(rpc && rpc.connected) }
})

ipcMain.handle('rpc:clear', () => {
  lastActivityPayload = null
  if (rpc) rpc.clearActivity()
  return { ok: true }
})

ipcMain.handle('rpc:status', () => {
  if (!getSettings().discordEnabled) return { connected: false, reason: 'disabled' }
  const appId = effectiveDiscordAppId()
  return {
    connected: Boolean(rpc && rpc.connected),
    reason: appId ? undefined : 'no-app-id',
    appId,
    usingDefault: !config.discordAppId,
  }
})

ipcMain.handle('rpc:reconnect', () => {
  initRpc()
  return { connected: Boolean(rpc && rpc.connected) }
})

function settingsPayload() {
  const settings = getSettings()
  return {
    settings,
    discord: {
      appId: config.discordAppId || '',
      asset: config.largeImageKey || '',
      defaultAppId: DEFAULT_DISCORD_CLIENT_ID,
      usingDefault: !config.discordAppId,
      enabled: getSettings().discordEnabled,
      modUrl: MOD_GITHUB_URL,
    },
    soundcloud: {
      manualClientId: config.clientId || '',
      activeClientId: clientIdCache ? clientIdCache.slice(0, 6) + '…' : '',
    },
    youtube: {
      apiKey: config.youtubeApiKey || '',
      configured: Boolean(String(config.youtubeApiKey || '').trim()),
      available: true,
    },
    versions: {
      app: app.getVersion(),
      electron: process.versions.electron || '',
      chrome: process.versions.chrome || '',
      node: process.versions.node || '',
    },
    paths: { root: app.isPackaged ? path.dirname(process.execPath) : __dirname, config: CONFIG_PATH },
  }
}

ipcMain.handle('settings:get', () => settingsPayload())

ipcMain.handle('settings:set', (_event, payload = {}) => {
  const patch = payload && payload.settings ? payload.settings : {}
  const discord = payload && payload.discord
  const soundcloud = payload && payload.soundcloud
  const youtube = payload && payload.youtube
  const beforeSettings = getSettings()
  let appIdChanged = false

  if (discord) {
    const before = config.discordAppId
    saveConfig({
      discordAppId: String(discord.appId == null ? config.discordAppId : discord.appId).trim(),
      largeImageKey: String(discord.asset == null ? config.largeImageKey : discord.asset).trim(),
    })
    appIdChanged = config.discordAppId !== before
  }

  if (soundcloud && typeof soundcloud.clientId === 'string') {
    const value = soundcloud.clientId.trim()
    if (value !== config.clientId) {
      saveConfig({ clientId: value })
      clientIdCache = value
    }
  }

  if (youtube && typeof youtube.apiKey === 'string') {
    const value = youtube.apiKey.trim()
    if (value !== config.youtubeApiKey) saveConfig({ youtubeApiKey: value })
  }

  if (patch && Object.keys(patch).length) {
    const settings = sanitizeSettings(patch)
    saveConfig({ settings })
    applySettings(settings)
  }

  const afterSettings = getSettings()
  if (appIdChanged || afterSettings.discordEnabled !== beforeSettings.discordEnabled) {
    initRpc()
  }

  return settingsPayload()
})

ipcMain.handle('settings:reset', () => {
  saveConfig({ settings: { ...SETTINGS_DEFAULTS } })
  applySettings(getSettings())
  initRpc()
  return settingsPayload()
})

ipcMain.handle('soundcloud:refresh', async () => {
  clientIdCache = ''
  try {
    await getClientId(true)
  } catch (err) {
    return { ok: false, error: err && err.message, payload: settingsPayload() }
  }
  return { ok: true, payload: settingsPayload() }
})

ipcMain.handle('config:open', async () => {
  await shell.openPath(path.dirname(CONFIG_PATH))
  return { ok: true }
})

ipcMain.handle('win:action', (_event, action) => {
  if (!win) return { ok: false }
  if (action === 'minimize') win.minimize()
  else if (action === 'maximize') {
    if (win.isMaximized()) win.unmaximize()
    else win.maximize()
  } else if (action === 'close') win.close()
  return { ok: true, maximized: win.isMaximized() }
})

ipcMain.handle('app:open-external', async (_event, url) => {
  const safe = safeExternalUrl(url)
  if (safe) await shell.openExternal(safe)
  return { ok: Boolean(safe) }
})

ipcMain.handle('app:check-updates', (_event, options = {}) =>
  checkForUpdates({ force: Boolean(options && options.force) }),
)

/* --------------------------------------------------------------- self-test */

async function runSelfTest() {
  const lines = []
  const out = (...args) => {
    const line = args.join(' ')
    lines.push(line)
    console.log('[self-test]', line)
  }
  try {
    const id = await getClientId()
    out('client_id:', id ? id.slice(0, 6) + '…(' + id.length + ')' : 'нет')

    const data = await apiGet('/search/tracks?q=lofi&limit=3&offset=0')
    const tracks = (data.collection || []).map(mapTrack).filter(Boolean)
    out('tracks found:', tracks.length)
    if (tracks[0]) out('first track:', tracks[0].title, '|', tracks[0].user, '|', tracks[0].duration + 'ms')

    if (tracks[0]) {
      const stream = await getStream(tracks[0].id)
      out('stream:', stream.protocol, '| bitrate:', stream.bitrate, '|', stream.url.slice(0, 44) + '…')

      const low = await getStream(tracks[0].id, 'low')
      out('stream low:', low.protocol, '| bitrate:', low.bitrate)
    }

    let testUserId = null
    try {
      const profileUrl = (config.account && config.account.permalink) || 'https://soundcloud.com/odesza'
      const user = await apiGet(`/resolve?url=${encodeURIComponent(profileUrl)}`)
      testUserId = user.id
      out('account resolve:', user.kind, user.username, 'id=' + user.id)
      const likes = await apiGet(
        `/users/${user.id}/likes?limit=5&offset=0&linked_partitioning=1`,
      )
      const list = (likes.collection || []).map((item) => item && item.track).filter(Boolean)
      out('account likes:', list.length, list[0] ? '| ' + list[0].title : '')

      if (list[0]) {
        const likeState = await fetchLikeStatus(list[0].id)
        out('like status:', JSON.stringify(likeState))
      }
    } catch (err) {
      out('account check failed:', err && err.message)
    }

    try {
      const wave = await buildMyWave(testUserId, true)
      out(
        'wave:',
        wave.tracks.length + ' tracks',
        '| seeds:',
        wave.seeds.length,
        '| likes:',
        wave.totalLikes,
        wave.tracks[0] ? '| ' + wave.tracks[0].title + ' — ' + wave.tracks[0].user : '',
      )
    } catch (err) {
      out('wave check failed:', err && err.message)
    }

    out('tray icon png bytes:', createTrayIconPng(32).length)

    const before = getSettings()
    const applied = sanitizeSettings({ theme: 'midnight', quality: 'low', seekStep: 10 })
    saveConfig({ settings: applied })
    applySettings(applied)
    out('settings round-trip:', applied.theme, applied.quality, applied.seekStep)
    saveConfig({ settings: before })
    applySettings(before)

    const rendered = await win.webContents.executeJavaScript(
      '({ rows: document.querySelectorAll(".row").length, bars: document.querySelectorAll(".wave-bars i").length, bridge: typeof window.scApi, hls: typeof window.Hls, title: document.title, theme: document.documentElement.dataset.theme, settingsSections: document.querySelectorAll(".settings-nav button").length, toggles: document.querySelectorAll(".switch").length, logo: (() => { const img = document.querySelector(".brand-logo"); return img ? [img.complete, img.naturalWidth, img.naturalHeight] : null })(), waveTab: Boolean(document.querySelector("#navWave")), likeBtn: Boolean(document.querySelector("#likeBtn")), fxCanvas: Boolean(document.querySelector("#fxCanvas")), effectButtons: document.querySelectorAll(".effect-grid button").length, intensity: Boolean(document.querySelector("#effectIntensity")), accentSwatches: document.querySelectorAll(".accent-swatch").length, bgCards: document.querySelectorAll(".bg-card").length, backdropLayers: document.querySelectorAll(".app-backdrop-layer").length, oldStatusPills: Boolean(document.querySelector("#scTop, #rpc")) })',
    )
    out('renderer:', JSON.stringify(rendered))

    const settingsUi = await win.webContents.executeJavaScript(`(async () => {
      const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
      document.querySelector('#settingsBtn').click()
      await wait(500)
      const view = document.querySelector('#settingsView')
      const css = getComputedStyle(view)
      const box = view.getBoundingClientRect()
      const result = {
        visible: !view.hidden,
        display: css.display,
        visibility: css.visibility,
        opacity: css.opacity,
        zIndex: css.zIndex,
        position: css.position,
        box: [Math.round(box.width), Math.round(box.height)],
        themes: document.querySelectorAll('.theme-card').length,
        section: (document.querySelector('.set-section.active') || {}).dataset?.section,
        discordStatus: document.querySelector('#discordStatus').textContent,
        scStatus: document.querySelector('#scStatus').textContent,
        appIdField: document.querySelector('#cfgAppId').value,
      }
      document.querySelector('[data-section="launcher"]').click()
      await wait(250)
      result.launcherSection = (document.querySelector('.set-section.active') || {}).dataset?.section
      return result
    })()`)
    out('settings ui:', JSON.stringify(settingsUi))

    const startupUi = await win.webContents.executeJavaScript(`(() => {
      const root = document.documentElement
      const vars = {}
      ;['--accent', '--accent-soft', '--accent-2', '--on-accent', '--glow-a', '--glow-b', '--shadow-accent'].forEach((key) => {
        vars[key] = root.style.getPropertyValue(key) + ' | computed=' + getComputedStyle(root).getPropertyValue(key)
      })
      return {
        mono: document.body.classList.contains('monochrome'),
        filter: getComputedStyle(document.body).filter,
        accent: getComputedStyle(root).getPropertyValue('--accent').trim(),
        accentInline: root.style.getPropertyValue('--accent'),
        vars: vars,
        theme: root.dataset.theme,
        compact: document.body.classList.contains('compact'),
        hidePromo: document.body.classList.contains('hide-promo'),
      }
    })()`)
    out('startup appearance:', JSON.stringify(startupUi))

    const appearanceUi = await win.webContents.executeJavaScript(`(async () => {
      const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
      const result = {}
      document.querySelector('[data-section="appearance"]').click()
      await wait(300)
      result.section = (document.querySelector('.set-section.active') || {}).dataset?.section
      result.accentSwatches = document.querySelectorAll('.accent-swatch').length
      result.customColor = Boolean(document.querySelector('#accentCustom'))

      const ensureOff = async (key, cls) => {
        const el = document.querySelector('[data-setting="' + key + '"]')
        if (!el) return null
        if (document.body.classList.contains(cls)) {
          el.click()
          await wait(350)
        }
        return el
      }

      const mono = await ensureOff('monochrome', 'monochrome')
      if (mono) {
        mono.click()
        await wait(400)
        result.monochromeOn = document.body.classList.contains('monochrome')
        result.monochromeFilter = getComputedStyle(document.body).filter
        mono.click()
        await wait(400)
        result.monochromeOff = !document.body.classList.contains('monochrome')
      }

      const blue = document.querySelector('.accent-swatch[data-accent="#3b82f6"]')
      if (blue) {
        blue.click()
        await wait(400)
        result.accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()
      }
      const auto = document.querySelector('.accent-swatch[data-accent=""]')
      if (auto) {
        auto.click()
        await wait(400)
        result.accentAuto = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()
      }

      const compact = await ensureOff('compact', 'compact')
      if (compact) {
        compact.click()
        await wait(350)
        result.compactOn = document.body.classList.contains('compact')
        compact.click()
        await wait(350)
        result.compactOff = !document.body.classList.contains('compact')
      }

      const promo = await ensureOff('hidePromo', 'hide-promo')
      if (promo) {
        promo.click()
        await wait(350)
        result.hidePromoOn = document.body.classList.contains('hide-promo')
        promo.click()
        await wait(350)
        result.hidePromoOff = !document.body.classList.contains('hide-promo')
      }

      return result
    })()`)
    out('appearance ui:', JSON.stringify(appearanceUi))

    out('проверяю аккаунт и вкладку лайков…')
    const prevAccount = config.account
    const accountUi = await win.webContents.executeJavaScript(`(async () => {
      const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
      const result = {}
      document.querySelector('#setClose').click()
      await wait(300)
      document.querySelector('#homeBtn').click()
      await wait(250)
      document.querySelector('#accountBtn').click()
      await wait(400)
      result.panelOpen = !document.querySelector('#accountView').hidden
      const input = document.querySelector('#accInput')
      result.hasInput = Boolean(input)
      if (input) {
        input.value = 'odesza'
        document.querySelector('#accConnect').click()
      }
      await wait(8000)
      result.chip = document.querySelector('#accountName').textContent
      result.title = document.querySelector('#pageTitle').textContent
      result.sub = document.querySelector('#pageSub').textContent
      result.likesRows = document.querySelectorAll('#results .row').length
      result.syncVisible = !document.querySelector('#syncLikes').hidden
      const stored = await window.scApi.accountGet()
      result.stored = stored && stored.username

      document.querySelector('#navWave').click()
      for (let i = 0; i < 24; i++) {
        if (document.querySelectorAll('#results .row').length > 0) break
        await wait(500)
      }
      result.waveTitle = document.querySelector('#pageTitle').textContent
      result.waveSub = document.querySelector('#pageSub').textContent
      result.waveRows = document.querySelectorAll('#results .row').length
      result.waveRefresh = !document.querySelector('#waveRefresh').hidden
      result.waveSeedNote = Boolean(document.querySelector('.wave-seeds'))
      const waveRow = document.querySelector('#results .row')
      const waveTrackId = waveRow ? waveRow.dataset.id : ''
      if (waveRow) waveRow.click()
      await wait(5000)
      const waveAudio = document.querySelector('#audio')
      result.wavePlay = {
        paused: waveAudio.paused,
        time: Math.round(waveAudio.currentTime * 10) / 10,
        toast: document.querySelector('#toast').textContent,
      }

      result.likeBtn = Boolean(document.querySelector('#likeBtn'))
      result.likeStatus = waveTrackId
        ? await window.scApi.likeStatus(waveTrackId)
        : null
      if (result.likeStatus && !result.likeStatus.authenticated && waveTrackId) {
        document.querySelector('#likeBtn').click()
        await wait(500)
        result.likeToast = document.querySelector('#toast').textContent
        result.likeAccountOpen = !document.querySelector('#accountView').hidden
        if (result.likeAccountOpen) document.querySelector('#accClose').click()
        await wait(250)
      }

      document.querySelector('#homeBtn').click()
      await wait(350)
      result.waveCtaVisible = !document.querySelector('#waveCta').hidden

      document.querySelector('#accountBtn').click()
      await wait(350)
      const logout = document.querySelector('#accLogout')
      if (logout) logout.click()
      await wait(700)
      result.afterLogoutChip = document.querySelector('#accountName').textContent
      result.accAfter = await window.scApi.accountGet()
      return result
    })()`)
    out('account ui:', JSON.stringify(accountUi))
    saveConfig({ account: prevAccount })

    if (process.argv.includes('--shots')) {
      await win.webContents.executeJavaScript(`document.querySelector('#settingsBtn').click()`)
      await new Promise((resolve) => setTimeout(resolve, 600))
      const sections = ['appearance', 'launcher', 'playback', 'discord', 'soundcloud', 'about']
      for (const section of sections) {
        await win.webContents.executeJavaScript(
          `document.querySelector('[data-section="${section}"]').click()`,
        )
        await new Promise((resolve) => setTimeout(resolve, 900))
        await win.webContents.capturePage()
        await new Promise((resolve) => setTimeout(resolve, 200))
        const shot = await win.webContents.capturePage()
        fs.writeFileSync(
          path.join(path.dirname(CONFIG_PATH), `ui-${section}.png`),
          shot.toPNG(),
        )
      }
      out('screenshots saved:', sections.join(', '))
      await win.webContents.executeJavaScript(`document.querySelector('#setClose').click()`)
      await new Promise((resolve) => setTimeout(resolve, 250))
    }

    out('проверяю сохранение настроек из интерфейса…')
    const liveSave = await win.webContents.executeJavaScript(`(async () => {
      const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
      const originalTheme = document.documentElement.dataset.theme
      document.querySelector('#settingsBtn').click()
      await wait(400)
      document.querySelector('[data-section="appearance"]').click()
      await wait(250)
      document.querySelector('.theme-card[data-theme="neon"]').click()
      await wait(800)
      const result = {
        theme: document.documentElement.dataset.theme,
        activeCard: (document.querySelector('.theme-card.active') || {}).dataset?.theme,
      }
      document.querySelector('[data-section="launcher"]').click()
      await wait(250)
      const sw = document.querySelector('.switch[data-setting="alwaysOnTop"]')
      sw.click()
      await wait(700)
      result.alwaysOnTopOn = sw.getAttribute('aria-checked')
      sw.click()
      await wait(700)
      result.alwaysOnTopOff = sw.getAttribute('aria-checked')
      document.querySelector('[data-section="appearance"]').click()
      await wait(250)
      document.querySelector('.theme-card[data-theme="' + originalTheme + '"]').click()
      await wait(800)
      result.themeBack = document.documentElement.dataset.theme
      document.querySelector('#setClose').click()
      await wait(250)
      result.closed = document.querySelector('#settingsView').hidden
      return result
    })()`)
    out('settings live:', JSON.stringify(liveSave))

    try {
      const saved = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'))
      out(
        'config on disk:',
        'theme=' + saved.settings.theme,
        'alwaysOnTop=' + saved.settings.alwaysOnTop,
        'rememberBounds=' + saved.settings.rememberBounds,
        'discordAppId=' + (saved.discordAppId || '—'),
      )
    } catch (err) {
      out('config read failed:', err && err.message)
    }

    out('проверяю реальное воспроизведение через UI…')
    const playback = await win.webContents.executeJavaScript(`(async () => {
      const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
      const audio = document.querySelector('#audio')
      document.querySelector('#q').value = 'lofi'
      document.querySelector('#searchBtn').click()
      for (let i = 0; i < 40; i++) {
        if (document.querySelector('#results .search-tracks .row')) break
        await wait(250)
      }
      const rows = Array.from(document.querySelectorAll('#results .search-tracks .row'))
      const result = { rows: rows.length, attempts: [] }
      for (let i = 0; i < Math.min(rows.length, 3); i++) {
        rows[i].click()
        await wait(8000)
        result.attempts.push({
          index: i,
          paused: audio.paused,
          currentTime: Math.round(audio.currentTime * 10) / 10,
          duration: Math.round(audio.duration || 0),
          toast: document.querySelector('#toast').textContent,
        })
        if (!audio.paused && audio.currentTime > 0.2) break
      }
      result.playingRow = Boolean(document.querySelector('.row.playing'))
      result.waveBars = document.querySelectorAll('.wave-fill i').length
      return result
    })()`)
    out('playback:', JSON.stringify(playback))

    out('проверяю текст песни и ручной редактор…')
    const lyricsUi = await win.webContents.executeJavaScript(`(async () => {
      const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
      const result = { manualBefore: Object.keys(JSON.parse(localStorage.getItem('sc_lyrics_manual_v1') || '{}')).length }
      const lyricsBtn = document.querySelector('#lyricsBtn')
      if (!lyricsBtn || lyricsBtn.disabled) return { skipped: 'no track' }

      lyricsBtn.click()
      await wait(3600)
      result.overlay = !document.querySelector('#lyricsView').hidden
      result.lines = document.querySelectorAll('.lyrics-line').length
      result.loading = !document.querySelector('#lyricsLoading').hidden
      result.empty = !document.querySelector('#lyricsEmpty').hidden
      result.editVisible = !document.querySelector('#lyricsEditBtn').hidden

      const entry = !document.querySelector('#lyricsEmpty').hidden
        ? document.querySelector('#lyricsManualBtn')
        : document.querySelector('#lyricsEditBtn')
      if (entry) {
        entry.click()
        await wait(320)
        result.editorOpen = !document.querySelector('#lyricsEditor').hidden
        const text = document.querySelector('#lyricsEditorText')
        text.value = '[00:01.00] Проверка ручного текста\\n[00:02.50] Вторая строка'
        document.querySelector('#lyricsEditorForm').requestSubmit()
        await wait(1500)
        result.manualLines = Array.from(document.querySelectorAll('.lyrics-line')).map((node) => node.textContent)
        result.manualSource = document.querySelector('#lyricsSource').textContent
        result.manualCached = Object.keys(JSON.parse(localStorage.getItem('sc_lyrics_manual_v1') || '{}')).length
        result.editorClosed = document.querySelector('#lyricsEditor').hidden

        document.querySelector('#lyricsEditBtn').click()
        await wait(280)
        document.querySelector('#lyricsEditorDelete').click()
        await wait(1400)
        result.manualAfterDelete = Object.keys(JSON.parse(localStorage.getItem('sc_lyrics_manual_v1') || '{}')).length
      }

      document.querySelector('#lyricsClose').click()
      await wait(240)
      result.closed = document.querySelector('#lyricsView').hidden
      return result
    })()`)
    out('lyrics ui:', JSON.stringify(lyricsUi))

    out('проверяю фоны приложения…')
    const bgUi = await win.webContents.executeJavaScript(`(async () => {
      const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
      const root = document.documentElement
      const before = root.dataset.bg
      const result = { before }
      document.querySelector('#settingsBtn').click()
      await wait(450)
      document.querySelector('[data-section="appearance"]').click()
      await wait(300)

      const pick = async (mode) => {
        const card = document.querySelector('.bg-card[data-bg="' + mode + '"]')
        if (!card) return
        card.click()
        await wait(520)
        result[mode] = {
          active: (document.querySelector('.bg-card.active') || {}).dataset?.bg,
          mode: root.dataset.bg,
          layerA: document.querySelector('#appBackdropA').style.backgroundImage.slice(0, 22),
          layerB: document.querySelector('#appBackdropB').style.backgroundImage.slice(0, 22),
        }
      }

      await pick('sunset')
      await pick('aurora')
      await pick('ocean')
      await pick('space')
      await pick('dynamic')
      await pick('amoled')
      await pick(before || 'default')
      result.restored = root.dataset.bg
      document.querySelector('#setClose').click()
      await wait(250)
      return result
    })()`)
    out('backgrounds:', JSON.stringify(bgUi))

    if (process.argv.includes('--shots')) {
      const saveShot = async (name) => {
        await new Promise((resolve) => setTimeout(resolve, 700))
        const shot = await win.webContents.capturePage()
        fs.writeFileSync(path.join(path.dirname(CONFIG_PATH), `ui-${name}.png`), shot.toPNG())
      }
      await saveShot('search')
      await win.webContents.executeJavaScript(`document.querySelector('#homeBtn').click()`)
      await new Promise((resolve) => setTimeout(resolve, 1400))
      const homeState = await win.webContents.executeJavaScript(
        `({ hero: document.querySelector('#hero').hidden, results: document.querySelector('#results').hidden, title: document.querySelector('#pageTitle').textContent, recentCards: document.querySelectorAll('.card').length })`,
      )
      out('home state:', JSON.stringify(homeState))
      await saveShot('home')
      out('main screenshots saved: search, home')
    }

    out(
      'rpc:',
      !getSettings().discordEnabled
        ? 'disabled'
        : effectiveDiscordAppId()
          ? rpc && rpc.connected
            ? 'connected'
            : 'not connected'
          : 'no app id',
    )
    out('rpc state:', JSON.stringify(lastRpcState))
    try {
      const appearanceUi = await win.webContents.executeJavaScript(`(() => {
        const app = document.querySelector('#appBackdrop')
        const a = document.querySelector('#appBackdropA')
        const b = document.querySelector('#appBackdropB')
        return {
          mode: document.documentElement.dataset.bg,
          backdrop: Boolean(app),
          layerA: a ? a.style.backgroundImage.slice(0, 34) : '',
          layerB: b ? b.style.backgroundImage.slice(0, 34) : '',
          bgCards: document.querySelectorAll('.bg-card').length,
          manualEditor: Boolean(document.querySelector('#lyricsEditor')),
          oldStatusPills: Boolean(document.querySelector('#scTop, #rpc')),
        }
      })()`)
      out('backdrop ui:', JSON.stringify(appearanceUi))
    } catch (err) {
      out('appearance ui read failed:', err && err.message)
    }
  } catch (err) {
    console.error('[self-test] FAILED:', err && err.message)
    lines.push('FAILED: ' + (err && err.message))
  }
  try {
    fs.writeFileSync(
      path.join(path.dirname(CONFIG_PATH), 'self-test.log'),
      lines.join('\n'),
      'utf8',
    )
  } catch {}
  setTimeout(() => app.quit(), 300)
}

/* --------------------------------------------------------------------- init */

const gotLock = app.requestSingleInstanceLock()
if (!gotLock) {
  app.quit()
} else {
  app.on('second-instance', () => {
    showWindow()
  })

  app.whenReady().then(async () => {
    migrateSecrets()
    Menu.setApplicationMenu(null)
    installMediaCorsBypass()
    await startMediaProxy()

    if (AUTH_PROBE) {
      const lines = []
      const log = (...args) => {
        const line = args.join(' ')
        lines.push(line)
        console.log('[auth-probe]', line)
      }
      try {
        const probe = new BrowserWindow({
          show: false,
          webPreferences: { contextIsolation: true },
        })
        for (const url of [
          'https://soundcloud.com/',
          'https://soundcloud.com/signin',
          'https://secure.soundcloud.com/signin',
        ]) {
          try {
            await probe.loadURL(url)
            log('LOADED', url, probe.webContents.getURL())
          } catch (err) {
            log('LOAD FAILED', url, err && err.message)
          }
          await new Promise((resolve) => setTimeout(resolve, 4000))
        }
        await new Promise((resolve) => setTimeout(resolve, 8000))
        try {
          const res = await net.fetch('https://soundcloud.com/signin', {
            headers: { 'User-Agent': UA },
          })
          log('NET FETCH', res.status, res.url)
        } catch (err) {
          log('NET FETCH FAILED', err && err.message)
        }

        const cookies = await probe.webContents.session.cookies.get({})
        const sc = cookies
          .filter((cookie) => /soundcloud/i.test(cookie.domain || ''))
          .map((cookie) => ({
            name: cookie.name,
            domain: cookie.domain,
            secure: cookie.secure,
            httpOnly: cookie.httpOnly,
            valueLen: String(cookie.value || '').length,
          }))
        // Не логируем значения cookie и localStorage: только имена и размеры.
        log('COOKIES', JSON.stringify(sc))
      } catch (err) {
        log('FAILED', err && err.message)
      }
      try {
        fs.writeFileSync(path.join(path.dirname(CONFIG_PATH), 'auth-probe.log'), lines.join('\n'), 'utf8')
      } catch {}
      app.quit()
      return
    }

    if (LIKE_PROBE) {
      const lines = []
      const log = (...args) => {
        const line = args.join(' ')
        lines.push(line)
        console.log('[like-probe]', line)
      }
      try {
        const cid = await getClientId()
        const token = accountToken()
        const userId = await currentUserId()
        const ids = async (limit = 500) => {
          try {
            const data = await apiAuth(`/me/track_likes/ids?limit=${limit}`)
            const list = Array.isArray(data)
              ? data
              : (data && (data.collection || data.ids || data.track_likes)) || []
            return list.map(String)
          } catch (err) {
            log('ids error:', err.status || err.message)
            return []
          }
        }

        const likedIds = await ids()
        log('likes count:', likedIds.length, '| sample:', likedIds.slice(0, 3).join(','))

        const search = await apiGet('/search/tracks?q=odesza&limit=10&offset=0')
        const candidates = (search.collection || []).map((item) => item && {
          id: item.id,
          title: item.title,
          uid: item.user && item.user.id,
          policy: item.policy,
        })
        const target = candidates.find(
          (item) =>
            item &&
            !likedIds.includes(String(item.id)) &&
            String(item.uid) !== String(userId),
        )

        if (!target) {
          log('no suitable track found')
        } else {
          log('target:', target.id, '|', target.title, '| policy', target.policy)

          const w0 = Date.now()
          await getWriteWindow()
          log(
            'like window ready in',
            Date.now() - w0 + 'ms',
            '| page:',
            writeWindow && !writeWindow.isDestroyed() ? writeWindow.webContents.getURL() : 'none',
          )

          const t0 = Date.now()
          const before = await fetchLikeStatus(target.id)
          log('fetchLikeStatus before:', JSON.stringify(before), '|', Date.now() - t0 + 'ms')

          const added = await setLike(target.id, true)
          log('setLike(true):', JSON.stringify(added), '|', Date.now() - t0 + 'ms')
          const afterAdd = await fetchLikeStatus(target.id)
          log('fetchLikeStatus after add:', JSON.stringify(afterAdd))

          const removed = await setLike(target.id, false)
          log('setLike(false):', JSON.stringify(removed))
          const afterRemove = await fetchLikeStatus(target.id)
          log('fetchLikeStatus after remove:', JSON.stringify(afterRemove))
          log('total:', Date.now() - t0 + 'ms')
        }

        // Проверяем, не остался ли лайк с предыдущей пробы.
        if ((await ids()).includes('2218842158')) {
          const leftoverUrl = `${API}/users/${userId}/track_likes/2218842158?client_id=${cid}`
          log(
            'leftover cleanup:',
            JSON.stringify(await writeRequestInBrowser('DELETE', leftoverUrl, token)).slice(0, 200),
          )
        }
      } catch (err) {
        log('FAILED', err && err.message)
      }
      try {
        fs.writeFileSync(
          path.join(path.dirname(CONFIG_PATH), 'like-probe.log'),
          lines.join('\n'),
          'utf8',
        )
      } catch {}
      app.quit()
      return
    }

    if (LYRICS_SEARCH_PROBE) {
      const lines = []
      const log = (...args) => {
        const line = args.join(' ')
        lines.push(line)
        console.log('[lyrics-search-probe]', line)
      }
      const cases = [
        ['A Moment Apart (Official Audio) [Prod. by ODESZA]', 'ODESZA', 232],
        ['The Weeknd - Blinding Lights (Official Video) [Bass Boosted]', 'The Weeknd', 200],
        ['Daft Punk - Get Lucky (feat. Pharrell Williams) [Official Audio]', 'Daft Punk', 248],
        ['Get Lucky [Original Version] - Daft Punk', 'DJ KB', 246],
        ['Radiohead - Creep (Slowed + Reverb)', 'Radiohead', 238],
        ['#sadisfaction /// i CAN\'T do it anymore', 'королевский XVII', 0],
      ]

      for (const [title, artist, duration] of cases) {
        const split = splitArtistFromTitle(title, artist)
        const titles = lyricsTitleVariants(title, artist)
        const artists = lyricsArtistVariants(artist, split.artist, split.altArtist)
        const started = Date.now()
        let result
        try {
          result = await findLyrics(title, artist, duration)
        } catch (err) {
          result = { error: err && (err.message || String(err)) }
        }
        log(
          JSON.stringify({
            title,
            artist,
            duration,
            split,
            titles,
            artists,
            ms: Date.now() - started,
            found: Boolean(result && result.found),
            source: result && result.source,
            synced: Boolean(result && result.syncedLyrics),
            plain: Boolean(result && result.plainLyrics),
            matched: result && `${result.trackName || ''} — ${result.artistName || ''}`,
            preview: result && (result.syncedLyrics || result.plainLyrics || '').slice(0, 48),
            instrumental: Boolean(result && result.instrumental),
            error: result && result.error,
          }),
        )
      }

      try {
        fs.writeFileSync(
          path.join(path.dirname(CONFIG_PATH), 'lyrics-search-probe.log'),
          lines.join('\n'),
          'utf8',
        )
      } catch {}
      app.quit()
      return
    }

    createWindow()
    applySettings(getSettings())
    registerMediaShortcuts()

    if (LYRICS_PROBE) {
      const lines = []
      const log = (...args) => {
        const line = args.join(' ')
        lines.push(line)
        console.log('[lyrics-probe]', line)
      }
      try {
        await new Promise((resolve) => {
          if (win.webContents.isLoading()) win.webContents.once('did-finish-load', resolve)
          else resolve()
        })
        win.webContents.setBackgroundThrottling(false)
        win.show()
        win.focus()
        await new Promise((resolve) => setTimeout(resolve, 1500))
        const data = await win.webContents.executeJavaScript(`(async () => {
          const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
          const waitFor = async (check, timeout = 30000) => {
            const started = Date.now()
            while (Date.now() - started < timeout) {
              if (check()) return true
              await sleep(250)
            }
            return false
          }
          const out = {}
          out.env = {
            visibility: document.visibilityState,
            viewport: [window.innerWidth, window.innerHeight],
            bodyClass: document.body.className,
            mainOverflow: getComputedStyle(document.getElementById('main')).overflowY,
          }

          const initialBtn = document.getElementById('lyricsBtn')
          out.initial = {
            disabled: initialBtn.disabled,
            viewHidden: document.getElementById('lyricsView').hidden,
            buttonActive: initialBtn.classList.contains('active'),
          }
          openLyrics()
          out.initial.blockedOpen = !document.getElementById('lyricsView').hidden
          out.initial.toast = document.getElementById('toast').textContent

          out.parse = {
            lrc: parseLrc('[00:12.34]One\\n[00:15.500]Two\\n[ar:Artist]\\n[offset:250]'),
            multi: parseLrc('[00:01.00][00:03.00]Chorus'),
            plain: parseLyricsData({ plainLyrics: 'Alpha\\n\\nBeta\\n' }),
            noSync: parseLyricsData({ syncedLyrics: '', plainLyrics: 'Only plain text' }),
          }

          out.api = await api.lyricsGet({
            title: 'A Moment Apart',
            artist: 'ODESZA',
            durationMs: 234000,
          }).then((data) => ({
            found: Boolean(data && data.found),
            source: data && data.source,
            artist: data && data.artistName,
            syncLength: data && data.syncedLyrics ? data.syncedLyrics.length : 0,
            preview: data && data.syncedLyrics ? data.syncedLyrics.slice(0, 34) : '',
          })).catch((err) => ({ error: String((err && err.message) || err) }))

          const lyricsFor = async (item) => {
            try {
              return await api.lyricsGet({
                title: item.title,
                artist: item.user,
                durationMs: item.duration || 0,
              })
            } catch {
              return null
            }
          }

          await waitFor(() => state.likes.length > 0, 12000)

          let track = null
          let streamInfo = null
          let pickedLyrics = null
          let playable = null

          for (const item of state.likes.slice(0, 16)) {
            let stream
            try {
              stream = await api.stream(item.id)
            } catch {
              continue
            }
            if (!stream || !stream.url) continue
            if (!playable) playable = { item, stream }
            const data = await lyricsFor(item)
            if (data && data.syncedLyrics) {
              track = item
              streamInfo = stream
              pickedLyrics = data
              break
            }
          }

          if (!playable) {
            for (const query of ['NEFFEX', 'Cartoon On & On']) {
              let found = []
              try {
                const result = await api.search(query, 0)
                found = result.tracks || []
              } catch {}
              for (const item of found.slice(0, 5)) {
                try {
                  const stream = await api.stream(item.id)
                  if (stream && stream.url) {
                    playable = { item, stream }
                    break
                  }
                } catch {}
              }
              if (playable) break
            }
          }

          if (!track) {
            for (const query of ['ODESZA A Moment Apart', 'ODESZA']) {
              const result = await api.search(query, 0)
              track = (result.tracks || []).find(
                (item) =>
                  /moment apart/i.test(item.title || '') &&
                  /odesza/i.test(item.user || '') &&
                  item.duration > 220000,
              )
              if (track) break
            }
          }

          if (!track) {
            out.error = 'no track with lyrics'
            return out
          }
          if (!streamInfo) {
            streamInfo = await api.stream(track.id).catch(() => null)
          }
          out.pick = {
            streamable: Boolean(streamInfo && streamInfo.url),
            withLyrics: Boolean(pickedLyrics && pickedLyrics.syncedLyrics),
            fromLikes: Boolean(state.likes.some((item) => String(item.id) === String(track.id))),
            lyricsPreview: pickedLyrics && pickedLyrics.syncedLyrics
              ? pickedLyrics.syncedLyrics.slice(0, 34)
              : '',
            playable: playable
              ? { id: playable.item.id, title: playable.item.title, user: playable.item.user }
              : null,
          }
          out.track = { id: track.id, title: track.title, user: track.user, duration: track.duration }

          const originalVolume = audio.volume
          audio.volume = 0
          state.queue = [track]
          out.stream = streamInfo
            ? {
                protocol: streamInfo.protocol,
                bitrate: streamInfo.bitrate,
                duration: streamInfo.duration,
                url: String(streamInfo.url || '').slice(0, 48),
              }
            : { error: 'unavailable' }
          await startTrack(track)
          await waitFor(() => audio.readyState >= 1, 30000)
          out.audioBefore = {
            paused: audio.paused,
            readyState: audio.readyState,
            duration: audio.duration,
            toast: document.getElementById('toast').textContent,
            hls: Boolean(state.playing),
          }

          document.getElementById('lyricsBtn').click()
          const loaded = await waitFor(
            () => ['ready', 'empty', 'error'].includes(state.lyrics.status),
            40000,
          )
          await sleep(500)

          const view = document.getElementById('lyricsView')
          const footer = document.querySelector('.player')
          const btn = document.getElementById('lyricsBtn')
          const source = document.getElementById('lyricsSource')
          const bg = document.getElementById('lyricsBg')
          const viewRect = view.getBoundingClientRect()
          const footerRect = footer.getBoundingClientRect()

          out.open = {
            loaded,
            status: state.lyrics.status,
            synced: state.lyrics.synced,
            lines: lyricsLineEls.length,
            buttonActive: btn.classList.contains('active'),
            buttonPressed: btn.getAttribute('aria-pressed'),
            source: source.hidden ? '' : source.textContent,
            bgLoaded: bg.classList.contains('loaded'),
            bgFilter: bg ? getComputedStyle(bg).filter : '',
            viewBottom: Math.round(viewRect.bottom),
            footerTop: Math.round(footerRect.top),
            doesNotCoverPlayer: viewRect.bottom <= footerRect.top + 1,
            trackTitle: document.getElementById('lyricsTrackTitle').textContent,
          }

          if (state.lyrics.status === 'ready' && state.lyrics.synced && lyricsLineEls.length > 2) {
            const line = lyricsLineEls[2]
            const target = Number(line.dataset.time)
            line.click()
            await sleep(1500)

            const active = document.querySelector('.lyrics-line.active')
            const future = document.querySelector('.lyrics-line.future')
            const past = document.querySelector('.lyrics-line.past')
            const activeStyle = active ? getComputedStyle(active) : null
            const futureStyle = future ? getComputedStyle(future) : null
            const scrollRect = document.getElementById('lyricsScroll').getBoundingClientRect()
            const activeRect = active ? active.getBoundingClientRect() : null

            const collectRules = () => {
              const found = []
              const walk = (rules) => {
                for (const rule of rules) {
                  if (rule.selectorText && rule.selectorText.includes('lyrics-line.active')) {
                    found.push({
                      selector: rule.selectorText,
                      css: rule.cssText.slice(0, 240),
                      media: rule.parentRule ? String(rule.parentRule.conditionText || '') : '',
                    })
                  }
                  if (rule.cssRules) walk(rule.cssRules)
                }
              }
              for (const sheet of document.styleSheets) {
                try {
                  walk(sheet.cssRules)
                } catch {}
              }
              return found
            }

            const beforeFont = activeStyle ? activeStyle.fontSize : ''
            if (active) {
              active.classList.remove('active')
              void active.offsetHeight
              active.classList.add('active')
            }
            await sleep(600)
            const settledStyle = active ? getComputedStyle(active) : null

            out.karaoke = {
              target,
              audioTime: Math.round(audio.currentTime * 1000),
              activeText: active ? active.textContent : '',
              activeClass: active ? active.className : '',
              activeMatches: active ? active.matches('.lyrics-line.active') : false,
              activeFont: activeStyle ? activeStyle.fontSize : '',
              activeOpacity: activeStyle ? activeStyle.opacity : '',
              activeFilter: activeStyle ? activeStyle.filter : '',
              activeTransform: activeStyle ? activeStyle.transform : '',
              settledFont: settledStyle ? settledStyle.fontSize : '',
              settledOpacity: settledStyle ? settledStyle.opacity : '',
              settledFilter: settledStyle ? settledStyle.filter : '',
              beforeFont,
              transition: activeStyle
                ? activeStyle.transitionProperty + ' / ' + activeStyle.transitionDuration
                : '',
              futureFont: futureStyle ? futureStyle.fontSize : '',
              futureOpacity: futureStyle ? futureStyle.opacity : '',
              futureFilter: futureStyle ? futureStyle.filter : '',
              pastCount: document.querySelectorAll('.lyrics-line.past').length,
              centeredOffset: activeRect
                ? Math.round(
                    activeRect.top + activeRect.height / 2 - (scrollRect.top + scrollRect.height / 2),
                  )
                : null,
              scrollTop: Math.round(document.getElementById('lyricsScroll').scrollTop),
              mainOverflow: getComputedStyle(document.getElementById('main')).overflowY,
              mainOpen: document.getElementById('main').classList.contains('lyrics-open'),
              visibility: document.visibilityState,
              rules: collectRules(),
            }
          }

          window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
          await sleep(600)
          out.closedEsc = {
            hidden: view.hidden,
            buttonActive: btn.classList.contains('active'),
            mainOpen: document.getElementById('main').classList.contains('lyrics-open'),
            audioPaused: audio.paused,
            audioTime: Math.round(audio.currentTime * 1000),
            pageHidden: document.getElementById('hero').hidden,
          }

          btn.click()
          await sleep(350)
          out.reopened = {
            hidden: view.hidden,
            buttonActive: btn.classList.contains('active'),
            mainOpen: document.getElementById('main').classList.contains('lyrics-open'),
          }
          btn.click()
          await sleep(350)
          out.closedBtn = {
            hidden: view.hidden,
            buttonActive: btn.classList.contains('active'),
            mainOpen: document.getElementById('main').classList.contains('lyrics-open'),
            audioPaused: audio.paused,
            audioTime: Math.round(audio.currentTime * 1000),
          }

          if ((!streamInfo || !streamInfo.url || audio.readyState < 1) && playable) {
            await startTrack(playable.item)
            const started = await waitFor(
              () => audio.readyState >= 2 && !audio.paused && audio.currentTime > 0.3,
              30000,
            )
            const beforeTime = Math.round(audio.currentTime * 1000)
            btn.click()
            await sleep(700)
            const openTime = Math.round(audio.currentTime * 1000)
            const openPaused = audio.paused
            btn.click()
            await sleep(700)
            out.playback = {
              started,
              beforeTime,
              openTime,
              openPaused,
              advancedInLyrics: openTime > beforeTime,
              stillPlaying: !audio.paused,
              closedTime: Math.round(audio.currentTime * 1000),
              advancedAfterClose: audio.currentTime * 1000 > openTime,
            }
          } else {
            out.playback = {
              usedMainTrack: true,
              started: !audio.paused && audio.currentTime > 0.3,
              openPaused: out.closedEsc.audioPaused,
              stillPlaying: !out.closedBtn.audioPaused,
            }
          }

          audio.pause()

          const other = state.likes.find((item) => String(item.id) !== String(track.id))
          if (other) {
            btn.click()
            await sleep(350)
            await startTrack(other)
            const refreshed = await waitFor(
              () =>
                String(state.lyrics.trackId) === String(other.id) &&
                ['ready', 'empty', 'error'].includes(state.lyrics.status),
              30000,
            )
            await sleep(400)
            out.trackChange = {
              refreshed,
              open: !view.hidden,
              buttonActive: btn.classList.contains('active'),
              title: document.getElementById('lyricsTrackTitle').textContent,
              expectedTitle: other.title,
              trackId: state.lyrics.trackId,
              expectedId: String(other.id),
              status: state.lyrics.status,
              lines: lyricsLineEls.length,
              emptyVisible: !document.getElementById('lyricsEmpty').hidden,
              emptyTitle: document.getElementById('lyricsEmptyTitle').textContent,
            }
          }

          audio.volume = originalVolume

          state.lyricsOpen = true
          view.hidden = false
          state.lyrics = {
            trackId: String(track.id),
            status: 'ready',
            lines: parsePlainLyrics('Первая строка\\nВторая строка'),
            synced: false,
            source: 'LRCLIB',
            error: '',
            instrumental: false,
            active: -1,
          }
          renderLyricsState()
          await sleep(120)
          out.plain = {
            lines: document.querySelectorAll('.lyrics-line.plain').length,
            buttons: document.querySelectorAll('button.lyrics-line').length,
            source: source.hidden ? '' : source.textContent,
          }

          state.lyrics.status = 'empty'
          state.lyrics.lines = []
          renderLyricsState()
          await sleep(120)
          out.empty = {
            visible: !document.getElementById('lyricsEmpty').hidden,
            title: document.getElementById('lyricsEmptyTitle').textContent,
            text: document.getElementById('lyricsEmptyText').textContent,
            retryHidden: document.getElementById('lyricsRetry').hidden,
          }

          closeLyrics()
          return out
        })()`)
        log(JSON.stringify(data, null, 2))
      } catch (err) {
        log('FAILED', (err && err.message) || String(err))
      }
      try {
        fs.writeFileSync(
          path.join(path.dirname(CONFIG_PATH), 'lyrics-probe.log'),
          lines.join('\n'),
          'utf8',
        )
      } catch {}
      app.quit()
      return
    }

    if (SELF_TEST) {
      win.webContents.on('console-message', (_e, level, message) => {
        console.log('[renderer]', message)
      })
      await new Promise((resolve) => {
        if (win.webContents.isLoading()) win.webContents.once('did-finish-load', resolve)
        else resolve()
      })
      setTimeout(runSelfTest, 400)
    }

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow()
    })
  })

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit()
  })

  app.on('before-quit', (event) => {
    quitting = true
    clearTimeout(boundsTimer)
    saveWindowBounds()
    closeWriteWindow()
    closeYoutubeBridge()
    if (rpc && !rpcShutdownStarted) {
      rpcShutdownStarted = true
      event.preventDefault()
      const current = rpc
      rpc = null
      try {
        current.clearAndStop(() => app.quit())
      } catch {
        app.quit()
      }
    }
  })

  app.on('will-quit', () => {
    unregisterMediaShortcuts()
  })
}
