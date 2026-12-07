'use strict'

const api = window.scApi
const $ = (selector, root = document) => root.querySelector(selector)
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector))

const audio = $('#audio')

const els = {
  q: $('#q'),
  searchBtn: $('#searchBtn'),
  results: $('#results'),
  hero: $('#hero'),
  chips: $('#chips'),
  main: $('#main'),
  homeBtn: $('#homeBtn'),
  pageTitle: $('#pageTitle'),
  pageSub: $('#pageSub'),
  pageBack: $('#pageBack'),

  recentBlock: $('#recentBlock'),
  recentGrid: $('#recentGrid'),
  clearRecent: $('#clearRecent'),

  wave: $('#wave'),
  waveBase: $('#waveBase'),
  waveFill: $('#waveFill'),
  waveLineFill: $('#waveLineFill'),
  waveSmooth: $('#waveSmooth'),
  waveSmoothBase: $('#waveSmoothBase'),
  waveSmoothFill: $('#waveSmoothFill'),
  waveSmoothClipRect: $('#waveSmoothClipRect'),

  playerViz: $('#playerViz'),
  vizBars: $('#vizBars'),

  lyricsCover: $('#lyricsCover'),
  cover: $('#cover'),
  coverImg: $('#coverImg'),
  coverPlaceholder: $('#cover .cover-ph'),
  title: $('#trackTitle'),
  artist: $('#trackArtist'),

  play: $('#playBtn'),
  prev: $('#prevBtn'),
  next: $('#nextBtn'),
  cur: $('#cur'),
  dur: $('#dur'),
  vol: $('#vol'),
  shuffle: $('#shuffleBtn'),
  repeat: $('#repeatBtn'),
  likeBtn: $('#likeBtn'),
  clipBtn: $('#clipBtn'),
  lyricsBtn: $('#lyricsBtn'),

  eqBtn: $('#eqBtn'),
  eqPopover: $('#eqPopover'),
  eqToggle: $('#eqToggle'),
  eqClose: $('#eqClose'),
  eqReset: $('#eqReset'),
  eqBands: $('#eqBands'),
  eqPresets: $('#eqPresets'),
  eqStatus: $('#eqStatus'),
  eqBandInputs: [],
  eqBandValues: [],
  eqPresetButtons: [],

  lyricsView: $('#lyricsView'),
  lyricsBg: $('#lyricsBg'),
  lyricsCoverImg: $('#lyricsCoverImg'),
  lyricsTrackTitle: $('#lyricsTrackTitle'),
  lyricsTrackArtist: $('#lyricsTrackArtist'),
  lyricsSource: $('#lyricsSource'),
  lyricsClose: $('#lyricsClose'),
  lyricsScroll: $('#lyricsScroll'),
  lyricsLines: $('#lyricsLines'),
  lyricsLoading: $('#lyricsLoading'),
  lyricsLoadingText: $('#lyricsLoadingText'),
  lyricsEmpty: $('#lyricsEmpty'),
  lyricsEmptyTitle: $('#lyricsEmptyTitle'),
  lyricsEmptyText: $('#lyricsEmptyText'),
  lyricsRetry: $('#lyricsRetry'),
  lyricsManualBtn: $('#lyricsManualBtn'),
  lyricsOffset: $('#lyricsOffset'),
  lyricsOffsetMinus: $('#lyricsOffsetMinus'),
  lyricsOffsetPlus: $('#lyricsOffsetPlus'),
  lyricsOffsetValue: $('#lyricsOffsetValue'),
  lyricsOffsetReset: $('#lyricsOffsetReset'),
  lyricsEditBtn: $('#lyricsEditBtn'),
  lyricsEditor: $('#lyricsEditor'),
  lyricsEditorForm: $('#lyricsEditorForm'),
  lyricsEditorVeil: $('#lyricsEditorVeil'),
  lyricsEditorText: $('#lyricsEditorText'),
  lyricsEditorClose: $('#lyricsEditorClose'),
  lyricsEditorCancel: $('#lyricsEditorCancel'),
  lyricsEditorDelete: $('#lyricsEditorDelete'),

  clipView: $('#clipView'),
  clipBg: $('#clipBg'),
  clipCoverImg: $('#clipCoverImg'),
  clipTrackTitle: $('#clipTrackTitle'),
  clipTrackArtist: $('#clipTrackArtist'),
  clipKicker: $('#clipKicker'),
  clipSource: $('#clipSource'),
  clipClose: $('#clipClose'),
  clipStage: $('#clipStage'),
  clipFrameWrap: $('#clipFrameWrap'),
  clipPlaceholder: $('#clipPlaceholder'),
  clipLoadingText: $('#clipLoadingText'),
  clipError: $('#clipError'),
  clipErrorText: $('#clipErrorText'),
  clipRetry: $('#clipRetry'),
  clipHit: $('#clipHit'),
  clipSubtitle: $('#clipSubtitle'),
  clipFullscreen: $('#clipFullscreen'),
  clipSyncBadge: $('#clipSyncBadge'),
  clipFrame: null,

  commentsBtn: $('#commentsBtn'),
  commentsCount: $('#commentsCount'),
  commentsPanel: $('#commentsPanel'),
  commentsTrackTitle: $('#commentsTrackTitle'),
  commentsTotal: $('#commentsTotal'),
  commentsClose: $('#commentsClose'),
  commentsSort: $('#commentsSort'),
  commentsList: $('#commentsList'),
  commentsState: $('#commentsState'),
  commentsMore: $('#commentsMore'),
  commentsForm: $('#commentsForm'),
  commentsInput: $('#commentsInput'),
  commentsSend: $('#commentsSend'),
  commentsTsChip: $('#commentsTsChip'),
  commentsTsValue: $('#commentsTsValue'),
  commentsAuthHint: $('#commentsAuthHint'),
  player: $('.player'),

  toast: $('#toast'),
  updateCard: $('#updateCard'),
  updateTitle: $('#updateTitle'),
  updateText: $('#updateText'),
  updateDownload: $('#updateDownload'),
  updateClose: $('#updateClose'),
  updateStatus: $('#updateStatus'),
  checkUpdates: $('#checkUpdates'),

  navHome: $('#navHome'),
  navWave: $('#navWave'),
  navLikes: $('#navLikes'),
  accountBtn: $('#accountBtn'),
  accountAvatar: $('#accountAvatar'),
  accountName: $('#accountName'),
  accountView: $('#accountView'),
  accBody: $('#accBody'),
  accClose: $('#accClose'),
  syncLikes: $('#syncLikes'),
  waveRefresh: $('#waveRefresh'),
  waveCta: $('#waveCta'),
  waveCtaSub: $('#waveCtaSub'),

  settingsBtn: $('#settingsBtn'),
  minBtn: $('#minBtn'),
  maxBtn: $('#maxBtn'),
  closeBtn: $('#closeBtn'),

  appBackdrop: $('#appBackdrop'),
  appBackdropA: $('#appBackdropA'),
  appBackdropB: $('#appBackdropB'),
  fxCanvas: $('#fxCanvas'),

  settingsView: $('#settingsView'),
  settingsNav: $('#settingsNav'),
  settingsContent: $('#settingsContent'),
  setClose: $('#setClose'),
  setMin: $('#setMin'),
  themeGrid: $('#themeGrid'),
  presetGrid: $('#presetGrid'),
  accentPicker: $('#accentPicker'),
  accentCustom: $('#accentCustom'),
  panelOpacity: $('#panelOpacity'),
  panelOpacityValue: $('#panelOpacityValue'),
  glassBlur: $('#glassBlur'),
  glassBlurValue: $('#glassBlurValue'),
  radiusRange: $('#radiusRange'),
  radiusValue: $('#radiusValue'),
  vizStatus: $('#vizStatus'),
  adaptiveAccentStatus: $('#adaptiveAccentStatus'),
  resetCustomizer: $('#resetCustomizer'),
  effectIntensity: $('#effectIntensity'),
  effectIntensityValue: $('#effectIntensityValue'),
  bgGrid: $('#bgGrid'),
  bgCustom: $('#bgCustom'),
  bgUploadBtn: $('#bgUploadBtn'),
  bgFile: $('#bgFile'),
  bgUrl: $('#bgUrl'),
  bgUrlApply: $('#bgUrlApply'),
  bgBlur: $('#bgBlur'),
  bgBlurValue: $('#bgBlurValue'),
  bgDim: $('#bgDim'),
  bgDimValue: $('#bgDimValue'),
  bgCustomHint: $('#bgCustomHint'),

  cfgAppId: $('#cfgAppId'),
  cfgAsset: $('#cfgAsset'),
  cfgClientId: $('#cfgClientId'),
  cfgYoutubeKey: $('#cfgYoutubeKey'),

  discordDot: $('#discordDot'),
  discordStatus: $('#discordStatus'),
  discordReconnect: $('#discordReconnect'),

  scDot: $('#scDot'),
  scStatus: $('#scStatus'),
  scRefresh: $('#scRefresh'),
  scVerify: $('#scVerify'),

  ytDot: $('#ytDot'),
  ytStatus: $('#ytStatus'),
  ytVerify: $('#ytVerify'),
  ytHelp: $('#ytHelp'),

  ytFrame: $('#ytFrame'),
  trackSource: $('#trackSource'),

  verApp: $('#verApp'),
  verElectron: $('#verElectron'),
  verChrome: $('#verChrome'),
  verNode: $('#verNode'),
  configPath: $('#configPath'),
  resetSettings: $('#resetSettings'),
  openConfig: $('#openConfig'),
}

const ICON = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6L19 12z"/></svg>',
  pause:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.8" y="5" width="3.6" height="14" rx="1.1"/><rect x="13.6" y="5" width="3.6" height="14" rx="1.1"/></svg>',
  heart:
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 20.4 4.9 13.5a4.7 4.7 0 0 1 0-6.7 4.8 4.8 0 0 1 6.8 0l.3.3.3-.3a4.8 4.8 0 0 1 6.8 0 4.7 4.7 0 0 1 0 6.7Z"/></svg>',
  heartOutline:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 20.4 4.9 13.5a4.7 4.7 0 0 1 0-6.7 4.8 4.8 0 0 1 6.8 0l.3.3.3-.3a4.8 4.8 0 0 1 6.8 0 4.7 4.7 0 0 1 0 6.7Z"/></svg>',
  repost:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h8.5a3 3 0 0 1 3 3v3"/><path d="m15.5 3.8 3.2 3.2-3.2 3.2"/><path d="M17 17H8.5a3 3 0 0 1-3-3v-3"/><path d="m8.5 20.2-3.2-3.2 3.2-3.2"/></svg>',
  share:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V4"/><path d="m8 8 4-4 4 4"/><path d="M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/></svg>',
  link:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a4 4 0 0 0 5.7 0l2.6-2.6a4 4 0 0 0-5.7-5.7L11 6.3"/><path d="M14 11a4 4 0 0 0-5.7 0l-2.6 2.6a4 4 0 0 0 5.7 5.7l1.6-1.6"/></svg>',
  more:
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/></svg>',
  comment:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H7l-4 3v-6.2A7.5 7.5 0 0 1 10.5 4h2A7.5 7.5 0 0 1 20 11.5Z"/></svg>',
  users:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><path d="M16 5.2a3.2 3.2 0 0 1 0 5.6"/><path d="M17.5 13.6A5.5 5.5 0 0 1 21 19"/></svg>',
  check:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="currentColor"/><path d="m8.4 12.4 2.5 2.4 4.7-5.2" fill="none" stroke="var(--bg)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  close:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
  shuffle:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h3.4c1.2 0 2.3.6 3 1.5l5.2 7c.7.9 1.8 1.5 3 1.5H21"/><path d="m18 4 3 3-3 3"/><path d="M3 17h3.4c1.2 0 2.3-.6 3-1.5l1.2-1.6"/><path d="m14.4 10.1 1.2-1.6c.7-.9 1.8-1.5 3-1.5H21"/><path d="m18 14 3 3-3 3"/></svg>',
}

const GENRES = ['Phonk', 'Lo-fi', 'Techno', 'House', 'Hip-Hop', 'Ambient', 'Drum & Bass', 'Jazz']

const LAZY_LIST_BATCH = 24
const lazyListStates = new Map()

const THEMES = [
  { id: 'soundcloud', name: 'Классический оранжевый', colors: ['#ff8b3d', '#ff5500'] },
  { id: 'neon', name: 'Неоновый фиолетовый', colors: ['#e879f9', '#8b5cf6'] },
  { id: 'mint', name: 'Изумрудный Spotify', colors: ['#6ee7b7', '#0ea5e9'] },
  { id: 'cyberpunk', name: 'Киберпанк розовый', colors: ['#ff2d95', '#ff7a9c'] },
  { id: 'midnight', name: 'Арктический синий', colors: ['#7aa2ff', '#22d3ee'] },
  { id: 'mono', name: 'Минималистичный монохром', colors: ['#e5e5e5', '#8a8a8a'] },
  { id: 'amoled', name: 'AMOLED', colors: ['#ff7a33', '#ff2d55'] },
  { id: 'sunset', name: 'Тёплый закат', colors: ['#fdba74', '#f43f5e'] },
]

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

const EQ_BANDS = [
  { hz: 32, label: '32' },
  { hz: 64, label: '64' },
  { hz: 125, label: '125' },
  { hz: 250, label: '250' },
  { hz: 500, label: '500' },
  { hz: 1000, label: '1K' },
  { hz: 2000, label: '2K' },
  { hz: 4000, label: '4K' },
  { hz: 8000, label: '8K' },
  { hz: 16000, label: '16K' },
]

const EQ_PRESETS = [
  {
    id: 'flat',
    name: 'Обычный',
    hint: 'Flat · все полосы на 0 дБ',
    gains: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  },
  {
    id: 'bass',
    name: 'Bass Boost',
    hint: 'Плавный подъём низких частот',
    gains: [7, 6, 4, 1, 0, 0, 0, 0, 0, 0],
  },
  {
    id: 'phonk',
    name: 'Phonk / Hardstyle',
    hint: 'Мощный саб-бас и яркие высокие частоты',
    gains: [10, 8, 5, 1, -2, -3, -1, 2, 4, 6],
  },
  {
    id: 'vocal',
    name: 'Вокал / Подкаст',
    hint: 'Акцент на средних частотах 500 Гц – 4 кГц',
    gains: [-3, -2, 0, 2, 4, 5, 5, 4, 1, 0],
  },
  {
    id: 'night',
    name: 'Ночной режим',
    hint: 'Мягкий бас и сглаженные высокие',
    gains: [-4, -3, -2, -1, 0, 0, -1, -2, -3, -4],
  },
]

const EQ_STORAGE_KEY = 'sc_equalizer_v1'
const EQ_GAIN_MIN = -12
const EQ_GAIN_MAX = 12

const APPEARANCE_KEY = 'sc_appearance_v1'
const CUSTOM_BG_KEY = 'sc_bg_custom_v1'
const LYRICS_CACHE_KEY = 'sc_lyrics_cache_v3'
const LYRICS_MANUAL_KEY = 'sc_lyrics_manual_v1'
const LYRICS_OFFSET_KEY = 'sc_lyrics_offset_v1'
const CLIP_CACHE_KEY = 'sc_clip_cache_v1'

const DEFAULT_APPEARANCE = {
  background: 'default',
  bgBlur: 0,
  bgDim: 0,
  bgUrl: '',
  customName: '',
}

const BG_MODES = [
  { id: 'default', name: 'Тёмный', hint: 'Спокойный фон плеера' },
  { id: 'dynamic', name: 'Обложка трека', hint: 'Плавно меняется под трек' },
  { id: 'amoled', name: 'AMOLED', hint: 'Чистый чёрный' },
  { id: 'sunset', name: 'Закат', hint: 'Тёплый градиент' },
  { id: 'aurora', name: 'Северное сияние', hint: 'Зелёные волны' },
  { id: 'ocean', name: 'Ночной океан', hint: 'Глубокий синий' },
  { id: 'space', name: 'Космос', hint: 'Тёмный фиолетовый' },
  { id: 'custom', name: 'Свой фон', hint: 'Картинка, GIF или ссылка' },
]

const CUSTOMIZER_KEY = 'sc_customizer_v1'

const CUSTOMIZER_DEFAULTS = {
  preset: 'classic',
  panelOpacity: 1,
  glassBlur: 0,
  radius: 8,
  density: 'standard',
  backgroundEffect: 'none',
  effectIntensity: 50,
  visualizer: 'off',
  adaptiveAccent: false,
  font: 'modern',
}

const FX_EFFECTS = ['none', 'snow', 'particles', 'rain', 'fireflies', 'dust']
const FX_FRAME_MS = 33

const FONT_STACKS = {
  modern: '"Inter", "Segoe UI Variable Text", "Segoe UI", system-ui, -apple-system, sans-serif',
  mono: '"JetBrains Mono", "Cascadia Code", "Cascadia Mono", Consolas, ui-monospace, monospace',
  rounded: '"Segoe UI Rounded", "Nunito", "Trebuchet MS", "Segoe UI", system-ui, sans-serif',
}

const PRESETS = [
  {
    id: 'classic',
    name: 'SC Classic',
    hint: 'Тёмный фон · оранжевый · 8 px',
    swatch: 'linear-gradient(135deg, #ff8b3d, #ff5500)',
    theme: 'soundcloud',
    accent: '#ff5500',
    background: 'default',
    progressStyle: 'wave',
    custom: {
      panelOpacity: 1,
      glassBlur: 0,
      radius: 8,
      density: 'standard',
      backgroundEffect: 'none',
      visualizer: 'off',
      adaptiveAccent: false,
      font: 'modern',
    },
  },
  {
    id: 'glass',
    name: 'Liquid Glass',
    hint: 'Обложка · стекло 0.55 · blur 20',
    swatch:
      'linear-gradient(135deg, rgba(255,255,255,.6), rgba(96,165,250,.26) 55%, rgba(167,139,250,.42))',
    theme: 'midnight',
    accent: '',
    background: 'dynamic',
    progressStyle: 'smooth',
    custom: {
      panelOpacity: 0.55,
      glassBlur: 20,
      radius: 16,
      density: 'standard',
      backgroundEffect: 'none',
      visualizer: 'bars',
      adaptiveAccent: true,
      font: 'modern',
    },
  },
  {
    id: 'amoled',
    name: 'AMOLED Neon',
    hint: '#000 · неон · плёнка · пульс',
    swatch: 'linear-gradient(135deg, #d946ef, #ff2d95 58%, #08080a)',
    theme: 'amoled',
    accent: '#d946ef',
    background: 'amoled',
    progressStyle: 'line',
    custom: {
      panelOpacity: 0.72,
      glassBlur: 10,
      radius: 14,
      density: 'standard',
      backgroundEffect: 'dust',
      effectIntensity: 55,
      visualizer: 'pulse',
      adaptiveAccent: false,
      font: 'modern',
    },
  },
  {
    id: 'minimal',
    name: 'Minimal',
    hint: 'Моно · компактно · тонкая линия',
    swatch: 'linear-gradient(135deg, #f5f5f5, #8a8a8a 60%, #202020)',
    theme: 'mono',
    accent: '#d8d8d8',
    background: 'default',
    progressStyle: 'line',
    custom: {
      panelOpacity: 1,
      glassBlur: 0,
      radius: 6,
      density: 'compact',
      backgroundEffect: 'none',
      visualizer: 'off',
      adaptiveAccent: false,
      font: 'modern',
    },
  },
]

const state = {
  queue: [],
  qi: -1,
  track: null,
  duration: 0,
  playing: false,
  volume: clamp(Number(localStorage.getItem('sc_volume') || 0.8), 0, 1),
  settings: { ...SETTINGS_DEFAULTS },
  settingsOpen: false,
  settingsSection: 'appearance',
  rpc: null,
  view: 'home',
  searchPending: 0,
  account: null,
  likes: [],
  likesAt: 0,
  likesNext: false,
  likesLoaded: false,
  likesLoading: false,
  libraryTab: 'tracks',
  libraryPlaylists: [],
  libraryLikedPlaylists: [],
  libraryPlaylistsLoaded: false,
  libraryPlaylistsLoading: false,
  libraryPlaylistsError: '',
  libraryPlaylistsAt: 0,
  likedPlaylistIds: new Set(),
  playlistLikesAt: 0,
  wave: [],
  waveAt: 0,
  waveSeeds: [],
  waveTotalLikes: 0,
  waveLoaded: false,
  waveLoading: false,
  waveNeedsRefresh: false,
  liked: false,
  likeBusy: false,
  viewState: { type: 'home' },
  backStack: [],
  artist: null,
  artistId: '',
  artistTracks: [],
  artistNext: false,
  artistTracksLoading: false,
  followBusy: false,
  profile: null,
  profileId: '',
  profileTab: 'all',
  profileFeed: [],
  profileFeedNext: false,
  profileFeedCursor: '',
  profileFeedLoading: false,
  profileTracks: [],
  profileTracksNext: false,
  profileTracksCursor: '',
  profileTracksLoading: false,
  profileLikes: [],
  profileFollowings: [],
  profilePlaylists: [],
  profileFollowBusy: false,
  playlist: null,
  playlistId: '',
  playlistTracks: [],
  profileSheet: null,
  pendingSeek: null,
  clipOpen: false,
  clipReturnScroll: 0,
  clipReturnView: '',
  clip: {
    trackId: '',
    status: 'idle',
    videoId: '',
    title: '',
    author: '',
    query: '',
    candidates: [],
    index: 0,
    error: '',
    searched: false,
  },
  lyricsOpen: false,
  lyricsReturnScroll: 0,
  lyrics: {
    trackId: '',
    status: 'idle',
    lines: [],
    synced: false,
    source: '',
    error: '',
    instrumental: false,
    manual: false,
    rawText: '',
    offset: 0,
    active: -1,
  },
  commentsOpen: false,
  comments: {
    trackId: '',
    status: 'idle',
    items: [],
    next: false,
    loadingMore: false,
    posting: false,
    error: '',
    sort: 'new',
    tsAttached: true,
  },
}

let hls = null
let playToken = 0
let likeToken = 0
let lyricsToken = 0
let searchToken = 0
let lyricsLineEls = []
const lyricsCache = new Map()
let commentsToken = 0
const commentsCache = new Map()
let lyricsLocalCache = null
let manualLyricsStore = null
let appearance = null
let customBackground = ''
let appBgCurrent = ''
let appBgActiveLayer = 0
let toastTimer = null
let saveTimer = null
let lastProgressSecond = -1
let activeArtistProgress = null
let activeProfileWaves = []

let customizer = readCustomizer()
let adaptiveAccentColor = ''
let adaptiveAccentState = 'idle'
let adaptiveAccentToken = 0
const adaptiveAccentCache = new Map()

let audioCtx = null
let audioSource = null
let audioAnalyser = null
let audioFreqData = null
let audioEqFilters = []
let audioGraphBypassed = false
let equalizer = readEqualizer()
let eqBlocked = false
let eqBlockedReason = ''
let lastMediaPositionUpdate = 0
let lastGlobalMediaKeyAt = 0
let lastSessionMediaActionAt = 0
let lastMediaActionKey = ''
let lastMediaActionSource = ''
let lastMediaActionAt = 0
let vizRaf = 0
let vizLastFrame = 0
let vizBars = []
let vizValues = []
let vizBass = 0
let vizBlocked = false
let vizCorsBlocked = false
let vizZeroSince = 0
let vizSpectrum = []
let lastStreamUrl = ''
let streamSession = null
let streamWatchdog = 0
const STREAM_LOAD_TIMEOUT = 5000

const ytPlayer = {
  bridgeUrl: '',
  bridgePromise: null,
  token: '',
  bridgeReady: false,
  ready: false,
  pending: [],
  videoId: '',
  current: 0,
  duration: 0,
  playing: false,
  ended: false,
  failed: false,
}

const clipPlayer = {
  ready: false,
  pending: [],
  videoId: '',
  time: 0,
  duration: 0,
  playing: false,
  state: -1,
  muted: true,
  loadTimer: 0,
  lastSeekAt: 0,
  fallbackBusy: false,
}

let clipLoadToken = 0
let clipCacheStore = null
let lastClipLyric = ''

/* ------------------------------------------------------------------ utils */

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

// Фишер–Йетс: возвращает перемешанную копию, не меняя исходный список.
function shuffleArray(items) {
  const list = Array.isArray(items) ? items.slice() : []
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const item = list[i]
    list[i] = list[j]
    list[j] = item
  }
  return list
}

function esc(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function fmtTime(ms) {
  if (!ms || !isFinite(ms) || ms < 0) return '0:00'
  const total = Math.round(ms / 1000)
  const seconds = total % 60
  const minutes = Math.floor(total / 60) % 60
  const hours = Math.floor(total / 3600)
  const pad = (n) => String(n).padStart(2, '0')
  return hours ? `${hours}:${pad(minutes)}:${pad(seconds)}` : `${minutes}:${pad(seconds)}`
}

function timeAgo(value) {
  const date = new Date(value)
  if (!value || Number.isNaN(date.getTime())) return ''
  const diff = Math.max(0, Date.now() - date.getTime())
  const minutes = Math.floor(diff / 60000)
  if (minutes < 1) return 'только что'
  if (minutes < 60) {
    return `${minutes} ${plural(minutes, 'минуту', 'минуты', 'минут')} назад`
  }
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours} ${plural(hours, 'час', 'часа', 'часов')} назад`
  const days = Math.floor(hours / 24)
  if (days === 1) return 'вчера'
  if (days < 7) return `${days} ${plural(days, 'день', 'дня', 'дней')} назад`
  return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })
}

const COMMENT_TIME_RE = /(?<!\d)(\d{1,2}:\d{2}(?::\d{2})?)(?!\d)/g

function commentTimeToMs(value) {
  const parts = String(value || '')
    .split(':')
    .map((part) => Number(part))
  if (!parts.length || parts.some((part) => !Number.isFinite(part) || part < 0)) return 0
  if (parts.length === 2) return (parts[0] * 60 + parts[1]) * 1000
  if (parts.length === 3) return (parts[0] * 3600 + parts[1] * 60 + parts[2]) * 1000
  return 0
}

function renderCommentBody(text) {
  return esc(text)
    .replace(COMMENT_TIME_RE, (match) => {
      const ms = commentTimeToMs(match)
      if (!ms) return match
      return `<button type="button" class="comment-ts" data-ms="${ms}">${match}</button>`
    })
    .replace(/\n/g, '<br>')
}

const COUNT_FORMAT = new Intl.NumberFormat('ru-RU')

function fmtCount(value) {
  return COUNT_FORMAT.format(Math.max(0, Number(value) || 0))
}

function plural(number, one, few, many) {
  const count = Math.abs(Number(number) || 0)
  const tail = count % 100
  if (tail > 10 && tail < 20) return many
  switch (tail % 10) {
    case 1:
      return one
    case 2:
    case 3:
    case 4:
      return few
    default:
      return many
  }
}

const MONTHS_SHORT = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек']

function fmtDate(value) {
  if (!value) return ''
  const date = new Date(value)
  if (!isFinite(date.getTime())) return ''
  return date.getDate() + ' ' + MONTHS_SHORT[date.getMonth()] + ' ' + date.getFullYear()
}

function fmtCompact(value) {
  const number = Math.max(0, Number(value) || 0)
  if (number >= 1e9) return (number / 1e9).toFixed(1).replace(/\.0$/, '') + 'B'
  if (number >= 1e6) return (number / 1e6).toFixed(1).replace(/\.0$/, '') + 'M'
  if (number >= 1e3) return (number / 1e3).toFixed(1).replace(/\.0$/, '') + 'K'
  return String(Math.round(number))
}

function profileAgo(value) {
  if (!value) return ''
  const date = new Date(value)
  if (!isFinite(date.getTime())) return ''

  const diff = Math.max(0, Date.now() - date.getTime())
  const minutes = Math.floor(diff / 60000)
  if (minutes < 1) return 'только что'
  if (minutes < 60) return minutes + ' ' + plural(minutes, 'минуту', 'минуты', 'минут') + ' назад'

  const hours = Math.floor(minutes / 60)
  if (hours < 24) return hours + ' ' + plural(hours, 'час', 'часа', 'часов') + ' назад'

  const days = Math.floor(hours / 24)
  if (days < 30) return days + ' ' + plural(days, 'день', 'дня', 'дней') + ' назад'

  const months = Math.floor(days / 30)
  if (months < 12) return months + ' ' + plural(months, 'месяц', 'месяца', 'месяцев') + ' назад'

  const years = Math.floor(months / 12)
  return years + ' ' + plural(years, 'год', 'года', 'лет') + ' назад'
}

async function copyText(text) {
  const value = String(text || '')
  if (!value) return false
  try {
    await navigator.clipboard.writeText(value)
    return true
  } catch {
    try {
      const area = document.createElement('textarea')
      area.value = value
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      const ok = document.execCommand('copy')
      area.remove()
      return ok
    } catch {
      return false
    }
  }
}

function avatarMarkup(user, className) {
  const letter = esc(String((user && (user.username || user.name)) || '?').slice(0, 1).toUpperCase())
  return (
    `<span class="${className}">` +
    (user && user.avatar
      ? `<img src="${esc(user.avatar)}" alt="" loading="lazy" decoding="async" />`
      : letter) +
    '</span>'
  )
}

function coverMarkupSmall(track, className) {
  return (
    `<span class="${className}">` +
    (track && track.artwork
      ? `<img src="${esc(track.artwork)}" alt="" loading="lazy" decoding="async" />`
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v12a3 3 0 1 1-2-2.83V8.2L11 9.6V18a3 3 0 1 1-2-2.83V18Z" /></svg>') +
    '</span>'
  )
}

function profileWaveMarkup(track) {
  const seed = hashString(String(track.id) + '|' + track.title)
  const bars = 84
  let base = ''
  let fill = ''

  for (let index = 0; index < bars; index++) {
    const envelope = 0.5 + 0.5 * Math.sin((index / bars) * Math.PI)
    const value = 0.16 + 0.84 * noise((seed % 9973) + index * 13.73)
    const height = clamp(Math.round(value * envelope * 100), 9, 100)
    const bar = `<i style="height:${height}%"></i>`
    base += bar
    fill += bar
  }

  return (
    `<div class="pf-wave" data-track="${esc(track.id)}" role="slider" tabindex="0" aria-label="Перемотка">` +
    `<div class="pf-wave-bars pf-wave-base">${base}</div>` +
    `<div class="pf-wave-bars pf-wave-fill">${fill}</div>` +
    '</div>'
  )
}

function hashString(text) {
  let hash = 2166136261
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return Math.abs(hash)
}

function noise(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}

function showToast(message) {
  els.toast.textContent = message
  els.toast.classList.add('show')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => els.toast.classList.remove('show'), 4200)
}

const UPDATE_DISMISS_KEY = 'sc_update_dismissed_v1'

function updateWasDismissed(version) {
  try {
    return localStorage.getItem(UPDATE_DISMISS_KEY) === String(version || '')
  } catch {
    return false
  }
}

function showUpdateCard(info) {
  if (!els.updateCard || !info) return
  els.updateTitle.textContent = 'Вышло обновление ' + info.version
  els.updateText.textContent =
    'У вас установлена ' + info.current + '. Скачайте новую версию с GitHub.'
  els.updateCard.hidden = false
  els.updateDownload.onclick = () => {
    if (info.url) api.openExternal(info.url).catch(() => {})
  }
  els.updateClose.onclick = () => {
    els.updateCard.hidden = true
    try {
      localStorage.setItem(UPDATE_DISMISS_KEY, String(info.version || ''))
    } catch {}
  }
}

async function checkForAppUpdates({ force = false, manual = false } = {}) {
  if (!api.checkUpdates) return null
  const result = await api.checkUpdates({ force })
  if (result && result.available) {
    if (els.updateStatus) els.updateStatus.textContent = `Доступна версия ${result.version}`
    if (manual || !updateWasDismissed(result.version)) showUpdateCard(result)
  } else if (result && !result.skipped && els.updateStatus) {
    els.updateStatus.textContent = result.error
      ? 'Не удалось проверить обновления'
      : 'У вас последняя версия'
  }
  return result
}

// IPC-ошибки приходят с префиксом «Error invoking remote method…» — убираем его,
// чтобы в тосте был нормальный текст.
function errorText(err, fallback = 'Ошибка') {
  let text = (err && err.message) || ''
  text = text
    .replace(/^Error invoking remote method '[^']+':\s*/i, '')
    .replace(/^Error:\s*/i, '')
    .trim()
  return text || fallback
}

function readJsonStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' ? parsed : fallback
  } catch {
    return fallback
  }
}

function writeJsonStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

function getAppearance() {
  if (appearance) return appearance
  const stored = readJsonStorage(APPEARANCE_KEY, {})
  const mode = BG_MODES.some((item) => item.id === stored.background)
    ? stored.background
    : DEFAULT_APPEARANCE.background

  // Ноль — допустимое значение ползунков, поэтому проверяем именно число,
  // а не истинность: Number(0) || default вернул бы 28/45 после перезапуска.
  const blur = Number(stored.bgBlur)
  const dim = Number(stored.bgDim)
  appearance = {
    ...DEFAULT_APPEARANCE,
    ...stored,
    background: mode,
    bgBlur: Number.isFinite(blur) ? clamp(blur, 0, 60) : DEFAULT_APPEARANCE.bgBlur,
    bgDim: Number.isFinite(dim) ? clamp(dim, 0, 85) : DEFAULT_APPEARANCE.bgDim,
    bgUrl: String(stored.bgUrl || ''),
    customName: String(stored.customName || ''),
  }
  return appearance
}

function patchAppearance(patch) {
  const next = { ...getAppearance(), ...patch }
  const blur = Number(next.bgBlur)
  const dim = Number(next.bgDim)
  next.bgBlur = Number.isFinite(blur) ? clamp(blur, 0, 60) : DEFAULT_APPEARANCE.bgBlur
  next.bgDim = Number.isFinite(dim) ? clamp(dim, 0, 85) : DEFAULT_APPEARANCE.bgDim
  appearance = next
  writeJsonStorage(APPEARANCE_KEY, next)
  return next
}

function getCustomBackground() {
  if (customBackground) return customBackground
  try {
    customBackground = localStorage.getItem(CUSTOM_BG_KEY) || ''
  } catch {
    customBackground = ''
  }
  return customBackground
}

function setCustomBackground(dataUrl) {
  customBackground = String(dataUrl || '')
  try {
    if (customBackground) localStorage.setItem(CUSTOM_BG_KEY, customBackground)
    else localStorage.removeItem(CUSTOM_BG_KEY)
    return true
  } catch {
    return false
  }
}

function hexToRgb(hex) {
  const match = String(hex || '').match(/^#?([0-9a-f]{6})$/i)
  if (!match) return null
  const value = parseInt(match[1], 16)
  return { r: (value >> 16) & 255, g: (value >> 8) & 255, b: value & 255 }
}

function mixRgb(rgb, target, amount) {
  const t = Array.isArray(target) ? target : [255, 255, 255]
  const a = clamp(amount, 0, 1)
  return {
    r: Math.round(rgb.r + (t[0] - rgb.r) * a),
    g: Math.round(rgb.g + (t[1] - rgb.g) * a),
    b: Math.round(rgb.b + (t[2] - rgb.b) * a),
  }
}

function rgbToHex(rgb) {
  return (
    '#' +
    [rgb.r, rgb.g, rgb.b]
      .map((value) => clamp(Math.round(value), 0, 255).toString(16).padStart(2, '0'))
      .join('')
  )
}

function applyAccent(accent) {
  const root = document.documentElement
  const rgb = hexToRgb(accent)

  if (!rgb) {
    ;[
      '--accent',
      '--accent-color',
      '--accent-soft',
      '--accent-2',
      '--shadow-accent',
      '--on-accent',
      '--glow-a',
      '--glow-b',
    ].forEach((key) => root.style.removeProperty(key))
    return
  }

  const soft = mixRgb(rgb, [255, 255, 255], 0.28)
  const second = mixRgb(rgb, [255, 255, 255], 0.52)
  const luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255

  root.style.setProperty('--accent', rgbToHex(rgb))
  root.style.setProperty('--accent-color', rgbToHex(rgb))
  root.style.setProperty('--accent-soft', rgbToHex(soft))
  root.style.setProperty('--accent-2', rgbToHex(second))
  root.style.setProperty('--shadow-accent', `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.35)`)
  root.style.setProperty('--on-accent', luminance > 0.65 ? '#111111' : '#ffffff')
  root.style.setProperty('--glow-a', `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.16)`)
  root.style.setProperty('--glow-b', `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.06)`)
}

/* ------------------------------------------------------- кастомизация */

function sanitizeCustomizer(raw) {
  const input = raw && typeof raw === 'object' ? raw : {}
  const opacity = Number(input.panelOpacity)
  const blur = Number(input.glassBlur)
  const radius = Number(input.radius)
  const density = ['compact', 'standard', 'spacious'].includes(input.density)
    ? input.density
    : CUSTOMIZER_DEFAULTS.density
  const rawEffect = input.backgroundEffect === 'grain' ? 'dust' : input.backgroundEffect
  const backgroundEffect = FX_EFFECTS.includes(rawEffect)
    ? rawEffect
    : CUSTOMIZER_DEFAULTS.backgroundEffect
  const intensity = Number(input.effectIntensity)
  const visualizer = ['off', 'bars', 'pulse'].includes(input.visualizer)
    ? input.visualizer
    : CUSTOMIZER_DEFAULTS.visualizer
  const font = ['modern', 'mono', 'rounded'].includes(input.font)
    ? input.font
    : CUSTOMIZER_DEFAULTS.font
  const preset =
    input.preset === ''
      ? ''
      : PRESETS.some((item) => item.id === input.preset)
        ? input.preset
        : CUSTOMIZER_DEFAULTS.preset

  return {
    preset,
    panelOpacity: Number.isFinite(opacity)
      ? clamp(opacity, 0.4, 1)
      : CUSTOMIZER_DEFAULTS.panelOpacity,
    glassBlur: Number.isFinite(blur)
      ? clamp(Math.round(blur), 0, 25)
      : CUSTOMIZER_DEFAULTS.glassBlur,
    radius: Number.isFinite(radius)
      ? clamp(Math.round(radius), 0, 24)
      : CUSTOMIZER_DEFAULTS.radius,
    density,
    backgroundEffect,
    effectIntensity: Number.isFinite(intensity)
      ? clamp(Math.round(intensity), 10, 100)
      : CUSTOMIZER_DEFAULTS.effectIntensity,
    visualizer,
    adaptiveAccent: Boolean(input.adaptiveAccent),
    font,
  }
}

function readCustomizer() {
  try {
    const raw = localStorage.getItem(CUSTOMIZER_KEY)
    return sanitizeCustomizer(raw ? JSON.parse(raw) : {})
  } catch {
    return { ...CUSTOMIZER_DEFAULTS }
  }
}

function saveCustomizer() {
  try {
    localStorage.setItem(CUSTOMIZER_KEY, JSON.stringify(customizer))
  } catch {}
}

function setCustomizer(patch, options = {}) {
  const next = { ...customizer, ...patch }
  if (!options.keepPreset) next.preset = ''
  customizer = sanitizeCustomizer(next)
  saveCustomizer()
  applyCustomizer()
  if ('adaptiveAccent' in patch) updateAdaptiveAccent(state.track)
}

function clearPreset() {
  if (!customizer.preset) return
  customizer = { ...customizer, preset: '' }
  saveCustomizer()
  applyCustomizer()
}

function applyCustomizer() {
  const root = document.documentElement
  const font = FONT_STACKS[customizer.font] || FONT_STACKS.modern
  const alphaPercent = Math.round(customizer.panelOpacity * 100) + '%'

  root.style.setProperty('--panel-alpha', String(customizer.panelOpacity))
  root.style.setProperty('--panel-alpha-pct', alphaPercent)
  root.style.setProperty('--glass-blur', customizer.glassBlur + 'px')
  root.style.setProperty('--border-radius', customizer.radius + 'px')
  root.style.setProperty('--font-ui', font)
  root.dataset.density = customizer.density
  root.dataset.font = customizer.font
  root.dataset.fx = customizer.backgroundEffect
  root.dataset.viz = customizer.visualizer
  root.dataset.preset = customizer.preset || ''

  if (document.body) {
    document.body.classList.toggle('compact', customizer.density === 'compact')
    document.body.classList.toggle('density-spacious', customizer.density === 'spacious')
  }

  if (els.panelOpacity) els.panelOpacity.value = String(customizer.panelOpacity)
  if (els.panelOpacityValue) els.panelOpacityValue.textContent = customizer.panelOpacity.toFixed(2)
  if (els.glassBlur) els.glassBlur.value = String(customizer.glassBlur)
  if (els.glassBlurValue) els.glassBlurValue.textContent = customizer.glassBlur + ' px'
  if (els.radiusRange) els.radiusRange.value = String(customizer.radius)
  if (els.radiusValue) els.radiusValue.textContent = customizer.radius + ' px'
  if (els.effectIntensity) els.effectIntensity.value = String(customizer.effectIntensity)
  if (els.effectIntensityValue) {
    const count = fxParticleCount(customizer.effectIntensity)
    els.effectIntensityValue.textContent =
      customizer.effectIntensity + '% · ' + count + ' ' + plural(count, 'частица', 'частицы', 'частиц')
  }

  $$('[data-custom-setting]').forEach((control) => {
    const key = control.dataset.customSetting
    if (!(key in customizer)) return
    if (control.classList.contains('switch')) {
      control.setAttribute('aria-checked', customizer[key] ? 'true' : 'false')
    } else if (control.classList.contains('segmented')) {
      $$('button', control).forEach((button) => {
        button.classList.toggle('active', String(customizer[key]) === button.dataset.value)
      })
    }
  })

  if (els.presetGrid) {
    $$('.preset-card', els.presetGrid).forEach((card) => {
      card.classList.toggle('active', card.dataset.preset === customizer.preset)
    })
  }

  syncBackgroundEffect()
  syncVisualizerMode()
  updateVizStatus()
  updateAdaptiveStatus()
}

function effectiveAccent() {
  if (customizer.adaptiveAccent && adaptiveAccentColor) return adaptiveAccentColor
  return state.settings.accent
}

function applyCurrentAccent() {
  applyAccent(effectiveAccent())
  updateFxAccent()
}

function updateAdaptiveStatus() {
  if (!els.adaptiveAccentStatus) return
  if (!customizer.adaptiveAccent) {
    els.adaptiveAccentStatus.hidden = true
    return
  }

  els.adaptiveAccentStatus.hidden = false
  if (adaptiveAccentState === 'loading') {
    els.adaptiveAccentStatus.textContent = 'Читаю доминирующий цвет обложки…'
  } else if (adaptiveAccentState === 'ready') {
    els.adaptiveAccentStatus.textContent = `Акцент из обложки: ${adaptiveAccentColor}`
  } else if (adaptiveAccentState === 'no-artwork') {
    els.adaptiveAccentStatus.textContent = 'Включи трек с обложкой — цвет подставится автоматически.'
  } else if (adaptiveAccentState === 'error') {
    els.adaptiveAccentStatus.textContent =
      'Не удалось прочитать цвет обложки (CORS). Использую акцент темы.'
  } else {
    els.adaptiveAccentStatus.textContent = 'Цвет будет взят из обложки текущего трека.'
  }
}

function extractDominantColor(url) {
  return new Promise((resolve) => {
    if (!url) {
      resolve('')
      return
    }
    if (adaptiveAccentCache.has(url)) {
      resolve(adaptiveAccentCache.get(url))
      return
    }

    const image = new Image()
    image.crossOrigin = 'anonymous'
    image.decoding = 'async'
    image.onload = () => {
      try {
        const size = 36
        const canvas = document.createElement('canvas')
        canvas.width = size
        canvas.height = size
        const ctx = canvas.getContext('2d', { willReadFrequently: true })
        if (!ctx) {
          resolve('')
          return
        }
        ctx.drawImage(image, 0, 0, size, size)
        const data = ctx.getImageData(0, 0, size, size).data
        const buckets = new Map()
        let saturated = null

        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] < 200) continue
          const r = data[i]
          const g = data[i + 1]
          const b = data[i + 2]
          const max = Math.max(r, g, b)
          const min = Math.min(r, g, b)
          const light = (max + min) / 510
          const sat = max === 0 ? 0 : (max - min) / max
          if (light < 0.12 || light > 0.92 || sat < 0.16) continue

          const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4)
          let entry = buckets.get(key)
          if (!entry) {
            entry = { count: 0, r: 0, g: 0, b: 0, score: 0 }
            buckets.set(key, entry)
          }
          entry.count += 1
          entry.r += r
          entry.g += g
          entry.b += b
          entry.score += 0.35 + sat

          if (!saturated || sat > saturated.sat) saturated = { r, g, b, sat }
        }

        let chosen = null
        let bestScore = -1
        buckets.forEach((entry) => {
          if (!entry.count) return
          if (entry.score > bestScore) {
            bestScore = entry.score
            chosen = {
              r: entry.r / entry.count,
              g: entry.g / entry.count,
              b: entry.b / entry.count,
            }
          }
        })

        if (!chosen && saturated) chosen = saturated
        if (!chosen) {
          resolve('')
          return
        }

        const luminance = (0.299 * chosen.r + 0.587 * chosen.g + 0.114 * chosen.b) / 255
        if (luminance < 0.32) chosen = mixRgb(chosen, [255, 255, 255], 0.26)
        else if (luminance > 0.82) chosen = mixRgb(chosen, [0, 0, 0], 0.14)

        const hex = rgbToHex(chosen)
        if (adaptiveAccentCache.size > 80) adaptiveAccentCache.clear()
        adaptiveAccentCache.set(url, hex)
        resolve(hex)
      } catch {
        resolve('')
      }
    }
    image.onerror = () => resolve('')
    image.src = url
  })
}

function updateAdaptiveAccent(track, options = {}) {
  const token = ++adaptiveAccentToken

  if (!customizer.adaptiveAccent) {
    adaptiveAccentColor = ''
    adaptiveAccentState = 'off'
    applyCurrentAccent()
    updateAdaptiveStatus()
    return
  }

  const artwork = track && track.artwork ? track.artwork : ''
  if (!artwork) {
    adaptiveAccentColor = ''
    adaptiveAccentState = 'no-artwork'
    applyCurrentAccent()
    updateAdaptiveStatus()
    return
  }

  adaptiveAccentState = 'loading'
  updateAdaptiveStatus()
  extractDominantColor(artwork).then((color) => {
    if (token !== adaptiveAccentToken) return
    adaptiveAccentColor = color || ''
    adaptiveAccentState = color ? 'ready' : 'error'
    applyCurrentAccent()
    updateAdaptiveStatus()
  })
}

function buildPresets() {
  if (!els.presetGrid) return
  const fragment = document.createDocumentFragment()
  PRESETS.forEach((preset) => {
    const card = document.createElement('button')
    card.type = 'button'
    card.className = 'preset-card'
    card.dataset.preset = preset.id
    card.innerHTML =
      `<span class="preset-swatch" style="background:${preset.swatch}" aria-hidden="true"></span>` +
      `<span class="preset-text"><b>${preset.name}</b><small>${preset.hint}</small></span>`
    card.addEventListener('click', () => applyPreset(preset.id))
    fragment.appendChild(card)
  })
  els.presetGrid.replaceChildren(fragment)
}

function applyPreset(id) {
  const preset = PRESETS.find((item) => item.id === id)
  if (!preset) return

  setCustomizer({ ...preset.custom, preset: preset.id }, { keepPreset: true })
  patchAppearance({ background: preset.background })
  applyAppearance()
  saveSettings(
    {
      theme: preset.theme,
      accent: preset.accent,
      progressStyle: preset.progressStyle,
    },
    { fromPreset: true },
  )
  showToast('Пресет: ' + preset.name)
}

function resetCustomizer() {
  adaptiveAccentToken += 1
  adaptiveAccentColor = ''
  adaptiveAccentState = 'idle'
  setCustomizer({ ...CUSTOMIZER_DEFAULTS }, { keepPreset: true })
  applyCurrentAccent()
  showToast('Оформление сброшено к SC Classic')
}

/* ------------------------------------------------------- фоновые эффекты */

let fxCtx = null
let fxRaf = 0
let fxLastFrame = 0
let fxParticles = []
let fxKind = 'none'
let fxWidth = 0
let fxHeight = 0
let fxDpr = 1
let fxWindowFocused = true
let fxAccentCss = 'rgb(255, 85, 0)'

function fxParticleCount(intensity) {
  const value = clamp(Number(intensity) || 50, 10, 100)
  return Math.round(10 + ((value - 10) / 90) * 70)
}

function fxClear() {
  if (!fxCtx) return
  fxCtx.setTransform(1, 0, 0, 1, 0, 0)
  fxCtx.clearRect(0, 0, fxWidth * fxDpr, fxHeight * fxDpr)
  fxCtx.globalAlpha = 1
}

function resizeFxCanvas() {
  const canvas = els.fxCanvas
  if (!canvas) return
  const width = Math.max(1, window.innerWidth)
  const height = Math.max(1, window.innerHeight)
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  if (width === fxWidth && height === fxHeight && dpr === fxDpr) return

  fxWidth = width
  fxHeight = height
  fxDpr = dpr
  canvas.width = Math.round(width * dpr)
  canvas.height = Math.round(height * dpr)
  canvas.style.width = width + 'px'
  canvas.style.height = height + 'px'
  fxClear()
}

function fxSeedParticle(particle, kind) {
  particle.x = Math.random()
  particle.y = Math.random()
  particle.vx = 0
  particle.vy = 0
  particle.size = 1
  particle.alpha = 0.5
  particle.phase = Math.random() * Math.PI * 2
  particle.speed = 1
  particle.wobble = 0
  particle.length = 10
  particle.seed = Math.random() * 1000

  if (kind === 'snow') {
    particle.vy = 0.018 + Math.random() * 0.045
    particle.vx = (Math.random() - 0.5) * 0.006
    particle.size = 1.1 + Math.random() * 1.7
    particle.alpha = 0.25 + Math.random() * 0.5
    particle.speed = 0.4 + Math.random() * 0.8
    particle.wobble = 0.004 + Math.random() * 0.012
  } else if (kind === 'particles') {
    particle.vx = (Math.random() - 0.5) * 0.004
    particle.vy = (Math.random() - 0.5) * 0.004
    particle.size = 0.7 + Math.random() * 1.4
    particle.alpha = 0.25 + Math.random() * 0.6
    particle.speed = 0.3 + Math.random() * 1.1
  } else if (kind === 'rain') {
    particle.vy = 0.32 + Math.random() * 0.3
    particle.vx = -0.035 - Math.random() * 0.03
    particle.alpha = 0.12 + Math.random() * 0.3
    particle.length = 10 + Math.random() * 19
    particle.speed = 0
  } else if (kind === 'fireflies') {
    particle.vx = (Math.random() - 0.5) * 0.018
    particle.vy = (Math.random() - 0.5) * 0.018
    particle.size = 1.1 + Math.random() * 1.6
    particle.alpha = 0.35 + Math.random() * 0.5
    particle.speed = 0.6 + Math.random() * 1.4
  } else if (kind === 'dust') {
    particle.vx = (Math.random() - 0.5) * 0.01
    particle.vy = (Math.random() - 0.5) * 0.01
    particle.size = 0.7 + Math.random() * 1.5
    particle.alpha = 0.08 + Math.random() * 0.28
    particle.speed = 2 + Math.random() * 4
  }
}

function buildFxPool(kind, intensity) {
  const count = kind === 'none' ? 0 : fxParticleCount(intensity)
  const particles = new Array(count)
  for (let i = 0; i < count; i++) {
    const particle = {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      size: 1,
      alpha: 0.5,
      phase: 0,
      speed: 1,
      wobble: 0,
      length: 10,
      seed: 0,
    }
    fxSeedParticle(particle, kind)
    particles[i] = particle
  }
  fxParticles = particles
  fxKind = kind
  fxClear()
}

function updateFxAccent() {
  const rgb = hexToRgb(effectiveAccent()) || { r: 255, g: 85, b: 0 }
  fxAccentCss = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`
}

function fxShouldRun() {
  return Boolean(
    els.fxCanvas &&
      fxCtx &&
      customizer.backgroundEffect !== 'none' &&
      !state.settings.reduceMotion &&
      !document.hidden &&
      fxWindowFocused,
  )
}

function fxRender(delta) {
  if (!fxCtx) return
  const ctx = fxCtx
  const width = fxWidth
  const height = fxHeight
  const particles = fxParticles
  const count = particles.length

  ctx.setTransform(fxDpr, 0, 0, fxDpr, 0, 0)
  ctx.clearRect(0, 0, width, height)
  if (!count) return

  if (fxKind === 'rain') {
    ctx.strokeStyle = 'rgba(196, 214, 255, 0.55)'
    ctx.lineWidth = 1
    ctx.lineCap = 'round'
    for (let i = 0; i < count; i++) {
      const p = particles[i]
      p.x += p.vx * delta
      p.y += p.vy * delta
      if (p.y > 1.08) {
        p.y = -0.08
        p.x = Math.random() * 1.1
      }
      if (p.x < -0.08) p.x = 1.08
      ctx.globalAlpha = p.alpha
      const x = p.x * width
      const y = p.y * height
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + p.length * 0.32, y + p.length)
      ctx.stroke()
    }
    ctx.globalAlpha = 1
    return
  }

  if (fxKind === 'dust') {
    ctx.fillStyle = '#ffffff'
    for (let i = 0; i < count; i++) {
      const p = particles[i]
      p.phase += p.speed * delta
      const nx = Math.sin(p.phase * 12.9898 + p.seed) * 43758.5453
      const ny = Math.sin(p.phase * 7.233 + p.seed * 1.7) * 24634.6345
      const x = (nx - Math.floor(nx)) * width
      const y = (ny - Math.floor(ny)) * height
      const flicker = 0.5 + 0.5 * Math.sin(p.phase * 2.7)
      ctx.globalAlpha = p.alpha * (0.35 + 0.65 * flicker)
      ctx.fillRect(x, y, p.size, p.size)
    }
    ctx.globalAlpha = 1
    return
  }

  if (fxKind === 'fireflies') {
    ctx.fillStyle = fxAccentCss
    for (let i = 0; i < count; i++) {
      const p = particles[i]
      p.x += p.vx * delta
      p.y += p.vy * delta
      if (p.x < 0) p.x += 1
      else if (p.x > 1) p.x -= 1
      if (p.y < 0) p.y += 1
      else if (p.y > 1) p.y -= 1
      p.phase += p.speed * delta

      const glow = 0.5 + 0.5 * Math.sin(p.phase * 1.7)
      const x = p.x * width
      const y = p.y * height
      ctx.globalAlpha = p.alpha * (0.12 + 0.18 * glow)
      ctx.beginPath()
      ctx.arc(x, y, p.size * 3.2, 0, Math.PI * 2)
      ctx.fill()
      ctx.globalAlpha = p.alpha * (0.35 + 0.65 * glow)
      ctx.beginPath()
      ctx.arc(x, y, p.size, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalAlpha = 1
    return
  }

  const snow = fxKind === 'snow'
  ctx.fillStyle = '#ffffff'
  for (let i = 0; i < count; i++) {
    const p = particles[i]
    p.x += p.vx * delta
    p.y += p.vy * delta
    p.phase += p.speed * delta

    if (snow) {
      if (p.y > 1.03) {
        p.y = -0.03
        p.x = Math.random()
      }
      if (p.x < -0.05) p.x = 1.05
      else if (p.x > 1.05) p.x = -0.05
    } else {
      if (p.x < 0) p.x += 1
      else if (p.x > 1) p.x -= 1
      if (p.y < 0) p.y += 1
      else if (p.y > 1) p.y -= 1
    }

    const wobble = snow ? Math.sin(p.phase) * p.wobble : 0
    const twinkle = snow
      ? 0.72 + 0.28 * Math.sin(p.phase * 0.9)
      : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(p.phase * 1.6))
    ctx.globalAlpha = clamp(p.alpha * twinkle, 0, 1)
    ctx.beginPath()
    ctx.arc((p.x + wobble) * width, p.y * height, p.size, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1
}

function fxTick(now) {
  fxRaf = 0
  if (!fxShouldRun()) return

  if (now - fxLastFrame < FX_FRAME_MS) {
    fxRaf = requestAnimationFrame(fxTick)
    return
  }

  const delta = Math.min(0.1, Math.max(0.001, (now - fxLastFrame) / 1000))
  fxLastFrame = now
  fxRender(delta)
  fxRaf = requestAnimationFrame(fxTick)
}

function fxStart() {
  if (fxRaf || !fxShouldRun()) return
  fxLastFrame = performance.now()
  fxRaf = requestAnimationFrame(fxTick)
}

function fxStop() {
  if (fxRaf) cancelAnimationFrame(fxRaf)
  fxRaf = 0
  fxClear()
}

function syncBackgroundEffect() {
  const canvas = els.fxCanvas
  if (!canvas) return

  resizeFxCanvas()
  if (!fxCtx) {
    fxCtx = canvas.getContext('2d', { alpha: true, desynchronized: true })
  }
  if (!fxCtx) return

  const kind = customizer.backgroundEffect
  const count = kind === 'none' ? 0 : fxParticleCount(customizer.effectIntensity)
  if (kind !== fxKind || count !== fxParticles.length) {
    buildFxPool(kind, customizer.effectIntensity)
  }

  updateFxAccent()
  if (fxShouldRun()) fxStart()
  else fxStop()
}

function initFxEngine() {
  if (!els.fxCanvas || els.fxCanvas.dataset.fxReady === '1') return
  els.fxCanvas.dataset.fxReady = '1'
  fxWindowFocused = !document.hidden

  window.addEventListener('resize', syncBackgroundEffect)
  window.addEventListener('focus', () => {
    fxWindowFocused = true
    syncBackgroundEffect()
  })
  window.addEventListener('blur', () => {
    fxWindowFocused = false
    fxStop()
  })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) fxStop()
    else syncBackgroundEffect()
  })
}

/* ------------------------------------------------------------------- wave */

function buildWave(track) {
  const seed = hashString(String(track.id) + '|' + track.title)
  const bars = 128
  const base = document.createDocumentFragment()
  const fill = document.createDocumentFragment()
  const heights = []

  for (let i = 0; i < bars; i++) {
    const envelope = 0.55 + 0.45 * Math.sin((i / bars) * Math.PI)
    const value = 0.16 + 0.84 * noise((seed % 9973) + i * 13.73)
    const height = clamp(Math.round(value * envelope * 100), 8, 100)
    heights.push(height)

    const a = document.createElement('i')
    a.style.height = height + '%'
    const b = document.createElement('i')
    b.style.height = height + '%'
    base.appendChild(a)
    fill.appendChild(b)
  }

  els.waveBase.replaceChildren(base)
  els.waveFill.replaceChildren(fill)
  buildSmoothWave(heights)
  setProgress(0, true)
}

function buildSmoothWave(heights) {
  if (!els.waveSmoothBase || !els.waveSmoothFill || !heights.length) return

  const points = heights.map((height, index) => ({
    x: (index / (heights.length - 1)) * 100,
    y: 100 - height,
  }))

  let path = `M 0 100 L 0 ${points[0].y.toFixed(2)}`
  for (let i = 0; i < points.length - 1; i++) {
    const current = points[i]
    const next = points[i + 1]
    const mid = (current.x + next.x) / 2
    path +=
      ` C ${mid.toFixed(2)} ${current.y.toFixed(2)},` +
      ` ${mid.toFixed(2)} ${next.y.toFixed(2)},` +
      ` ${next.x.toFixed(2)} ${next.y.toFixed(2)}`
  }
  path += ' L 100 100 Z'

  els.waveSmoothBase.setAttribute('d', path)
  els.waveSmoothFill.setAttribute('d', path)
}

function updateProgressNodes(ratio) {
  const value = clamp(ratio, 0, 1).toFixed(4)

  if (activeArtistProgress) {
    activeArtistProgress.style.transform = `scaleX(${value})`
  }

  if (!activeProfileWaves.length) return
  const percent = ((1 - clamp(ratio, 0, 1)) * 100).toFixed(2)
  const clip = ratio >= 1 ? 'inset(0 0 0 0)' : `inset(0 ${percent}% 0 0)`
  const percentRound = String(Math.round(clamp(ratio, 0, 1) * 100))

  for (const entry of activeProfileWaves) {
    if (entry.fill) entry.fill.style.clipPath = clip
    entry.node.setAttribute('aria-valuenow', percentRound)
  }
}

function setProgress(ms, forceText = false) {
  const duration = state.duration || (state.track && state.track.duration) || 0
  const ratio = duration > 0 ? clamp(ms / duration, 0, 1) : 0

  // Direct ref updates only: no player re-render and no CSS variable cascade.
  if (els.waveFill) {
    els.waveFill.style.clipPath =
      ratio >= 1 ? 'inset(0 0 0 0)' : `inset(0 ${((1 - ratio) * 100).toFixed(2)}% 0 0)`
  }
  if (els.waveLineFill) {
    els.waveLineFill.style.transform = `scaleX(${ratio.toFixed(4)})`
  }
  if (els.waveSmoothClipRect) {
    els.waveSmoothClipRect.setAttribute('transform', `scale(${ratio.toFixed(4)} 1)`)
  }

  const second = Math.floor(ms / 1000)
  if (forceText || second !== lastProgressSecond) {
    lastProgressSecond = second
    els.cur.textContent = fmtTime(second * 1000)
  }

  updateProgressNodes(ratio)
  if (state.clipOpen) syncClipPlayback()
}

/* ------------------------------------------------------------------ home */

const RECENT_KEY = 'sc_recent'
const RECENT_LIMIT = 8

function readRecent() {
  try {
    const list = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]')
    return Array.isArray(list) ? list.filter((item) => item && item.id) : []
  } catch {
    return []
  }
}

function writeRecent(list) {
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, RECENT_LIMIT)))
  } catch {}
}

function coverMarkup(track) {
  return track.artwork
    ? `<img src="${esc(track.artwork)}" alt="" loading="lazy" decoding="async" />`
    : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v12a3 3 0 1 1-2-2.83V8.2L11 9.6V18a3 3 0 1 1-2-2.83V18Z" /></svg>'
}

function rememberTrack(track) {
  const list = readRecent().filter((item) => String(item.id) !== String(track.id))
  list.unshift({
    id: track.id,
    source: trackSource(track),
    videoId: track.videoId || '',
    title: track.title,
    user: track.user,
    userId: track.userId,
    artwork: track.artwork,
    duration: track.duration,
    permalink: track.permalink,
    genre: track.genre,
    plays: track.plays,
    likes: track.likes,
    policy: track.policy,
    streamable: track.streamable,
  })
  writeRecent(list)
  renderRecent(list)
}

function renderRecent(list) {
  const recent = list || readRecent()
  if (!recent.length) {
    els.recentBlock.hidden = true
    return
  }

  const fragment = document.createDocumentFragment()
  recent.forEach((track) => {
    // div, а не button: у button в Chromium внутренний контейнер
    // сжимается по содержимому, и длинные названия вылезают за карточку.
    const card = document.createElement('div')
    card.className = 'card'
    card.setAttribute('role', 'button')
    card.tabIndex = 0
    card.dataset.id = String(track.id)
    const author = track.userId
      ? `<button type="button" class="card-sub artist-link" data-user="${esc(track.userId)}">${esc(track.user)}</button>`
      : `<span class="card-sub">${esc(track.user)}</span>`
    card.innerHTML =
      `<span class="card-cover">${coverMarkup(track)}` +
      `<span class="card-play">${ICON.play}</span></span>` +
      `<span class="card-title">${esc(track.title)}</span>` +
      `<span class="card-source">${sourceBadgeMarkup(track)}</span>` +
      author

    card.querySelectorAll('img').forEach((img) => {
      img.addEventListener('error', () => img.remove())
    })

    const open = (event) => {
      if (event && event.target.closest('.artist-link')) return
      const queue = readRecent()
      const index = queue.findIndex((item) => String(item.id) === String(track.id))
      state.queue = queue
      playIndex(index >= 0 ? index : 0)
    }

    card.addEventListener('click', open)
    card.addEventListener('keydown', (event) => {
      if (event.target.closest('.artist-link')) return
      if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
        event.preventDefault()
        open()
      }
    })

    fragment.appendChild(card)
  })

  els.recentGrid.replaceChildren(fragment)
  els.recentBlock.hidden = false
}

/* ---------------------------------------------------------------- account */

const LIKES_KEY = 'sc_likes'

function readLikesCache() {
  try {
    const cached = JSON.parse(localStorage.getItem(LIKES_KEY) || 'null')
    return cached && Array.isArray(cached.tracks) ? cached : null
  } catch {
    return null
  }
}

function writeLikesCache() {
  try {
    localStorage.setItem(
      LIKES_KEY,
      JSON.stringify({
        userId: state.account && state.account.id,
        at: state.likesAt,
        tracks: state.likes.slice(0, 120),
      }),
    )
  } catch {}
}

const PLAYLIST_LIKES_KEY = 'sc_playlist_likes'
const PLAYLIST_LIKES_TTL = 60 * 1000
const playlistLikeCheckedAt = new Map()
const playlistLikeBusy = new Set()
let playlistLikesSaveTimer = null

function readPlaylistLikesCache() {
  try {
    const cached = JSON.parse(localStorage.getItem(PLAYLIST_LIKES_KEY) || 'null')
    if (!cached || !Array.isArray(cached.ids)) return null
    return {
      userId: cached.userId,
      at: Number(cached.at) || 0,
      ids: cached.ids.map((id) => String(id)).filter(Boolean),
      playlists: Array.isArray(cached.playlists)
        ? cached.playlists
            .filter((playlist) => playlist && playlist.id)
            .map((playlist) => ({ ...playlist, liked: true }))
            .slice(0, 60)
        : [],
    }
  } catch {
    return null
  }
}

function writePlaylistLikesCache() {
  try {
    if (!state.account || !state.account.id) {
      localStorage.removeItem(PLAYLIST_LIKES_KEY)
      return
    }
    localStorage.setItem(
      PLAYLIST_LIKES_KEY,
      JSON.stringify({
        userId: state.account.id,
        at: state.playlistLikesAt,
        ids: Array.from(state.likedPlaylistIds),
        playlists: state.libraryLikedPlaylists.slice(0, 60),
      }),
    )
  } catch {}
}

function schedulePlaylistLikesCacheWrite() {
  clearTimeout(playlistLikesSaveTimer)
  playlistLikesSaveTimer = setTimeout(() => {
    playlistLikesSaveTimer = null
    writePlaylistLikesCache()
  }, 180)
}

function resetPlaylistLikeState() {
  state.likedPlaylistIds = new Set()
  state.playlistLikesAt = 0
  playlistLikeCheckedAt.clear()
  playlistLikeBusy.clear()
  clearTimeout(playlistLikesSaveTimer)
  playlistLikesSaveTimer = null
  try {
    localStorage.removeItem(PLAYLIST_LIKES_KEY)
  } catch {}
}

function isPlaylistLiked(playlistId) {
  return state.likedPlaylistIds.has(String(playlistId || ''))
}

function setTabs() {
  els.navHome.classList.toggle('active', state.view === 'home')
  els.navWave.classList.toggle('active', state.view === 'wave')
  els.navLikes.classList.toggle('active', state.view === 'likes')
  els.syncLikes.hidden = state.view !== 'likes' || !state.account
  els.waveRefresh.hidden = state.view !== 'wave' || !state.account
}

function renderAccountChip() {
  const account = state.account
  els.accountBtn.classList.toggle('on', Boolean(account))

  if (account) {
    els.accountName.textContent = account.username || account.name || 'Аккаунт'
    els.accountBtn.title = 'Аккаунт: @' + (account.username || '')
    els.accountAvatar.innerHTML = account.avatar
      ? `<img src="${esc(account.avatar)}" alt="" decoding="async" />`
      : `<span class="acc-initial">${esc((account.username || '?').slice(0, 1).toUpperCase())}</span>`
  } else {
    els.accountName.textContent = 'Войти'
    els.accountBtn.title = 'Войти в аккаунт SoundCloud'
    els.accountAvatar.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">' +
      '<circle cx="12" cy="8.4" r="3.6" /><path d="M5.2 20a6.8 6.8 0 0 1 13.6 0" stroke-linecap="round" /></svg>'
  }

  els.accountAvatar.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => img.remove())
  })
  updateCommentsAuth()
}

function openAccount() {
  closeLyrics()
  renderAccountPanel()
  els.accountView.hidden = false
}

function closeAccount() {
  els.accountView.hidden = true
}

function renderAccountPanel() {
  const account = state.account

  if (!account) {
    els.accBody.innerHTML =
      '<p class="acc-hint">Подключи профиль SoundCloud — приложение подтянет твои публичные лайки и будет обновлять их автоматически. Пароль не нужен.</p>' +
      '<div class="field"><label for="accInput">Ссылка на профиль или ник</label>' +
      '<input id="accInput" placeholder="soundcloud.com/ник или ник" spellcheck="false" autocomplete="off" /></div>' +
      '<div class="acc-actions"><button class="btn primary" id="accConnect" type="button">Подключить</button>' +
      '<button class="btn" id="accLogin" type="button">Войти в аккаунт SoundCloud</button></div>' +
      '<p class="acc-hint acc-auth-hint">Вход нужен, чтобы ставить и убирать лайки прямо из плеера.</p>' +
      '<p class="acc-note err" id="accError" hidden></p>'

    const input = $('#accInput', els.accBody)
    const connect = $('#accConnect', els.accBody)
    connect.addEventListener('click', connectAccount)
    const loginButton = $('#accLogin', els.accBody)
    if (loginButton) loginButton.addEventListener('click', loginAccount)
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') connectAccount()
    })
    setTimeout(() => input.focus(), 40)
    return
  }

  const since = state.likesAt
    ? 'Последняя синхронизация: ' +
      new Date(state.likesAt).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
    : 'Лайки ещё не загружены'

  const authLabel = account.authenticated
    ? 'Вход выполнен — лайки синхронизируются'
    : 'Вход не выполнен — доступно только чтение лайков'
  const authButton = account.authenticated
    ? '<button class="btn" id="accAuthLogout" type="button">Выйти из SoundCloud</button>'
    : '<button class="btn primary" id="accLogin" type="button">Войти в аккаунт SoundCloud</button>'
  const authHint = account.authenticated
    ? ''
    : '<p class="acc-hint acc-auth-hint">Чтобы ставить и убирать лайки прямо из плеера, войди в SoundCloud. Пароль вводится на сайте SoundCloud.</p>'

  els.accBody.innerHTML =
    '<div class="acc-profile">' +
    `<span class="acc-photo">${account.avatar ? `<img src="${esc(account.avatar)}" alt="" decoding="async" />` : ''}</span>` +
    '<div class="acc-id">' +
    `<b>${esc(account.name || account.username)}</b>` +
    `<a href="#" class="acc-link" id="accProfileLink">@${esc(account.username)}</a>` +
    `<span class="acc-stats">${account.likes} лайков · ${account.tracks} треков · ${account.followers} подписчиков</span>` +
    '</div></div>' +
    '<div class="acc-actions">' +
    '<button class="btn primary" id="accWave" type="button">Миксы</button>' +
    authButton +
    '<button class="btn" id="accSync" type="button">Синхронизировать</button>' +
    '<button class="btn" id="accLogout" type="button">Отключить</button>' +
    '</div>' +
    `<p class="acc-note" id="accNote">${esc(since)}</p>` +
    `<p class="acc-note ${account.authenticated ? 'ok' : ''}">${esc(authLabel)}</p>` +
    authHint

  $('#accProfileLink', els.accBody).addEventListener('click', (event) => {
    event.preventDefault()
    closeAccount()
    if (account.id) openProfile(account.id)
    else if (account.permalink) api.openExternal(account.permalink)
  })
  $('#accWave', els.accBody).addEventListener('click', () => {
    closeAccount()
    showWave({ autoplay: true })
  })
  $('#accSync', els.accBody).addEventListener('click', async () => {
    closeAccount()
    showLikes()
    await syncLikes({ force: true })
  })
  const loginButton = $('#accLogin', els.accBody)
  if (loginButton) loginButton.addEventListener('click', loginAccount)
  const authLogoutButton = $('#accAuthLogout', els.accBody)
  if (authLogoutButton) authLogoutButton.addEventListener('click', logoutAuth)
  $('#accLogout', els.accBody).addEventListener('click', disconnectAccount)
}

async function loginAccount() {
  const button = $('#accLogin', els.accBody)
  if (button) {
    button.disabled = true
    button.textContent = 'Открываю окно входа…'
  }

  try {
    const account = await api.accountLogin()
    state.account = account || (await api.accountGet())
    resetLibraryCaches()
    renderAccountChip()
    renderAccountPanel()
    showToast('Вход выполнен: @' + ((state.account && state.account.username) || ''))
    syncLikeStatus(state.track)
    syncVisiblePlaylistLikes()
    syncLikes({ force: true, silent: true })
  } catch (err) {
    showToast(errorText(err, 'Не удалось войти в SoundCloud'))
    renderAccountPanel()
  }
}

async function logoutAuth() {
  try {
    state.account = (await api.accountLogout()) || null
    resetLibraryCaches()
    state.libraryTab = 'tracks'
    renderAccountChip()
    renderAccountPanel()
    setLikeUi(false, false)
    syncVisiblePlaylistLikes()
    if (state.view === 'likes') showLikes({ keepScroll: true })
    showToast('Выход из SoundCloud выполнен')
  } catch {
    showToast('Не удалось выйти из SoundCloud')
  }
}

async function connectAccount() {
  const input = $('#accInput', els.accBody)
  const error = $('#accError', els.accBody)
  const button = $('#accConnect', els.accBody)
  const value = input ? input.value.trim() : ''
  if (!value || !button) return

  button.disabled = true
  button.textContent = 'Подключаю…'
  if (error) error.hidden = true

  try {
    const account = await api.accountResolve(value)
    state.account = await api.accountSet(account)
    resetLibraryCaches()
    clearWave()
    renderAccountChip()
    syncLikeStatus(state.track)
    syncVisiblePlaylistLikes()
    showToast('Аккаунт @' + account.username + ' подключён')
    closeAccount()
    showLikes()
    await syncLikes({ force: true, silent: true })
  } catch (err) {
    if (error) {
      error.hidden = false
      error.textContent = (err && err.message) || 'Не удалось подключить профиль'
    }
    button.disabled = false
    button.textContent = 'Подключить'
  }
}

async function disconnectAccount() {
  try {
    await api.accountClear()
  } catch {}
  state.account = null
  state.likes = []
  state.likesAt = 0
  state.likesNext = false
  state.likesLoaded = false
  resetLibraryCaches()
  localStorage.removeItem(LIKES_KEY)
  clearWave()
  renderAccountChip()
  setLikeUi(false, false)
  syncVisiblePlaylistLikes()
  closeAccount()
  if (state.view === 'likes') showLikes()
  else if (state.view === 'wave') showWave()
  showToast('Аккаунт отключён')
}

async function syncLikes(options = {}) {
  const { force = false, silent = false, append = false } = options
  if (!state.account || state.likesLoading) return

  if (!append && !force && state.likes.length) {
    if (state.view === 'likes') renderLibraryContent()
    return
  }

  state.likesLoading = true
  if (!silent) els.syncLikes.disabled = true
  const accountId = String(state.account.id)

  try {
    const offset = append ? state.likes.length : 0
    const result = await api.accountLikes({
      userId: state.account.id,
      offset,
      limit: 48,
    })
    // Аккаунт мог смениться, пока шёл запрос — старые лайки не должны
    // попасть в чужую библиотеку.
    if (!state.account || String(state.account.id) !== accountId) return
    const tracks = (result && result.tracks) || []
    state.likes = append ? state.likes.concat(tracks) : tracks
    state.likesNext = Boolean(result && result.next)
    state.likesAt = Date.now()
    state.likesLoaded = true
    writeLikesCache()
    if (state.view === 'likes') renderLibraryContent()
    if (!silent && !append) {
      showToast('Лайки синхронизированы: ' + state.likes.length)
    }
  } catch (err) {
    if (!state.account || String(state.account.id) !== accountId) return
    if (!silent) showToast('Лайки: ' + ((err && err.message) || 'не удалось загрузить'))
    if (!state.likes.length) {
      state.likesLoaded = true
      if (state.view === 'likes' && state.libraryTab === 'tracks') {
        renderLikesEmpty(
          (err && err.message) || '',
          $('#libraryContent', els.results) || els.results,
        )
      }
    }
  } finally {
    state.likesLoading = false
    els.syncLikes.disabled = false
  }
}

function resetLibraryCaches() {
  state.libraryPlaylists = []
  state.libraryLikedPlaylists = []
  state.libraryPlaylistsLoaded = false
  state.libraryPlaylistsLoading = false
  state.libraryPlaylistsError = ''
  state.libraryPlaylistsAt = 0
  resetPlaylistLikeState()
}

function showLikes(options = {}) {
  closeLyrics()
  state.view = 'likes'
  state.viewState = { type: 'likes' }
  setTabs()
  els.hero.hidden = true
  els.results.hidden = false
  els.pageBack.hidden = true

  if (!state.account) {
    setPage('Библиотека', '')
    els.results.replaceChildren()

    const box = document.createElement('div')
    box.className = 'empty'
    box.innerHTML =
      '<h3>Библиотека SoundCloud</h3>' +
      '<p>Подключи профиль — здесь появятся лайки, свои плейлисты и сохранённые подборки. Список обновляется автоматически.</p>'
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'btn primary'
    button.textContent = 'Подключить аккаунт'
    button.addEventListener('click', openAccount)
    box.appendChild(button)
    els.results.appendChild(box)
    return
  }

  setPage('Библиотека', '@' + state.account.username)

  const tabs = document.createElement('div')
  tabs.className = 'library-tabs'
  tabs.setAttribute('role', 'tablist')
  tabs.setAttribute('aria-label', 'Библиотека')
  tabs.innerHTML =
    `<button type="button" class="library-tab" role="tab" data-library-tab="tracks">Треки</button>` +
    `<button type="button" class="library-tab" role="tab" data-library-tab="playlists">Плейлисты</button>`
  tabs.addEventListener('click', (event) => {
    const button = event.target.closest('[data-library-tab]')
    if (!button) return
    const tab = button.dataset.libraryTab
    if (!tab || tab === state.libraryTab) return
    state.libraryTab = tab
    updateLibraryTabs()
    renderLibraryContent()
    if (tab === 'playlists') syncLibraryPlaylists({ force: true })
  })

  const content = document.createElement('div')
  content.className = 'library-content'
  content.id = 'libraryContent'

  els.results.replaceChildren(tabs, content)
  updateLibraryTabs()
  renderLibraryContent()
  if (state.libraryTab === 'playlists') syncLibraryPlaylists({ force: true })
  if (!options.keepScroll) els.main.scrollTop = 0
}

function updateLibraryTabs() {
  $$('[data-library-tab]', els.results).forEach((tab) => {
    const active = tab.dataset.libraryTab === state.libraryTab
    tab.classList.toggle('active', active)
    tab.setAttribute('aria-selected', active ? 'true' : 'false')
  })
}

function renderLibraryContent() {
  const content = $('#libraryContent', els.results)
  if (!content) return
  if (state.libraryTab === 'playlists') renderLibraryPlaylists(content)
  else renderLibraryTracks(content)
}

function renderLibraryTracks(host) {
  const tracks = state.likes
  if (!tracks.length) {
    if (state.likesLoaded) {
      renderLikesEmpty('', host)
    } else {
      host.replaceChildren()
      const box = document.createElement('div')
      box.className = 'empty'
      box.innerHTML =
        '<h3>Загружаю лайки…</h3><p>Подтягиваю треки из твоего профиля SoundCloud.</p>'
      host.appendChild(box)
      syncLikes({ force: true, silent: true })
    }
    return
  }

  state.queue = tracks.slice()

  const fragment = document.createDocumentFragment()
  const toolbar = document.createElement('div')
  toolbar.className = 'library-toolbar'
  const toolbarInfo = document.createElement('div')
  toolbarInfo.className = 'library-toolbar-info'
  toolbarInfo.innerHTML =
    '<h3>Лайкнутые треки</h3>' +
    `<span>${fmtCount(tracks.length)} ${plural(tracks.length, 'трек', 'трека', 'треков')}</span>`
  toolbar.appendChild(toolbarInfo)
  const shuffleButton = document.createElement('button')
  shuffleButton.type = 'button'
  shuffleButton.className = 'btn primary library-shuffle'
  shuffleButton.innerHTML = ICON.shuffle + '<span>Перемешать</span>'
  shuffleButton.disabled = tracks.length < 2
  shuffleButton.title = 'Перемешать все лайкнутые треки и начать воспроизведение'
  shuffleButton.addEventListener('click', startLikedShuffle)
  toolbar.appendChild(shuffleButton)
  fragment.appendChild(toolbar)

  const rows = document.createElement('div')
  rows.className = 'list'
  fragment.appendChild(rows)

  if (state.likesNext) {
    const more = document.createElement('button')
    more.type = 'button'
    more.className = 'btn more'
    more.textContent = 'Показать ещё'
    more.addEventListener('click', () => syncLikes({ append: true }))
    fragment.appendChild(more)
  }

  host.replaceChildren(fragment)
  mountLazyList(rows, tracks, (track, index) => makeRow(track, index), { key: 'likes' })
  markRows()
}

function startLikedShuffle() {
  const tracks = shuffleArray(state.likes)
  if (!tracks.length) return

  state.likes = tracks
  state.qi = -1
  renderLibraryContent()
  if (!state.settings.shuffle) saveSettings({ shuffle: true })
  playIndex(0)
  showToast(
    `Перемешано: ${fmtCount(tracks.length)} ${plural(tracks.length, 'трек', 'трека', 'треков')}`,
  )
}

function renderLikesEmpty(message, host = els.results) {
  host.replaceChildren()
  const box = document.createElement('div')
  box.className = 'empty'
  box.innerHTML =
    '<h3>Лайков пока нет</h3>' +
    `<p>${esc(message || 'Поставь лайки трекам в SoundCloud — после синхронизации они появятся здесь.')}</p>`
  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'btn'
  button.textContent = 'Обновить'
  button.addEventListener('click', () => syncLikes({ force: true }))
  box.appendChild(button)
  host.appendChild(box)
}

function libraryPlaylistSection(title, playlists) {
  const section = document.createElement('section')
  section.className = 'library-section'
  const head = document.createElement('div')
  head.className = 'profile-section-head'
  head.innerHTML = `<h3>${esc(title)}</h3><span>${fmtCount(playlists.length)}</span>`
  section.appendChild(head)

  if (!playlists.length) {
    const empty = document.createElement('p')
    empty.className = 'profile-empty'
    empty.textContent = title === 'Мне нравятся' ? 'Пока нет лайкнутых плейлистов.' : 'Пока нет своих плейлистов.'
    section.appendChild(empty)
    return section
  }

  const grid = document.createElement('div')
  grid.className = 'profile-playlists'
  playlists.forEach((playlist) => grid.appendChild(makePlaylistCard(playlist)))
  section.appendChild(grid)
  return section
}

function renderLibraryPlaylists(host) {
  if (!state.libraryPlaylistsLoaded) {
    if (state.libraryPlaylistsError) {
      host.replaceChildren()
      const box = document.createElement('div')
      box.className = 'empty'
      box.innerHTML =
        '<h3>Не удалось загрузить плейлисты</h3>' +
        `<p>${esc(state.libraryPlaylistsError)}</p>`
      const button = document.createElement('button')
      button.type = 'button'
      button.className = 'btn'
      button.textContent = 'Повторить'
      button.addEventListener('click', () => syncLibraryPlaylists({ force: true }))
      box.appendChild(button)
      host.appendChild(box)
      return
    }

    host.replaceChildren()
    const box = document.createElement('div')
    box.className = 'empty'
    box.innerHTML =
      '<h3>Загружаю плейлисты…</h3><p>Собираю твои плейлисты и сохранённые подборки SoundCloud.</p>'
    host.appendChild(box)
    syncLibraryPlaylists()
    return
  }

  const fragment = document.createDocumentFragment()
  fragment.appendChild(libraryPlaylistSection('Мои плейлисты', state.libraryPlaylists))
  fragment.appendChild(libraryPlaylistSection('Мне нравятся', state.libraryLikedPlaylists))
  host.replaceChildren(fragment)
}

async function syncLibraryPlaylists(options = {}) {
  if (!state.account || state.libraryPlaylistsLoading) return
  if (
    state.libraryPlaylistsLoaded &&
    !options.force &&
    Date.now() - state.libraryPlaylistsAt < PLAYLIST_LIKES_TTL
  ) {
    renderLibraryContent()
    return
  }

  state.libraryPlaylistsLoading = true
  state.libraryPlaylistsError = ''
  const accountId = String(state.account.id)
  try {
    const own = await api.accountPlaylists({ kind: 'own', limit: 50 })
    let liked = { playlists: state.libraryLikedPlaylists }
    try {
      liked = await api.accountPlaylists({ kind: 'liked', limit: 50 })
    } catch {}
    if (!state.account || String(state.account.id) !== accountId) return
    state.libraryPlaylists = own.playlists || []
    state.libraryLikedPlaylists = (liked.playlists || []).map((playlist) => ({
      ...playlist,
      liked: true,
    }))
    for (const playlist of state.libraryLikedPlaylists) {
      if (playlist && playlist.id) state.likedPlaylistIds.add(String(playlist.id))
    }
    state.playlistLikesAt = Date.now()
    state.libraryPlaylistsAt = Date.now()
    state.libraryPlaylistsLoaded = true
    writePlaylistLikesCache()
  } catch (err) {
    if (state.account && String(state.account.id) === accountId) {
      state.libraryPlaylistsError = errorText(err, 'SoundCloud не отдал список плейлистов.')
    }
  } finally {
    state.libraryPlaylistsLoading = false
    if (
      state.account &&
      String(state.account.id) === accountId &&
      state.view === 'likes' &&
      state.libraryTab === 'playlists'
    ) {
      renderLibraryContent()
    }
  }
}

/* ---------------------------------------------------------------- миксы */

const WAVE_KEY = 'sc_wave'
const MIX_HISTORY_KEY = 'sc_mix_history_v1'
const MIX_HISTORY_LIMIT = 150

function readWaveCache() {
  try {
    const cached = JSON.parse(localStorage.getItem(WAVE_KEY) || 'null')
    return cached && Array.isArray(cached.tracks) ? cached : null
  } catch {
    return null
  }
}

function mixHistoryUserKey() {
  return state.account && state.account.id ? String(state.account.id) : ''
}

function readMixHistory() {
  const key = mixHistoryUserKey()
  if (!key) return []
  const store = readJsonStorage(MIX_HISTORY_KEY, {})
  const list =
    store && typeof store === 'object' && !Array.isArray(store) && Array.isArray(store[key])
      ? store[key]
      : []
  return list
    .map((value) => String(value))
    .filter(Boolean)
    .slice(0, MIX_HISTORY_LIMIT)
}

function rememberMixHistory(tracks) {
  const key = mixHistoryUserKey()
  if (!key || !Array.isArray(tracks) || !tracks.length) return

  const ids = tracks.map((track) => String((track && track.id) || '')).filter(Boolean)
  if (!ids.length) return

  const store = readJsonStorage(MIX_HISTORY_KEY, {})
  const safeStore =
    store && typeof store === 'object' && !Array.isArray(store) ? { ...store } : {}
  const previous = Array.isArray(safeStore[key]) ? safeStore[key].map(String) : []
  safeStore[key] = Array.from(new Set([...ids, ...previous])).slice(0, MIX_HISTORY_LIMIT)
  writeJsonStorage(MIX_HISTORY_KEY, safeStore)
}

function writeWaveCache() {
  try {
    localStorage.setItem(
      WAVE_KEY,
      JSON.stringify({
        userId: state.account && state.account.id,
        at: state.waveAt,
        tracks: state.wave.slice(0, 80),
        seeds: state.waveSeeds.slice(0, 6),
        totalLikes: state.waveTotalLikes,
      }),
    )
  } catch {}
}

function clearWave() {
  state.wave = []
  state.waveAt = 0
  state.waveSeeds = []
  state.waveTotalLikes = 0
  state.waveLoaded = false
  state.waveNeedsRefresh = false
  try {
    localStorage.removeItem(WAVE_KEY)
  } catch {}
  renderWaveCta()
}

function likeCount() {
  return state.waveTotalLikes || (state.account && Number(state.account.likes)) || 0
}

function waveSubtitle() {
  if (!state.account) return ''
  const name = '@' + state.account.username
  const total = likeCount()
  return total ? name + ' · по ' + total + ' лайкам' : name
}

function renderWaveCta() {
  const on = Boolean(state.account)
  els.waveCta.hidden = !on
  if (!on) return
  const total = likeCount()
  els.waveCtaSub.textContent = total
    ? 'Рекомендации по ' + total + ' лайкам'
    : 'Рекомендации по твоим лайкам'
}

async function showWave(options = {}) {
  closeLyrics()
  state.view = 'wave'
  state.viewState = { type: 'wave' }
  setTabs()
  els.hero.hidden = true
  els.results.hidden = false
  els.pageBack.hidden = true
  els.main.scrollTop = 0

  if (!state.account) {
    setPage('Миксы', '')
    els.results.replaceChildren()

    const box = document.createElement('div')
    box.className = 'empty'
    box.innerHTML =
      '<h3>Миксы</h3>' +
      '<p>Подключи профиль SoundCloud — миксы собираются из треков, которые ты лайкнул, и ищут похожие.</p>'
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'btn primary'
    button.textContent = 'Подключить аккаунт'
    button.addEventListener('click', openAccount)
    box.appendChild(button)
    els.results.appendChild(box)
    return
  }

  setPage('Миксы', waveSubtitle())

  const needsFresh = Boolean(state.waveNeedsRefresh)
  state.waveNeedsRefresh = false

  if (state.wave.length) {
    renderWave()
    if (needsFresh) {
      await syncWave({ force: true, silent: true })
    } else if (Date.now() - state.waveAt > 20 * 60 * 1000) {
      syncWave({ silent: true })
    }
  } else if (state.waveLoaded) {
    renderWaveEmpty('')
  } else {
    renderWaveLoading()
    await syncWave({ silent: true })
  }

  if (state.view === 'wave' && options.autoplay && state.wave.length) playIndex(0)
}

async function syncWave(options = {}) {
  const { force = false, silent = false } = options
  if (!state.account || state.waveLoading) return

  state.waveLoading = true
  if (!silent) els.waveRefresh.disabled = true
  const userId = state.account.id

  try {
    const result = await api.wave({ userId, force, recentIds: readMixHistory() })
    if (!state.account || String(state.account.id) !== String(userId)) return
    state.wave = (result && result.tracks) || []
    state.waveSeeds = (result && result.seeds) || []
    state.waveTotalLikes = (result && result.totalLikes) || 0
    state.waveAt = Date.now()
    state.waveLoaded = true
    state.waveNeedsRefresh = false
    if (result && !result.fromCache) rememberMixHistory(state.wave)
    writeWaveCache()
    renderWaveCta()

    if (state.view === 'wave') {
      setPage('Миксы', waveSubtitle())
      if (state.wave.length) renderWave()
      else renderWaveEmpty('')
    }

    if (!silent) {
      showToast(
        state.wave.length
          ? 'Миксы обновлены: ' + state.wave.length + ' треков'
          : 'Пока не из чего собрать миксы',
      )
    }
  } catch (err) {
    state.waveLoaded = true
    state.waveNeedsRefresh = false
    if (!silent) showToast('Миксы: ' + ((err && err.message) || 'не удалось собрать'))
    if (state.view === 'wave' && !state.wave.length) {
      renderWaveEmpty((err && err.message) || '')
    }
  } finally {
    state.waveLoading = false
    els.waveRefresh.disabled = false
  }
}

function renderWave() {
  const tracks = state.wave
  if (!tracks.length) {
    renderWaveEmpty('')
    return
  }

  state.queue = tracks.slice()
  els.hero.hidden = true
  els.results.hidden = false

  const fragment = document.createDocumentFragment()
  tracks.forEach((track, index) => fragment.appendChild(makeRow(track, index)))

  if (state.waveSeeds.length) {
    const note = document.createElement('p')
    note.className = 'wave-seeds'
    note.textContent =
      'Похоже на: ' +
      state.waveSeeds
        .slice(0, 3)
        .map((seed) => seed.user + ' — ' + seed.title)
        .join(' · ')
    fragment.appendChild(note)
  }

  els.results.replaceChildren(fragment)
  markRows()
}

function renderWaveEmpty(message) {
  els.results.replaceChildren()

  const noLikes = !message && state.waveLoaded && state.waveTotalLikes === 0
  const title = message
    ? 'Не удалось собрать миксы'
    : noLikes
      ? 'В лайках пока пусто'
      : 'Похожих треков не нашлось'
  const text = message
    ? message
    : noLikes
      ? 'Поставь несколько лайков в SoundCloud — миксы собираются из них.'
      : 'Попробуй обновить миксы — SoundCloud иногда отдаёт мало похожих треков.'

  const box = document.createElement('div')
  box.className = 'empty'
  box.innerHTML = `<h3>${esc(title)}</h3><p>${esc(text)}</p>`

  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'btn'
  button.textContent = 'Обновить миксы'
  button.addEventListener('click', () => syncWave({ force: true }))
  box.appendChild(button)
  els.results.appendChild(box)
}

function renderWaveLoading() {
  els.results.replaceChildren()
  for (let i = 0; i < 8; i++) {
    const row = document.createElement('div')
    row.className = 'sk-row'
    row.innerHTML =
      '<div class="sk circle"></div>' +
      '<div class="sk cover"></div>' +
      '<div><div class="sk line" style="width:46%;margin-bottom:7px"></div><div class="sk line" style="width:26%;opacity:.7"></div></div>' +
      '<div class="sk line"></div>'
    els.results.appendChild(row)
  }
}

/* ---------------------------------------------------------------- артист */

function openArtist(userId) {
  const id = String(userId || '')
  if (!id) return

  closeLyrics()

  const current = state.viewState
  if (current && current.type === 'artist' && String(current.id) === id) {
    els.main.scrollTop = 0
    return
  }

  if (current) {
    state.backStack.push({ ...current, scroll: els.main.scrollTop })
    if (state.backStack.length > 30) state.backStack.shift()
  }
  showArtist(id)
}

function restoreView(descriptor) {
  if (!descriptor) {
    showHome()
    return
  }

  if (descriptor.type === 'likes') {
    showLikes()
  } else if (descriptor.type === 'wave') {
    showWave()
  } else if (descriptor.type === 'tracks' && Array.isArray(descriptor.tracks)) {
    renderTracks(descriptor.tracks, descriptor.title || 'Треки', descriptor.sub || '')
  } else if (descriptor.type === 'search') {
    renderSearchResults(
      descriptor.tracks || [],
      descriptor.users || [],
      descriptor.title || 'Поиск',
      descriptor.sub || '',
      {
        scroll: descriptor.scroll,
        youtube: descriptor.youtube || null,
        playlists: descriptor.playlists || [],
      },
    )
    return
  } else if (descriptor.type === 'profile') {
    showProfile(descriptor.id, { scroll: descriptor.scroll })
    return
  } else if (descriptor.type === 'playlist') {
    showPlaylist(descriptor.id, { scroll: descriptor.scroll })
    return
  } else if (descriptor.type === 'artist') {
    showArtist(descriptor.id, { scroll: descriptor.scroll })
    return
  } else {
    showHome()
    return
  }

  requestAnimationFrame(() => {
    els.main.scrollTop = Number(descriptor.scroll) || 0
  })
}

function goBack() {
  restoreView(state.backStack.pop())
}

async function showArtist(userId, options = {}) {
  const id = String(userId || '')
  if (!id) return

  state.view = 'artist'
  state.viewState = { type: 'artist', id }
  state.artistId = id
  state.artist = null
  state.artistTracks = []
  state.artistNext = false
  state.artistTracksLoading = false
  state.followBusy = false

  setTabs()
  els.hero.hidden = true
  els.results.hidden = false
  els.pageBack.hidden = false
  els.main.scrollTop = 0
  setPage('Профиль артиста', '')
  renderArtistLoading()

  try {
    const result = await api.userGet({ userId: Number(id) || id, limit: 30 })
    if (state.view !== 'artist' || String(state.artistId) !== id) return
    if (!result || !result.artist) throw new Error('Профиль артиста не найден')

    state.artist = result.artist
    state.artist.following = Boolean(result.following)
    state.artistTracks = result.tracks || []
    state.artistNext = Boolean(result.next)
    renderArtist()

    if (options.scroll) {
      requestAnimationFrame(() => {
        els.main.scrollTop = Number(options.scroll) || 0
      })
    }
  } catch (err) {
    if (state.view !== 'artist' || String(state.artistId) !== id) return
    els.pageBack.hidden = false
    showEmpty(
      'Не удалось открыть профиль',
      errorText(err, 'SoundCloud не отдал данные артиста.'),
    )
  }
}

function renderArtistLoading() {
  const page = document.createElement('div')
  page.className = 'artist-page artist-page-loading'
  page.innerHTML =
    '<div class="sk artist-banner-sk"></div>' +
    '<div class="artist-body">' +
    Array.from({ length: 6 }, () => {
      return (
        '<div class="sk-row">' +
        '<div class="sk circle"></div>' +
        '<div class="sk cover"></div>' +
        '<div><div class="sk line" style="width:44%;margin-bottom:7px"></div><div class="sk line" style="width:26%;opacity:.7"></div></div>' +
        '<div class="sk line" style="width:42px"></div>' +
        '</div>'
      )
    }).join('') +
    '</div>'
  els.results.replaceChildren(page)
}

function renderArtist() {
  const artist = state.artist
  if (!artist) return

  const banner = artist.banner || ''
  const location = [artist.city, artist.country].filter(Boolean).join(', ')
  const description = String(artist.description || '').trim()
  const avatar = artist.avatar
    ? `<img src="${esc(artist.avatar)}" alt="" decoding="async" />`
    : esc((artist.username || '?').slice(0, 1).toUpperCase())
  const verified = artist.verified
    ? '<span class="artist-verified" title="Проверенный артист">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="currentColor" />' +
      '<path d="m8.4 12.4 2.5 2.4 4.7-5.2" fill="none" stroke="#0b0b0d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>' +
      '</span>'
    : ''

  const page = document.createElement('div')
  page.className = 'artist-page'
  page.innerHTML =
    `<section class="artist-hero${banner ? '' : ' no-banner'}">` +
    '<span class="artist-hero-shade"></span>' +
    '<div class="artist-hero-inner">' +
    `<span class="artist-avatar">${avatar}</span>` +
    '<div class="artist-id">' +
    `<h2 class="artist-name"><span>${esc(artist.username || artist.name)}</span>${verified}</h2>` +
    '<div class="artist-meta">' +
    (location ? `<span>${esc(location)}</span>` : '') +
    `<span id="artistFollowers">${fmtCount(artist.followers)} ${plural(artist.followers, 'подписчик', 'подписчика', 'подписчиков')}</span>` +
    `<span>${fmtCount(artist.tracks)} ${plural(artist.tracks, 'трек', 'трека', 'треков')}</span>` +
    '</div>' +
    '</div>' +
    `<button type="button" class="btn artist-follow${artist.following ? ' following' : ''}" id="artistFollow">${artist.following ? 'Вы подписаны' : 'Подписаться'}</button>` +
    '</div>' +
    '</section>' +
    '<div class="artist-body">' +
    (description
      ? `<p class="artist-bio">${esc(description)}</p>`
      : '') +
    '<div class="artist-tracks-head">' +
    '<h3>Треки</h3>' +
    '<span id="artistTracksCount"></span>' +
    '</div>' +
    '<div class="artist-tracks" id="artistTracks"></div>' +
    '<button type="button" class="btn more" id="artistMore" hidden>Показать ещё</button>' +
    '</div>'

  const hero = page.querySelector('.artist-hero')
  if (banner) {
    hero.style.backgroundImage = 'url("' + String(banner).replace(/"/g, '%22') + '")'
  }

  els.results.replaceChildren(page)
  setPage('Профиль артиста', '@' + (artist.username || ''))
  wireArtist()
  renderArtistTracks()
}

function wireArtist() {
  const follow = $('#artistFollow', els.results)
  if (follow) follow.addEventListener('click', toggleArtistFollow)

  const more = $('#artistMore', els.results)
  if (more) more.addEventListener('click', loadMoreArtistTracks)
}

function makeArtistRow(track, index) {
  const row = document.createElement('div')
  row.className = 'artist-row'
  row.dataset.index = String(index)
  row.dataset.id = String(track.id)

  const cover = track.artwork ? `<img src="${esc(track.artwork)}" alt="" loading="lazy" decoding="async" />` : ''
  const stats = [
    fmtDate(track.createdAt),
    fmtCount(track.plays) + ' ' + plural(track.plays, 'прослушивание', 'прослушивания', 'прослушиваний'),
    fmtCount(track.likes) + ' ' + plural(track.likes, 'лайк', 'лайка', 'лайков'),
  ].filter(Boolean)

  row.innerHTML =
    `<button type="button" class="rowplay" title="Слушать">${ICON.play}</button>` +
    `<span class="row-cover">${cover}</span>` +
    '<span class="artist-row-main">' +
    `<span class="row-title">${esc(track.title)}${sourceBadgeMarkup(track)}</span>` +
    '<span class="artist-row-stats">' +
    stats.map((item) => `<span>${esc(item)}</span>`).join('') +
    '</span>' +
    '<span class="artist-row-progress"><i></i></span>' +
    '</span>' +
    `<span class="row-dur">${fmtTime(track.duration)}</span>`

  row.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => img.remove())
  })

  row.addEventListener('click', () => {
    state.queue = state.artistTracks.slice()
    playIndex(index)
  })

  return row
}

function renderArtistTracks() {
  const container = $('#artistTracks', els.results)
  if (!container || !state.artist) return

  const tracks = state.artistTracks
  const key = 'artist-tracks:' + String(state.artist.id)

  if (!tracks.length) {
    clearLazyList(key)
    const empty = document.createElement('p')
    empty.className = 'artist-empty'
    empty.textContent = 'У этого артиста пока нет треков.'
    container.replaceChildren(empty)
  } else {
    mountLazyList(container, tracks, (track, index) => makeArtistRow(track, index), { key })
  }

  const count = $('#artistTracksCount', els.results)
  if (count) count.textContent = tracks.length + (state.artistNext ? '+' : '')

  updateArtistMoreButton()
  markRows()
  setProgress(trackPositionMs())
}

function updateArtistMoreButton() {
  const button = $('#artistMore', els.results)
  if (!button) return
  button.hidden = !state.artistNext
  button.disabled = state.artistTracksLoading
  button.textContent = state.artistTracksLoading ? 'Загружаю…' : 'Показать ещё'
}

async function loadMoreArtistTracks() {
  const artist = state.artist
  if (!artist || state.artistTracksLoading || !state.artistNext) return

  state.artistTracksLoading = true
  updateArtistMoreButton()

  try {
    const result = await api.userTracks({
      userId: artist.id,
      offset: state.artistTracks.length,
      limit: 30,
    })
    if (!state.artist || String(state.artist.id) !== String(artist.id)) return
    state.artistTracks = state.artistTracks.concat(result.tracks || [])
    state.artistNext = Boolean(result.next)
    renderArtistTracks()
  } catch (err) {
    showToast(errorText(err, 'Не удалось загрузить треки артиста'))
  } finally {
    state.artistTracksLoading = false
    updateArtistMoreButton()
  }
}

function updateArtistFollowButton() {
  const button = $('#artistFollow', els.results)
  if (!button || !state.artist) return

  const following = Boolean(state.artist.following)
  button.classList.toggle('following', following)
  button.disabled = state.followBusy
  button.textContent = state.followBusy
    ? following
      ? 'Отписываюсь…'
      : 'Подписываюсь…'
    : following
      ? 'Вы подписаны'
      : 'Подписаться'
}

function updateArtistFollowers() {
  const node = $('#artistFollowers', els.results)
  if (!node || !state.artist) return
  node.textContent =
    fmtCount(state.artist.followers) +
    ' ' +
    plural(state.artist.followers, 'подписчик', 'подписчика', 'подписчиков')
}

async function toggleArtistFollow() {
  const artist = state.artist
  if (!artist || state.followBusy) return

  if (!state.account) {
    showToast('Сначала подключи аккаунт SoundCloud')
    openAccount()
    return
  }

  if (!state.account.authenticated) {
    showToast('Войди в SoundCloud, чтобы подписываться')
    openAccount()
    return
  }

  const before = Boolean(artist.following)
  const next = !before

  state.followBusy = true
  updateArtistFollowButton()

  try {
    const result = await api.userFollow({ userId: artist.id, following: next })
    if (!state.artist || String(state.artist.id) !== String(artist.id)) return

    const following = Boolean(result && result.following)
    state.artist.following = following
    if (following !== before) {
      state.artist.followers = Math.max(
        0,
        (Number(state.artist.followers) || 0) + (following ? 1 : -1),
      )
    }

    updateArtistFollowButton()
    updateArtistFollowers()
    showToast(
      following
        ? 'Ты подписан на ' + (artist.username || 'артиста')
        : 'Ты отписался от ' + (artist.username || 'артиста'),
    )
  } catch (err) {
    showToast(errorText(err, 'Не удалось изменить подписку'))
  } finally {
    state.followBusy = false
    updateArtistFollowButton()
  }
}

/* --------------------------------------------------------------- профиль */

const PROFILE_TABS = [
  { id: 'all', label: 'Все' },
  { id: 'popular', label: 'Популярные' },
  { id: 'tracks', label: 'Треки' },
  { id: 'albums', label: 'Альбомы' },
  { id: 'playlists', label: 'Плейлисты' },
  { id: 'reposts', label: 'Репосты' },
]

function ensureAccount(action) {
  if (!state.account) {
    showToast('Сначала подключи аккаунт SoundCloud')
    openAccount()
    return false
  }
  if (!state.account.authenticated) {
    showToast('Войди в SoundCloud, чтобы ' + action)
    openAccount()
    return false
  }
  return true
}

function openProfile(userId) {
  const id = String(userId || '')
  if (!id) return

  closeLyrics()
  closeProfileSheet()

  const current = state.viewState
  if (current && current.type === 'profile' && String(current.id) === id) {
    els.main.scrollTop = 0
    return
  }

  if (current) {
    state.backStack.push({ ...current, scroll: els.main.scrollTop })
    if (state.backStack.length > 30) state.backStack.shift()
  }

  showProfile(id)
}

async function showProfile(userId, options = {}) {
  const id = String(userId || '')
  if (!id) return

  state.view = 'profile'
  state.viewState = { type: 'profile', id }
  state.profileId = id
  state.profile = null
  state.profileTab = 'all'
  state.profileFeed = []
  state.profileFeedNext = false
  state.profileFeedCursor = ''
  state.profileFeedLoading = false
  state.profileTracks = []
  state.profileTracksNext = false
  state.profileTracksCursor = ''
  state.profileTracksLoading = false
  state.profileLikes = []
  state.profileFollowings = []
  state.profilePlaylists = []
  state.profileFollowBusy = false

  setTabs()
  els.hero.hidden = true
  els.results.hidden = false
  els.pageBack.hidden = false
  els.main.scrollTop = 0
  setPage('Профиль пользователя', '')
  renderProfileLoading()

  try {
    const result = await api.userProfile({ userId: Number(id) || id, limit: 20 })
    if (state.view !== 'profile' || String(state.profileId) !== id) return
    if (!result || !result.user) throw new Error('Профиль пользователя не найден')

    state.profile = result.user
    state.profile.following = Boolean(result.following)
    state.profile.isSelf = Boolean(result.isSelf)
    state.profileFeed = result.feed || []
    state.profileFeedNext = Boolean(result.feedNext)
    state.profileFeedCursor = result.feedNextHref || ''
    state.profileTracks = result.tracks || []
    state.profileTracksNext = Boolean(result.tracksNext)
    state.profileTracksCursor = result.tracksNextHref || ''
    state.profileLikes = result.likes || []
    state.profileFollowings = result.followings || []
    state.profilePlaylists = result.playlists || []

    renderProfile()

    if (options.scroll) {
      requestAnimationFrame(() => {
        els.main.scrollTop = Number(options.scroll) || 0
      })
    }
  } catch (err) {
    if (state.view !== 'profile' || String(state.profileId) !== id) return
    els.pageBack.hidden = false
    showEmpty(
      'Не удалось открыть профиль',
      errorText(err, 'SoundCloud не отдал данные пользователя.'),
    )
  }
}

function renderProfileLoading() {
  const page = document.createElement('div')
  page.className = 'profile-page profile-page-loading'
  page.innerHTML =
    '<div class="sk profile-hero-sk"></div>' +
    '<div class="profile-sub-sk">' +
    Array.from({ length: 6 }, () => '<div class="sk line" style="width:84px;height:13px"></div>').join('') +
    '</div>' +
    '<div class="profile-grid">' +
    '<div class="profile-main">' +
    Array.from({ length: 3 }, () => {
      return (
        '<div class="sk profile-card-sk">' +
        '<div class="sk cover" style="width:160px;height:160px"></div>' +
        '<div><div class="sk line" style="width:48%;margin-bottom:9px"></div>' +
        '<div class="sk line" style="width:72%;margin-bottom:9px"></div>' +
        '<div class="sk line" style="width:100%;height:44px"></div></div>' +
        '</div>'
      )
    }).join('') +
    '</div>' +
    '<div class="profile-side">' +
    '<div class="sk profile-side-sk"></div><div class="sk profile-side-sk"></div>' +
    '</div>' +
    '</div>'
  els.results.replaceChildren(page)
}

function profileVerifiedMarkup(profile) {
  return profile.verified
    ? `<span class="profile-verified" title="Подтверждён">${ICON.check}</span>`
    : ''
}

function renderProfile() {
  const profile = state.profile
  if (!profile) return

  const banner = profile.banner || ''
  const realName = profile.name && profile.name !== profile.username ? profile.name : ''
  const location = [profile.city, profile.country].filter(Boolean).join(', ')
  const meta = [realName, location].filter(Boolean)
  const avatar = avatarMarkup(profile, 'profile-avatar')
  const tabs = PROFILE_TABS.map((tab) => {
    return (
      `<button type="button" class="profile-tab${tab.id === state.profileTab ? ' active' : ''}" ` +
      `data-profile-tab="${tab.id}" role="tab" aria-selected="${tab.id === state.profileTab ? 'true' : 'false'}">${tab.label}</button>`
    )
  }).join('')

  const page = document.createElement('div')
  page.className = 'profile-page'
  page.innerHTML =
    `<section class="profile-hero${banner ? '' : ' no-banner'}">` +
    '<span class="profile-hero-shade"></span>' +
    '<div class="profile-hero-inner">' +
    avatar +
    '<div class="profile-id">' +
    `<div class="profile-plate profile-plate-name"><h2 class="profile-name"><span>${esc(profile.username || profile.name)}</span>${profileVerifiedMarkup(profile)}</h2></div>` +
    (meta.length
      ? `<div class="profile-plate profile-plate-meta">${meta
          .map((item) => `<span>${esc(item)}</span>`)
          .join('')}</div>`
      : '') +
    '</div>' +
    '</div>' +
    '</section>' +
    '<div class="profile-sub">' +
    `<nav class="profile-tabs" id="profileTabs" role="tablist">${tabs}</nav>` +
    '<div class="profile-actions">' +
    (profile.isSelf
      ? ''
      : `<button type="button" class="profile-follow${profile.following ? ' following' : ''}" id="profileFollow" aria-pressed="${profile.following ? 'true' : 'false'}">${profile.following ? 'Вы подписаны' : 'Подписаться'}</button>`) +
    '<button type="button" class="profile-share" id="profileShare">' +
    ICON.share +
    '<span>Поделиться</span>' +
    '</button>' +
    '</div>' +
    '</div>' +
    '<div class="profile-grid">' +
    '<section class="profile-main" id="profileMain"></section>' +
    '<aside class="profile-side" id="profileSide"></aside>' +
    '</div>'

  const hero = page.querySelector('.profile-hero')
  if (banner) {
    hero.style.backgroundImage = 'url("' + String(banner).replace(/"/g, '%22') + '")'
  }

  els.results.replaceChildren(page)
  setPage('Профиль пользователя', '@' + (profile.username || ''))
  wireProfile()
  renderProfileContent()
}

function wireProfile() {
  const tabs = $('#profileTabs', els.results)
  if (tabs) {
    tabs.addEventListener('click', (event) => {
      const tab = event.target.closest('[data-profile-tab]')
      if (!tab) return
      const id = tab.dataset.profileTab
      if (!id || id === state.profileTab) return
      state.profileTab = id
      updateProfileTabs()
      renderProfileContent()
      els.main.scrollTop = 0
    })
  }

  const follow = $('#profileFollow', els.results)
  if (follow) follow.addEventListener('click', toggleProfileFollow)

  const share = $('#profileShare', els.results)
  if (share) {
    share.addEventListener('click', () => {
      if (!state.profile || !state.profile.permalink) {
        showToast('У профиля нет ссылки SoundCloud')
        return
      }
      api.openExternal(state.profile.permalink).catch(() => {})
    })
  }
}

function updateProfileTabs() {
  $$('.profile-tab', els.results).forEach((tab) => {
    const active = tab.dataset.profileTab === state.profileTab
    tab.classList.toggle('active', active)
    tab.setAttribute('aria-selected', active ? 'true' : 'false')
  })
}

function updateProfileFollowButton() {
  const button = $('#profileFollow', els.results)
  if (!button || !state.profile) return
  const following = Boolean(state.profile.following)
  button.classList.toggle('following', following)
  button.setAttribute('aria-pressed', following ? 'true' : 'false')
  button.disabled = state.profileFollowBusy
  button.textContent = state.profileFollowBusy
    ? following
      ? 'Отписываюсь…'
      : 'Подписываюсь…'
    : following
      ? 'Вы подписаны'
      : 'Подписаться'
}

function updateProfileCounters() {
  if (!state.profile) return
  const followers = $('[data-count="followers"] b', els.results)
  const followings = $('[data-count="followings"] b', els.results)
  const tracks = $('[data-count="tracks"] b', els.results)
  if (followers) followers.textContent = fmtCount(state.profile.followers)
  if (followings) followings.textContent = fmtCount(state.profile.followings)
  if (tracks) tracks.textContent = fmtCount(state.profile.tracks)
}

async function toggleProfileFollow() {
  const profile = state.profile
  if (!profile || state.profileFollowBusy || profile.isSelf) return
  if (!ensureAccount('подписываться')) return

  const before = Boolean(profile.following)
  const next = !before
  state.profileFollowBusy = true
  updateProfileFollowButton()

  try {
    const result = await api.userFollow({ userId: profile.id, following: next })
    if (!state.profile || String(state.profile.id) !== String(profile.id)) return

    const following = Boolean(result && result.following)
    state.profile.following = following
    if (following !== before) {
      state.profile.followers = Math.max(
        0,
        (Number(state.profile.followers) || 0) + (following ? 1 : -1),
      )
    }

    updateProfileFollowButton()
    updateProfileCounters()
    showToast(
      following
        ? 'Ты подписан на ' + (profile.username || 'пользователя')
        : 'Ты отписался от ' + (profile.username || 'пользователя'),
    )
  } catch (err) {
    showToast(errorText(err, 'Не удалось изменить подписку'))
  } finally {
    state.profileFollowBusy = false
    updateProfileFollowButton()
  }
}

function renderProfileContent() {
  renderProfileMain()
  renderProfileSide()
  markRows()
  updateProfileWaves(trackPositionMs())
}

function renderProfileMain() {
  const main = $('#profileMain', els.results)
  if (!main || !state.profile) return

  const tab = state.profileTab
  const profile = state.profile

  if (tab === 'all' || tab === 'reposts') {
    let list = state.profileFeed
    if (tab === 'reposts') list = list.filter((item) => item.repostBy)

    const heading = tab === 'reposts' ? 'Репосты' : 'Недавние'
    const fragment = document.createDocumentFragment()
    const key = 'profile-feed:' + String(profile.id) + ':' + tab
    let rowsHost = null

    const head = document.createElement('div')
    head.className = 'profile-section-head'
    head.innerHTML = `<h3>${heading}</h3><span>${fmtCount(list.length)}</span>`
    fragment.appendChild(head)

    if (!list.length) {
      clearLazyList(key)
      fragment.appendChild(
        profileEmpty(
          tab === 'reposts'
            ? 'Пока нет репостов.'
            : 'Пока нет активности.',
        ),
      )
    } else {
      rowsHost = document.createElement('div')
      rowsHost.className = 'profile-feed'
      fragment.appendChild(rowsHost)
    }

    if (state.profileFeedNext) {
      const more = document.createElement('button')
      more.type = 'button'
      more.className = 'btn more profile-more'
      more.id = 'profileFeedMore'
      more.textContent = state.profileFeedLoading ? 'Загрузка…' : 'Показать ещё'
      more.disabled = state.profileFeedLoading
      fragment.appendChild(more)
    }

    main.replaceChildren(fragment)
    if (rowsHost) {
      mountLazyList(rowsHost, list, (item, index) => makeProfileFeedCard(item, index, list), {
        key,
      })
    }
    wireProfileMain()
    return
  }

  if (tab === 'popular' || tab === 'tracks') {
    let list = state.profileTracks.slice()
    if (tab === 'popular') {
      list.sort((a, b) => (Number(b.plays) || 0) - (Number(a.plays) || 0))
      list = list.slice(0, 20)
    }

    const fragment = document.createDocumentFragment()
    const key = 'profile-tracks:' + String(profile.id) + ':' + tab
    let rowsHost = null
    const head = document.createElement('div')
    head.className = 'profile-section-head'
    head.innerHTML =
      `<h3>${tab === 'popular' ? 'Популярные треки' : 'Треки'}</h3>` +
      `<span>${fmtCount(tab === 'popular' ? list.length : Math.max(state.profileTracks.length, profile.tracks))}</span>`
    fragment.appendChild(head)

    if (!list.length) {
      clearLazyList(key)
      fragment.appendChild(profileEmpty('Пока нет треков.'))
    } else {
      rowsHost = document.createElement('div')
      rowsHost.className = 'profile-track-list'
      fragment.appendChild(rowsHost)
    }

    if (tab === 'tracks' && state.profileTracksNext) {
      const more = document.createElement('button')
      more.type = 'button'
      more.className = 'btn more profile-more'
      more.id = 'profileTracksMore'
      more.textContent = state.profileTracksLoading ? 'Загрузка…' : 'Показать ещё'
      more.disabled = state.profileTracksLoading
      fragment.appendChild(more)
    }

    main.replaceChildren(fragment)
    if (rowsHost) {
      mountLazyList(rowsHost, list, (track, index) => makeProfileTrackRow(track, index, list), {
        key,
      })
    }
    wireProfileMain()
    return
  }

  const albums = state.profilePlaylists.filter((playlist) => playlist.isAlbum)
  const playlists = state.profilePlaylists.filter((playlist) => !playlist.isAlbum)
  const list = tab === 'albums' ? albums : playlists
  const title = tab === 'albums' ? 'Альбомы' : 'Плейлисты'

  const fragment = document.createDocumentFragment()
  const head = document.createElement('div')
  head.className = 'profile-section-head'
  head.innerHTML = `<h3>${title}</h3><span>${fmtCount(list.length)}</span>`
  fragment.appendChild(head)

  if (!list.length) {
    fragment.appendChild(
      profileEmpty(tab === 'albums' ? 'Пока нет альбомов.' : 'Пока нет плейлистов.'),
    )
  } else {
    const grid = document.createElement('div')
    grid.className = 'profile-playlists'
    list.forEach((playlist) => grid.appendChild(makeProfilePlaylistCard(playlist)))
    fragment.appendChild(grid)
  }

  main.replaceChildren(fragment)
  wireProfileMain()
}

function profileEmpty(text) {
  const node = document.createElement('p')
  node.className = 'profile-empty'
  node.textContent = text
  return node
}

function wireProfileMain() {
  const feedMore = $('#profileFeedMore', els.results)
  if (feedMore) feedMore.addEventListener('click', loadMoreProfileFeed)
  const tracksMore = $('#profileTracksMore', els.results)
  if (tracksMore) tracksMore.addEventListener('click', loadMoreProfileTracks)
}

function makeProfileFeedCard(item, index, list) {
  const card = document.createElement('article')
  card.className = 'pf-card'
  card.dataset.id = String(item.id)
  card.dataset.index = String(index)

  const liked = isTrackLiked(item.id)
  const likeCount = Number(item.likes) || 0
  const repostCount = Number(item.reposts) || 0
  const date = profileAgo(item.feedAt || item.createdAt)
  const genre = String(item.genre || '').trim()

  const context =
    (item.userId
      ? `<button type="button" class="artist-link pf-author" data-user="${esc(item.userId)}">${esc(item.user)}</button>`
      : `<span class="pf-author">${esc(item.user)}</span>`) +
    (item.repostBy
      ? `<span class="pf-repost-flag" title="Репост">${ICON.repost}</span>` +
        (item.repostById
          ? `<button type="button" class="artist-link pf-reposter" data-user="${esc(item.repostById)}">${esc(item.repostBy)}</button>`
          : `<span class="pf-reposter">${esc(item.repostBy)}</span>`)
      : '')

  card.innerHTML =
    `<span class="pf-cover">${coverMarkup(item)}</span>` +
    '<div class="pf-body">' +
    '<div class="pf-top">' +
    `<button type="button" class="pf-play" title="Слушать">${ICON.play}</button>` +
    '<div class="pf-heading">' +
    `<div class="pf-context">${context}${date ? `<span class="pf-date">${esc(date)}</span>` : ''}</div>` +
    '<div class="pf-title-row">' +
    `<h3 class="pf-title">${esc(item.title)}</h3>` +
    sourceBadgeMarkup(item) +
    (genre ? `<span class="pf-genre"># ${esc(genre)}</span>` : '') +
    '</div>' +
    '</div>' +
    '</div>' +
    profileWaveMarkup(item) +
    '<div class="pf-foot">' +
    '<div class="pf-actions">' +
    `<button type="button" class="pf-action pf-like${liked ? ' active' : ''}" title="Нравится">${liked ? ICON.heart : ICON.heartOutline}<span>${likeCount ? fmtCompact(likeCount) : 'Нравится'}</span></button>` +
    `<button type="button" class="pf-action pf-repost${item.reposted ? ' active' : ''}" title="Репост">${ICON.repost}<span>${repostCount ? fmtCompact(repostCount) : 'Репост'}</span></button>` +
    `<button type="button" class="pf-action pf-share" title="Поделиться">${ICON.share}<span>Поделиться</span></button>` +
    `<button type="button" class="pf-action pf-copy" title="Копировать ссылку">${ICON.link}<span>Копировать ссылку</span></button>` +
    `<button type="button" class="pf-action pf-more" title="Ещё">${ICON.more}</button>` +
    '</div>' +
    '<div class="pf-stats">' +
    (Number(item.plays) > 0 ? `<span>${ICON.play}${fmtCompact(item.plays)}</span>` : '') +
    (Number(item.comments) > 0 ? `<span>${ICON.comment}${fmtCompact(item.comments)}</span>` : '') +
    '</div>' +
    '<div class="pf-menu" hidden>' +
    '<button type="button" data-pf-menu="open">Открыть в SoundCloud</button>' +
    '<button type="button" data-pf-menu="copy">Копировать ссылку</button>' +
    '</div>' +
    '</div>' +
    '</div>'

  const cover = $('.pf-cover', card)
  if (cover) {
    cover.addEventListener('click', (event) => {
      event.stopPropagation()
      playProfileList(list, index)
    })
  }

  const play = $('.pf-play', card)
  if (play) {
    play.addEventListener('click', (event) => {
      event.stopPropagation()
      if (state.track && String(state.track.id) === String(item.id)) togglePlay()
      else playProfileList(list, index)
    })
  }

  const wave = $('.pf-wave', card)
  if (wave) {
    const seek = (event) => {
      const rect = wave.getBoundingClientRect()
      const ratio = clamp((event.clientX - rect.left) / rect.width, 0, 1)
      if (state.track && String(state.track.id) === String(item.id)) {
        seekTo(ratio * (state.duration || item.duration || 0))
      } else {
        playProfileList(list, index, ratio)
      }
    }
    wave.addEventListener('click', seek)
    wave.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return
      event.preventDefault()
      event.stopPropagation()
      const ratio = state.track && String(state.track.id) === String(item.id)
        ? clamp(trackPositionMs() / Math.max(state.duration || item.duration || 1, 1), 0, 1)
        : 0
      playProfileList(list, index, ratio)
    })
  }

  const like = $('.pf-like', card)
  if (like) like.addEventListener('click', (event) => { event.stopPropagation(); toggleProfileLike(item, like) })

  const repost = $('.pf-repost', card)
  if (repost) {
    repost.dataset.reposted = item.reposted ? '1' : '0'
    repost.addEventListener('click', (event) => { event.stopPropagation(); toggleProfileRepost(item, repost) })
  }

  const share = $('.pf-share', card)
  if (share) share.addEventListener('click', (event) => { event.stopPropagation(); shareTrack(item) })

  const copy = $('.pf-copy', card)
  if (copy) copy.addEventListener('click', (event) => { event.stopPropagation(); copyTrackLink(item) })

  const more = $('.pf-more', card)
  const menu = $('.pf-menu', card)
  if (more && menu) {
    more.addEventListener('click', (event) => {
      event.stopPropagation()
      $$('.pf-menu').forEach((node) => { if (node !== menu) node.hidden = true })
      menu.hidden = !menu.hidden
    })
    menu.addEventListener('click', (event) => {
      const button = event.target.closest('[data-pf-menu]')
      if (!button) return
      event.stopPropagation()
      menu.hidden = true
      if (button.dataset.pfMenu === 'copy') copyTrackLink(item)
      else shareTrack(item)
    })
  }

  card.addEventListener('click', (event) => {
    if (event.target.closest('.artist-link, button, .pf-wave, .pf-menu')) return
    playProfileList(list, index)
  })

  card.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => img.remove())
  })

  return card
}

function trackStatParts(track) {
  return [
    Number(track.plays) > 0
      ? fmtCompact(track.plays) + ' ' + plural(track.plays, 'прослушивание', 'прослушивания', 'прослушиваний')
      : '',
    Number(track.likes) > 0
      ? fmtCompact(track.likes) + ' ' + plural(track.likes, 'лайк', 'лайка', 'лайков')
      : '',
    Number(track.reposts) > 0
      ? fmtCompact(track.reposts) + ' ' + plural(track.reposts, 'репост', 'репоста', 'репостов')
      : '',
    Number(track.comments) > 0
      ? fmtCompact(track.comments) + ' ' + plural(track.comments, 'комментарий', 'комментария', 'комментариев')
      : '',
  ].filter(Boolean)
}

function makeProfileTrackRow(track, index, list) {
  const row = document.createElement('div')
  row.className = 'artist-row profile-track-row'
  row.dataset.index = String(index)
  row.dataset.id = String(track.id)

  const stats = trackStatParts(track)

  row.innerHTML =
    `<button type="button" class="rowplay" title="Слушать">${ICON.play}</button>` +
    `<span class="row-cover">${coverMarkup(track)}</span>` +
    '<span class="artist-row-main">' +
    `<span class="row-title">${esc(track.title)}${sourceBadgeMarkup(track)}</span>` +
    '<span class="artist-row-stats">' +
    (stats.length ? stats.map((item) => `<span>${esc(item)}</span>`).join('') : '<span>Трек</span>') +
    '</span>' +
    '<span class="artist-row-progress"><i></i></span>' +
    '</span>' +
    `<span class="row-dur">${fmtTime(track.duration)}</span>`

  row.addEventListener('click', (event) => {
    if (event.target.closest('.artist-link')) return
    playProfileList(list, index)
  })

  return row
}

function makePlaylistCard(playlist) {
  const card = document.createElement('div')
  card.className = 'pf-playlist'
  card.dataset.playlist = String(playlist.id)
  card.setAttribute('role', 'button')
  card.tabIndex = 0

  if (playlist.liked === true && playlist.id) {
    state.likedPlaylistIds.add(String(playlist.id))
    schedulePlaylistLikesCacheWrite()
  }

  const liked = playlist.liked === true || isPlaylistLiked(playlist.id)
  card.innerHTML =
    `<span class="pf-playlist-cover">${
      playlist.artwork
        ? `<img src="${esc(playlist.artwork)}" alt="" loading="lazy" decoding="async" />`
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v12a3 3 0 1 1-2-2.83V8.2L11 9.6V18a3 3 0 1 1-2-2.83V18Z" /></svg>'
    }</span>` +
    `<span class="pf-playlist-title">${esc(playlist.title)}</span>` +
    `<span class="pf-playlist-author">${esc(playlist.user)}</span>` +
    `<span class="pf-playlist-meta">${fmtCount(playlist.trackCount)} ${plural(playlist.trackCount, 'трек', 'трека', 'треков')}${playlist.createdAt ? ' · ' + esc(profileAgo(playlist.createdAt)) : ''}</span>` +
    `<button type="button" class="pf-playlist-like${liked ? ' active' : ''}" data-playlist-like="${esc(playlist.id)}" aria-pressed="${liked ? 'true' : 'false'}" aria-label="${liked ? 'Убрать плейлист из лайков' : 'Лайкнуть плейлист'}" title="${liked ? 'Убрать из лайков SoundCloud' : 'Лайкнуть в SoundCloud'}">${liked ? ICON.heart : ICON.heartOutline}</button>`

  const open = () => openPlaylist(playlist.id)
  card.addEventListener('click', (event) => {
    if (event.target.closest('.pf-playlist-like')) return
    open()
  })
  card.addEventListener('keydown', (event) => {
    if (event.target.closest('.pf-playlist-like')) return
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    open()
  })

  const like = $('.pf-playlist-like', card)
  if (like) {
    like.addEventListener('click', (event) => {
      event.stopPropagation()
      togglePlaylistLike(playlist.id, playlist)
    })
  }

  card.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => img.remove())
  })

  if (playlist.liked !== true) syncPlaylistLikeStatus(playlist.id)
  return card
}

function makeProfilePlaylistCard(playlist) {
  return makePlaylistCard(playlist)
}

function playProfileList(list, index, seekRatio) {
  if (!Array.isArray(list) || !list[index]) return
  state.queue = list.slice()
  playIndex(index, seekRatio)
}

/* ------------------------------------------------------------- плейлисты */

function openPlaylist(playlistId) {
  const id = String(playlistId || '')
  if (!id) return

  closeLyrics()
  closeProfileSheet()

  const current = state.viewState
  if (current && current.type === 'playlist' && String(current.id) === id) {
    els.main.scrollTop = 0
    return
  }

  if (current) {
    state.backStack.push({ ...current, scroll: els.main.scrollTop })
    if (state.backStack.length > 30) state.backStack.shift()
  }

  showPlaylist(id)
}

async function showPlaylist(playlistId, options = {}) {
  const id = String(playlistId || '')
  if (!id) return

  closeLyrics()
  closeProfileSheet()

  state.view = 'playlist'
  state.viewState = { type: 'playlist', id }
  state.playlistId = id
  state.playlist = null
  state.playlistTracks = []

  els.hero.hidden = true
  els.results.hidden = false
  els.pageBack.hidden = false
  setPage('Плейлист', 'Загружаю треки…')
  renderPlaylistLoading()

  try {
    const result = await api.playlist({ id })
    if (state.view !== 'playlist' || state.playlistId !== id) return
    if (!result || !result.playlist) throw new Error('Плейлист не найден')

    state.playlist = result.playlist
    state.playlistTracks = result.tracks || []
    state.queue = state.playlistTracks.slice()
    renderPlaylist()

    if (options.scroll) {
      requestAnimationFrame(() => {
        els.main.scrollTop = Number(options.scroll) || 0
      })
    } else {
      els.main.scrollTop = 0
    }
  } catch (err) {
    if (state.view !== 'playlist' || state.playlistId !== id) return
    els.pageBack.hidden = false
    showEmpty(
      'Не удалось открыть плейлист',
      errorText(err, 'SoundCloud не отдал треки этого плейлиста.'),
    )
  }
}

function renderPlaylistLoading() {
  els.results.replaceChildren()
  const page = document.createElement('div')
  page.className = 'playlist-page playlist-page-loading'
  page.innerHTML =
    '<div class="playlist-hero-sk">' +
    '<div class="sk playlist-cover-sk"></div>' +
    '<div class="playlist-hero-sk-info">' +
    '<div class="sk line" style="width:90px;height:12px"></div>' +
    '<div class="sk line" style="width:62%;height:32px"></div>' +
    '<div class="sk line" style="width:36%;height:13px"></div>' +
    '<div class="sk line" style="width:180px;height:38px;border-radius:999px"></div>' +
    '</div></div>' +
    Array.from({ length: 6 }, () => {
      return (
        '<div class="sk-row">' +
        '<div class="sk circle"></div>' +
        '<div class="sk cover"></div>' +
        '<div><div class="sk line" style="width:46%;margin-bottom:7px"></div><div class="sk line" style="width:26%;opacity:.7"></div></div>' +
        '<div class="sk line" style="width:42px"></div>' +
        '</div>'
      )
    }).join('') +
    '<p class="playlist-loading-hint">Загружаю треки плейлиста…</p>'
  els.results.appendChild(page)
}

function renderPlaylist() {
  const playlist = state.playlist
  if (!playlist) return

  const tracks = state.playlistTracks
  const kind = playlist.isAlbum ? 'Альбом' : 'Плейлист'
  const liked = playlist.liked === true || isPlaylistLiked(playlist.id)
  const author = playlist.userId
    ? `<button type="button" class="artist-link playlist-author" data-user="${esc(playlist.userId)}">${esc(playlist.user)}</button>`
    : `<span class="playlist-author">${esc(playlist.user)}</span>`
  const meta = [
    `${fmtCount(tracks.length || playlist.trackCount)} ${plural(tracks.length || playlist.trackCount, 'трек', 'трека', 'треков')}`,
    playlist.createdAt ? fmtDate(playlist.createdAt) : '',
  ].filter(Boolean)

  const page = document.createElement('div')
  page.className = 'playlist-page'
  page.innerHTML =
    '<section class="playlist-hero">' +
    `<span class="playlist-cover">${
      playlist.artwork
        ? `<img src="${esc(playlist.artwork)}" alt="" decoding="async" />`
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v12a3 3 0 1 1-2-2.83V8.2L11 9.6V18a3 3 0 1 1-2-2.83V18Z" /></svg>'
    }</span>` +
    '<div class="playlist-hero-info">' +
    `<span class="playlist-kind">${kind}</span>` +
    `<h2 class="playlist-title">${esc(playlist.title)}</h2>` +
    `<div class="playlist-byline">${author}<span class="playlist-dot">·</span><span>${esc(meta.join(' · '))}</span></div>` +
    '<div class="playlist-actions">' +
    `<button type="button" class="btn primary" id="playlistPlay"${tracks.length ? '' : ' disabled'}>Слушать всё</button>` +
    `<button type="button" class="btn" id="playlistShuffle"${tracks.length ? '' : ' disabled'}>Перемешать</button>` +
    `<button type="button" class="btn playlist-like-btn${liked ? ' active' : ''}" id="playlistLike" data-playlist-like="${esc(playlist.id)}" aria-pressed="${liked ? 'true' : 'false'}" title="${liked ? 'Убрать плейлист из лайков SoundCloud' : 'Лайкнуть плейлист в SoundCloud'}">${liked ? ICON.heart : ICON.heartOutline}<span>${liked ? 'В лайках' : 'Лайк'}</span></button>` +
    (playlist.permalink
      ? '<button type="button" class="text-btn playlist-external" id="playlistExternal">На SoundCloud</button>'
      : '') +
    '</div>' +
    '</div>' +
    '</section>' +
    (tracks.length
      ? '<div class="list playlist-track-list" id="playlistTrackList"></div>'
      : '<div class="empty playlist-empty"><h3>В плейлисте пока нет треков</h3><p>SoundCloud не вернул ни одного доступного трека.</p></div>')

  els.results.replaceChildren(page)
  setPage(kind, playlist.title)
  els.pageBack.hidden = false

  const play = $('#playlistPlay', page)
  if (play) play.addEventListener('click', () => startPlaylist(false))
  const shuffle = $('#playlistShuffle', page)
  if (shuffle) shuffle.addEventListener('click', () => startPlaylist(true))
  const like = $('#playlistLike', page)
  if (like) like.addEventListener('click', () => togglePlaylistLike(playlist.id, playlist))
  const external = $('#playlistExternal', page)
  if (external) {
    external.addEventListener('click', () => api.openExternal(playlist.permalink).catch(() => {}))
  }
  const authorButton = $('.playlist-author', page)
  if (authorButton) authorButton.addEventListener('click', () => openArtist(playlist.userId))

  page.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => img.remove())
  })

  const host = $('#playlistTrackList', page)
  if (host) {
    mountLazyList(host, tracks, (track, index) => makeRow(track, index), {
      key: 'playlist:' + String(playlist.id),
    })
    markRows()
  }

  syncPlaylistLikeStatus(playlist.id, { force: true })
}

function startPlaylist(shuffle) {
  let tracks = state.playlistTracks.slice()
  if (!tracks.length) return
  if (shuffle) tracks = shuffleArray(tracks)
  state.queue = tracks
  playIndex(0)
}

function renderProfileSide() {
  const side = $('#profileSide', els.results)
  const profile = state.profile
  if (!side || !profile) return

  const likes = state.profileLikes
  const followings = state.profileFollowings
  let html =
    '<div class="pf-side-card pf-counters">' +
    `<button type="button" class="pf-counter" data-count="followers"><span>Подписчики</span><b>${fmtCount(profile.followers)}</b></button>` +
    `<button type="button" class="pf-counter" data-count="followings"><span>Подписки</span><b>${fmtCount(profile.followings)}</b></button>` +
    `<button type="button" class="pf-counter" data-count="tracks"><span>Треки</span><b>${fmtCount(profile.tracks)}</b></button>` +
    '</div>'

  if (likes.length) {
    html +=
      '<div class="pf-side-card">' +
      '<div class="pf-side-head">' +
      `<h3>${fmtCount(profile.likes || likes.length)} ${plural(profile.likes || likes.length, 'лайк', 'лайка', 'лайков')}</h3>` +
      '<button type="button" class="pf-viewall" data-profile-list="likes">Все</button>' +
      '</div>' +
      '<div class="pf-like-list">' +
      likes.map((track, index) => profileLikeRow(track, index)).join('') +
      '</div>' +
      '</div>'
  }

  if (followings.length) {
    html +=
      '<div class="pf-side-card">' +
      '<div class="pf-side-head">' +
      `<h3>${fmtCount(profile.followings || followings.length)} ${plural(profile.followings || followings.length, 'подписка', 'подписки', 'подписок')}</h3>` +
      '<button type="button" class="pf-viewall" data-profile-list="followings">Все</button>' +
      '</div>' +
      '<div class="pf-user-list">' +
      followings.map((user) => profileUserRow(user)).join('') +
      '</div>' +
      '</div>'
  }

  side.innerHTML = html
  wireProfileSide()
}

function profileLikeRow(track, index) {
  const stats = [
    Number(track.plays) > 0 ? `${ICON.play}${fmtCompact(track.plays)}` : '',
    Number(track.likes) > 0 ? `${ICON.heart}${fmtCompact(track.likes)}` : '',
    Number(track.reposts) > 0 ? `${ICON.repost}${fmtCompact(track.reposts)}` : '',
    Number(track.comments) > 0 ? `${ICON.comment}${fmtCompact(track.comments)}` : '',
  ].filter(Boolean)

  return (
    `<div class="pf-like-row" data-profile-like="${index}" role="button" tabindex="0">` +
    coverMarkupSmall(track, 'pf-like-cover') +
    '<span class="pf-like-main">' +
    `<span class="pf-like-title">${esc(track.title)}</span>` +
    (track.userId
      ? `<button type="button" class="artist-link pf-like-author" data-user="${esc(track.userId)}">${esc(track.user)}</button>`
      : `<span class="pf-like-author">${esc(track.user)}</span>`) +
    sourceBadgeMarkup(track) +
    (stats.length
      ? `<span class="pf-like-stats">${stats.map((item) => `<span>${item}</span>`).join('')}</span>`
      : '') +
    '</span>' +
    '</div>'
  )
}

function profileUserRow(user) {
  const following = Boolean(user.following)
  return (
    `<div class="pf-user-row" data-profile-user="${esc(user.id)}" role="button" tabindex="0">` +
    avatarMarkup(user, 'pf-user-avatar') +
    '<span class="pf-user-main">' +
    `<button type="button" class="artist-link pf-user-name" data-user="${esc(user.id)}">${esc(user.username)}</button>` +
    `<span class="pf-user-followers">${ICON.users}${fmtCompact(user.followers)}</span>` +
    '</span>' +
    (state.profile && String(state.profile.id) === String(user.id)
      ? ''
      : `<button type="button" class="pf-follow-btn${following ? ' following' : ''}" data-follow-user="${esc(user.id)}">${following ? 'Вы подписаны' : 'Подписаться'}</button>`) +
    '</div>'
  )
}

function wireProfileSide() {
  const side = $('#profileSide', els.results)
  if (!side) return

  const followers = $('[data-count="followers"]', side)
  if (followers) followers.addEventListener('click', () => openProfileSheet('followers'))
  const followings = $('[data-count="followings"]', side)
  if (followings) followings.addEventListener('click', () => openProfileSheet('followings'))
  const tracks = $('[data-count="tracks"]', side)
  if (tracks) {
    tracks.addEventListener('click', () => {
      state.profileTab = 'tracks'
      updateProfileTabs()
      renderProfileContent()
    })
  }

  $$('.pf-viewall', side).forEach((button) => {
    button.addEventListener('click', () => openProfileSheet(button.dataset.profileList))
  })

  $$('.pf-like-row', side).forEach((row) => {
    const index = Number(row.dataset.profileLike) || 0
    const play = (event) => {
      if (event.target.closest('.artist-link')) return
      playProfileList(state.profileLikes, index)
    }
    row.addEventListener('click', play)
    row.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        play(event)
      }
    })
  })

  $$('.pf-user-row', side).forEach((row) => {
    const open = (event) => {
      if (event.target.closest('.pf-follow-btn, .artist-link')) return
      const id = row.dataset.profileUser
      if (id) openProfile(id)
    }
    row.addEventListener('click', open)
    row.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        open(event)
      }
    })
  })

  $$('.pf-follow-btn', side).forEach((button) => {
    button.addEventListener('click', (event) => {
      event.stopPropagation()
      const id = button.dataset.followUser
      const user = state.profileFollowings.find((item) => String(item.id) === String(id))
      if (user) toggleFollowUser(user, button)
    })
  })
}

async function toggleFollowUser(user, button) {
  if (!user || !ensureAccount('подписываться')) return
  const before = Boolean(user.following)
  const next = !before

  button.disabled = true
  button.textContent = next ? 'Подписываюсь…' : 'Отписываюсь…'

  try {
    const result = await api.userFollow({ userId: user.id, following: next })
    const following = Boolean(result && result.following)
    user.following = following
    if (following !== before) {
      user.followers = Math.max(0, (Number(user.followers) || 0) + (following ? 1 : -1))
    }

    updateFollowButtons(user.id)
    if (state.profileSheet) renderProfileSheet()

    showToast(
      following
        ? 'Ты подписан на ' + (user.username || 'пользователя')
        : 'Ты отписался от ' + (user.username || 'пользователя'),
    )
  } catch (err) {
    showToast(errorText(err, 'Не удалось изменить подписку'))
  } finally {
    button.disabled = false
    updateFollowButtons(user.id)
    if (state.profileSheet) renderProfileSheet()
  }
}

function updateFollowButtons(userId) {
  const id = String(userId)
  const user = state.profileFollowings.find((item) => String(item.id) === id)
  if (!user) return
  $$(`[data-follow-user="${id}"]`).forEach((button) => {
    button.classList.toggle('following', Boolean(user.following))
    button.textContent = user.following ? 'Вы подписаны' : 'Подписаться'
  })
}

async function toggleProfileLike(track, button) {
  if (!track || !ensureAccount('ставить лайки')) return
  const before = isTrackLiked(track.id)
  const target = !before

  button.disabled = true
  try {
    const result = await api.likeSet({ trackId: track.id, liked: target })
    if (!result || result.ok === false) {
      throw new Error((result && result.error) || 'не удалось изменить лайк')
    }

    track.likes = Math.max(0, (Number(track.likes) || 0) + (target ? 1 : -1))
    applyLikeToCaches(track, target)
    if (state.track && String(state.track.id) === String(track.id)) setLikeUi(target, false)

    button.classList.toggle('active', target)
    button.innerHTML =
      (target ? ICON.heart : ICON.heartOutline) +
      `<span>${track.likes ? fmtCompact(track.likes) : 'Нравится'}</span>`

    showToast(target ? 'Лайк добавлен в SoundCloud' : 'Лайк убран из SoundCloud')
  } catch (err) {
    showToast(errorText(err, 'Не удалось изменить лайк'))
  } finally {
    button.disabled = false
  }
}

async function toggleProfileRepost(track, button) {
  if (!track || !ensureAccount('делать репосты')) return
  const before = button.dataset.reposted === '1'
  const target = !before

  button.disabled = true
  try {
    await api.userRepost({ trackId: track.id, reposted: target })
    track.reposts = Math.max(0, (Number(track.reposts) || 0) + (target ? 1 : -1))
    button.dataset.reposted = target ? '1' : '0'
    button.classList.toggle('active', target)
    button.innerHTML =
      ICON.repost + `<span>${track.reposts ? fmtCompact(track.reposts) : 'Репост'}</span>`
    showToast(target ? 'Репост добавлен' : 'Репост убран')
  } catch (err) {
    showToast(errorText(err, 'Не удалось изменить репост'))
  } finally {
    button.disabled = false
  }
}

function shareTrack(track) {
  if (!track || !track.permalink) {
    showToast('У трека нет ссылки SoundCloud')
    return
  }
  api.openExternal(track.permalink).catch(() => {})
}

async function copyTrackLink(track) {
  if (!track || !track.permalink) {
    showToast('У трека нет ссылки SoundCloud')
    return
  }
  const ok = await copyText(track.permalink)
  showToast(ok ? 'Ссылка скопирована' : 'Не удалось скопировать ссылку')
}

function updateProfileWaves(ms) {
  if (!activeArtistProgress && !activeProfileWaves.length) return
  const duration = state.duration || (state.track && state.track.duration) || 0
  const ratio = duration > 0 ? clamp(ms / duration, 0, 1) : 0
  updateProgressNodes(ratio)
}

async function loadMoreProfileFeed() {
  const profile = state.profile
  if (!profile || state.profileFeedLoading || !state.profileFeedNext) return

  state.profileFeedLoading = true
  const button = $('#profileFeedMore', els.results)
  if (button) {
    button.disabled = true
    button.textContent = 'Загрузка…'
  }

  try {
    const result = await api.userList({
      userId: profile.id,
      kind: 'feed',
      cursor: state.profileFeedCursor,
      offset: state.profileFeed.length,
      limit: 20,
    })
    if (!state.profile || String(state.profile.id) !== String(profile.id)) return
    state.profileFeed = state.profileFeed.concat(result.items || [])
    state.profileFeedNext = Boolean(result.next)
    state.profileFeedCursor = result.nextHref || ''
    renderProfileMain()
    markRows()
    updateProfileWaves(trackPositionMs())
  } catch (err) {
    showToast(errorText(err, 'Не удалось загрузить ленту'))
  } finally {
    state.profileFeedLoading = false
    const current = $('#profileFeedMore', els.results)
    if (current) {
      current.disabled = false
      current.textContent = 'Показать ещё'
    }
  }
}

async function loadMoreProfileTracks() {
  const profile = state.profile
  if (!profile || state.profileTracksLoading || !state.profileTracksNext) return

  state.profileTracksLoading = true
  const button = $('#profileTracksMore', els.results)
  if (button) {
    button.disabled = true
    button.textContent = 'Загрузка…'
  }

  try {
    const result = await api.userTracks({
      userId: profile.id,
      cursor: state.profileTracksCursor,
      offset: state.profileTracks.length,
      limit: 30,
    })
    if (!state.profile || String(state.profile.id) !== String(profile.id)) return
    state.profileTracks = state.profileTracks.concat(result.tracks || [])
    state.profileTracksNext = Boolean(result.next)
    state.profileTracksCursor = result.nextHref || ''
    renderProfileMain()
    markRows()
    updateProfileWaves(trackPositionMs())
  } catch (err) {
    showToast(errorText(err, 'Не удалось загрузить треки'))
  } finally {
    state.profileTracksLoading = false
    const current = $('#profileTracksMore', els.results)
    if (current) {
      current.disabled = false
      current.textContent = 'Показать ещё'
    }
  }
}

/* ------------------------------------------------------- список профиля */

function openProfileSheet(kind) {
  const profile = state.profile
  if (!profile || !kind) return

  closeProfileSheet()

  const titles = {
    followers: 'Подписчики',
    followings: 'Подписки',
    likes: 'Лайки',
    reposts: 'Репосты',
    feed: 'Недавние',
  }

  const overlay = document.createElement('div')
  overlay.className = 'profile-sheet'
  overlay.innerHTML =
    '<div class="profile-sheet-veil"></div>' +
    '<div class="profile-sheet-panel" role="dialog" aria-modal="true">' +
    '<header class="profile-sheet-head">' +
    `<h2>${titles[kind] || 'Список'}</h2>` +
    `<button type="button" class="profile-sheet-close" aria-label="Закрыть">${ICON.close}</button>` +
    '</header>' +
    '<div class="profile-sheet-body" id="profileSheetBody"></div>' +
    '</div>'

  document.body.appendChild(overlay)
  state.profileSheet = {
    kind,
    items: [],
    next: false,
    nextHref: '',
    loading: false,
    offset: 0,
    el: overlay,
  }

  overlay.querySelector('.profile-sheet-veil').addEventListener('click', closeProfileSheet)
  overlay.querySelector('.profile-sheet-close').addEventListener('click', closeProfileSheet)

  loadProfileSheetPage()
}

function closeProfileSheet() {
  const sheet = state.profileSheet
  if (sheet) clearLazyList('profile-sheet:' + sheet.kind)
  if (sheet && sheet.el && sheet.el.parentNode) sheet.el.parentNode.removeChild(sheet.el)
  state.profileSheet = null
}

async function loadProfileSheetPage() {
  const sheet = state.profileSheet
  const profile = state.profile
  if (!sheet || !profile || sheet.loading) return

  sheet.loading = true
  const body = $('#profileSheetBody', sheet.el)
  if (body && !sheet.items.length) {
    body.innerHTML = '<div class="profile-sheet-loading">Загрузка…</div>'
  }
  const moreButton = $('.profile-sheet-more', sheet.el)
  if (moreButton) {
    moreButton.disabled = true
    moreButton.textContent = 'Загрузка…'
  }

  let failed = false
  try {
    const result = await api.userList({
      userId: profile.id,
      kind: sheet.kind,
      cursor: sheet.nextHref,
      offset: sheet.items.length,
      limit: 30,
    })
    if (!state.profileSheet || state.profileSheet !== sheet) return

    const items =
      sheet.kind === 'followers' || sheet.kind === 'followings'
        ? result.users || []
        : sheet.kind === 'likes'
          ? result.tracks || []
          : result.items || []

    sheet.items = sheet.items.concat(items)
    sheet.next = Boolean(result.next)
    sheet.nextHref = result.nextHref || ''
  } catch (err) {
    failed = true
    if (body) {
      body.innerHTML = ''
      body.appendChild(profileEmpty(errorText(err, 'Не удалось загрузить список')))
    }
  } finally {
    sheet.loading = false
    if (!failed && state.profileSheet === sheet) renderProfileSheet()
  }
}

function renderProfileSheet() {
  const sheet = state.profileSheet
  if (!sheet) return
  const body = $('#profileSheetBody', sheet.el)
  if (!body) return

  const fragment = document.createDocumentFragment()
  const key = 'profile-sheet:' + sheet.kind
  let rowsHost = null

  if (!sheet.items.length) {
    clearLazyList(key)
    fragment.appendChild(profileEmpty('Здесь пока пусто.'))
  } else {
    rowsHost = document.createElement('div')
    rowsHost.className = 'profile-sheet-list'
    fragment.appendChild(rowsHost)
  }

  if (sheet.next) {
    const more = document.createElement('button')
    more.type = 'button'
    more.className = 'btn more profile-sheet-more'
    more.textContent = sheet.loading ? 'Загрузка…' : 'Показать ещё'
    more.disabled = sheet.loading
    more.addEventListener('click', loadProfileSheetPage)
    fragment.appendChild(more)
  }

  body.replaceChildren(fragment)

  if (rowsHost) {
    const makeItem =
      sheet.kind === 'followers' || sheet.kind === 'followings'
        ? (user) => makeSheetUserRow(user)
        : (track, index) => makeSheetTrackRow(track, index, sheet.items, sheet.kind)
    mountLazyList(rowsHost, sheet.items, makeItem, { key, root: body })
  }
}

function makeSheetUserRow(user) {
  const row = document.createElement('div')
  row.className = 'profile-sheet-row profile-sheet-user'
  row.dataset.profileUser = String(user.id)
  row.setAttribute('role', 'button')
  row.tabIndex = 0

  const following = Boolean(user.following)
  const isSelf = state.profile && String(state.profile.id) === String(user.id)

  row.innerHTML =
    '<span class="profile-sheet-user-left">' +
    avatarMarkup(user, 'profile-sheet-avatar') +
    '<span class="profile-sheet-user-info">' +
    `<button type="button" class="artist-link profile-sheet-name" data-user="${esc(user.id)}">${esc(user.username)}</button>` +
    `<span class="profile-sheet-followers">${ICON.users}<span>${fmtCompact(user.followers)} ${plural(user.followers, 'подписчик', 'подписчика', 'подписчиков')}</span></span>` +
    '</span>' +
    '</span>' +
    (isSelf
      ? ''
      : `<button type="button" class="pf-follow-btn${following ? ' following' : ''}" data-follow-user="${esc(user.id)}">${following ? 'Вы подписаны' : 'Подписаться'}</button>`)

  const open = (event) => {
    if (event.target.closest('.pf-follow-btn, .artist-link')) return
    openProfile(user.id)
    closeProfileSheet()
  }

  row.addEventListener('click', open)
  row.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return
    if (event.target.closest('.pf-follow-btn, .artist-link')) return
    event.preventDefault()
    open(event)
  })

  const follow = $('.pf-follow-btn', row)
  if (follow) {
    follow.addEventListener('click', (event) => {
      event.stopPropagation()
      toggleFollowUser(user, follow)
    })
  }

  return row
}

function makeSheetTrackRow(track, index, list, kind) {
  const row = document.createElement('div')
  row.className = 'profile-sheet-row profile-sheet-track'

  const stats = trackStatParts(track)

  row.innerHTML =
    coverMarkupSmall(track, 'profile-sheet-cover') +
    '<span class="profile-sheet-main">' +
    `<span class="profile-sheet-title">${esc(track.title)}</span>` +
    (track.userId
      ? `<button type="button" class="artist-link profile-sheet-artist" data-user="${esc(track.userId)}">${esc(track.user)}</button>`
      : `<span class="profile-sheet-artist">${esc(track.user)}</span>`) +
    sourceBadgeMarkup(track) +
    (stats.length
      ? `<span class="profile-sheet-meta">${stats.map((item) => `<span>${esc(item)}</span>`).join('')}</span>`
      : '') +
    '</span>' +
    `<span class="profile-sheet-dur">${fmtTime(track.duration)}</span>`

  row.addEventListener('click', (event) => {
    if (event.target.closest('.artist-link')) return
    closeProfileSheet()
    playProfileList(list, index)
  })

  return row
}

/* ---------------------------------------------------------------- search */

function setPage(title, sub) {
  els.pageTitle.textContent = title
  els.pageSub.textContent = sub || ''
  // Любая смена страницы отменяет незавершённый поиск.
  state.searchPending = 0
}

function showHome() {
  closeLyrics()
  state.view = 'home'
  state.viewState = { type: 'home' }
  setTabs()
  els.results.hidden = true
  els.results.replaceChildren()
  els.hero.hidden = false
  els.pageBack.hidden = true
  setPage('Главная', '')
  els.main.scrollTop = 0
  markRows()
}

function showSkeleton(query) {
  els.hero.hidden = true
  els.results.hidden = false
  els.pageBack.hidden = true
  setPage('Поиск', query)
  els.results.replaceChildren()

  for (let i = 0; i < 7; i++) {
    const row = document.createElement('div')
    row.className = 'sk-row'
    row.innerHTML =
      '<div class="sk circle"></div>' +
      '<div class="sk cover"></div>' +
      '<div><div class="sk line" style="width:46%;margin-bottom:7px"></div><div class="sk line" style="width:26%;opacity:.7"></div></div>' +
      '<div class="sk line"></div>'
    els.results.appendChild(row)
  }
}

function showEmpty(title, text) {
  els.hero.hidden = true
  els.results.hidden = false
  els.results.replaceChildren()

  const box = document.createElement('div')
  box.className = 'empty'
  box.innerHTML = `<h3>${esc(title)}</h3><p>${esc(text || '')}</p>`
  els.results.appendChild(box)
}

async function doSearch(rawQuery) {
  const query = String(rawQuery == null ? els.q.value : rawQuery).trim()
  if (!query) return

  const token = ++searchToken
  const stillCurrent = () =>
    token === searchToken && state.searchPending === token && state.view === 'home'

  closeLyrics()
  els.q.value = query
  state.view = 'home'
  state.backStack = []
  setTabs()
  showSkeleton(query)
  state.searchPending = token

  try {
    if (/^https?:\/\/(www\.|m\.)?soundcloud\.com\//i.test(query)) {
      const result = await api.resolve(query)
      if (!stillCurrent()) return
      if (result.kind === 'user' && result.user) {
        openProfile(result.user.id)
        return
      }
      if (!result.tracks.length) {
        showEmpty('Пусто', 'По этой ссылке нет треков — возможно, это профиль артиста.')
        return
      }
      const title = result.kind === 'playlist' ? 'Плейлист' : 'Трек'
      renderTracks(result.tracks, title, result.title || 'По ссылке SoundCloud')
    } else {
      const result = await api.search(query)
      if (!stillCurrent()) return
      const users = result.users || []
      const youtube = result.youtube || {
        configured: false,
        available: false,
        mode: 'keyless',
        tracks: [],
        error: '',
        warning: '',
      }
      const soundcloudTracks = (result.tracks || []).map((track) => ({
        ...track,
        source: track.source || 'soundcloud',
      }))
      const youtubeTracks = (youtube.tracks || []).map((track) => ({
        ...track,
        source: 'youtube',
      }))
      const tracks = deduplicateTracks([...soundcloudTracks, ...youtubeTracks])

      renderSearchResults(tracks, users, 'Поиск', query, {
        youtube,
        playlists: result.playlists || [],
      })
    }
  } catch (err) {
    if (!stillCurrent()) return
    showEmpty('Ошибка запроса', (err && err.message) || 'Не удалось получить данные от SoundCloud.')
  }
}

/* --------------------------------------------------------------- results */

function renderSearchResults(tracks, users, title, sub, options = {}) {
  closeLyrics()
  state.view = 'home'
  state.queue = tracks
  const playlists = options.playlists || []
  state.viewState = {
    type: 'search',
    tracks: tracks.slice(),
    users: users.slice(),
    playlists: playlists.slice(),
    title,
    sub,
    youtube: options.youtube || null,
  }
  setTabs()
  els.hero.hidden = true
  els.results.hidden = false
  els.pageBack.hidden = true
  setPage(title, sub)

  const fragment = document.createDocumentFragment()
  let tracksHost = null

  const youtubeNotice =
    options.youtube &&
    (options.youtube.error
      ? `<b>YouTube:</b> ${esc(options.youtube.error)}`
      : options.youtube.warning
        ? `<b>YouTube:</b> ключ не сработал (${esc(options.youtube.warning)}). Используется встроенный поиск.`
        : '')

  if (youtubeNotice) {
    const note = document.createElement('div')
    note.className = 'search-source-note'
    note.innerHTML =
      '<span>' + youtubeNotice + '</span>' +
      '<button class="btn tiny" type="button">Настройки</button>'
    note.querySelector('button').addEventListener('click', () => openSettings('youtube'))
    fragment.appendChild(note)
  }

  if (users.length) {
    const section = document.createElement('section')
    section.className = 'search-users'
    section.innerHTML =
      '<div class="profile-section-head">' +
      '<h3>Пользователи</h3>' +
      `<span>${fmtCount(users.length)}</span>` +
      '</div>' +
      '<div class="search-user-grid"></div>'
    const grid = $('.search-user-grid', section)
    users.forEach((user) => grid.appendChild(makeSearchUserCard(user)))
    fragment.appendChild(section)
  }

  if (playlists.length) {
    const section = document.createElement('section')
    section.className = 'search-playlists'
    const head = document.createElement('div')
    head.className = 'profile-section-head'
    head.innerHTML = `<h3>Плейлисты</h3><span>${fmtCount(playlists.length)}</span>`
    section.appendChild(head)
    const grid = document.createElement('div')
    grid.className = 'profile-playlists'
    playlists.forEach((playlist) => grid.appendChild(makePlaylistCard(playlist)))
    section.appendChild(grid)
    fragment.appendChild(section)
  }

  if (tracks.length) {
    const section = document.createElement('section')
    section.className = 'search-tracks'
    const head = document.createElement('div')
    head.className = 'profile-section-head'
    head.innerHTML = `<h3>Треки</h3><span>${fmtCount(tracks.length)}</span>`
    section.appendChild(head)
    tracksHost = document.createElement('div')
    tracksHost.className = 'list'
    section.appendChild(tracksHost)
    fragment.appendChild(section)
  } else if (!users.length && !playlists.length) {
    const box = document.createElement('div')
    box.className = 'empty'
    box.innerHTML =
      '<h3>Ничего не найдено</h3><p>Попробуйте другое название или имя артиста.</p>'
    fragment.appendChild(box)
  }

  els.results.replaceChildren(fragment)
  if (tracksHost) {
    mountLazyList(tracksHost, tracks, (track, index) => makeRow(track, index), {
      key: 'search:' + title + ':' + sub,
    })
  }
  if (options.scroll) {
    requestAnimationFrame(() => {
      els.main.scrollTop = Number(options.scroll) || 0
    })
  } else {
    els.main.scrollTop = 0
  }
  markRows()
}

function makeSearchUserCard(user) {
  const card = document.createElement('button')
  card.type = 'button'
  card.className = 'search-user'
  card.dataset.user = String(user.id)
  card.innerHTML =
    avatarMarkup(user, 'search-user-avatar') +
    '<span class="search-user-main">' +
    `<b class="search-user-name">${esc(user.username)}</b>` +
    `<span class="search-user-meta">${ICON.users}${fmtCompact(user.followers)} ${plural(user.followers, 'подписчик', 'подписчика', 'подписчиков')}</span>` +
    '</span>'

  card.addEventListener('click', () => openProfile(user.id))
  card.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => img.remove())
  })

  return card
}

function renderTracks(tracks, title, sub) {
  closeLyrics()
  state.view = 'home'
  state.queue = tracks
  state.viewState = {
    type: 'tracks',
    tracks: tracks.slice(),
    title,
    sub,
  }
  setTabs()
  els.hero.hidden = true
  els.results.hidden = false
  els.pageBack.hidden = true
  setPage(title, sub)

  const rows = document.createElement('div')
  rows.className = 'list'
  els.results.replaceChildren(rows)

  mountLazyList(rows, tracks, (track, index) => makeRow(track, index), {
    key: 'tracks:' + title + ':' + sub,
  })

  els.main.scrollTop = 0
  markRows()
}

function makeRow(track, index) {
  const row = document.createElement('div')
  row.className = 'row'
  row.dataset.index = String(index)
  row.dataset.id = String(track.id)
  row.style.animationDelay = Math.min(index * 14, 220) + 'ms'

  const cover = track.artwork ? `<img src="${esc(track.artwork)}" alt="" loading="lazy" decoding="async" />` : ''

  row.innerHTML =
    `<button class="rowplay" title="Слушать">${ICON.play}</button>` +
    `<div class="row-cover">${cover}</div>` +
    '<div class="row-main">' +
    `<div class="row-title">${esc(track.title)}</div>` +
    '<div class="row-sub">' +
    (track.userId
      ? `<button type="button" class="artist-link" data-user="${esc(track.userId)}">${esc(track.user)}</button>`
      : `<span>${esc(track.user)}</span>`) +
    sourceBadgeMarkup(track) +
    (track.genre ? `<span class="genre-tag">${esc(track.genre)}</span>` : '') +
    '</div></div>' +
    `<div class="row-dur">${fmtTime(track.duration)}</div>`

  row.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => img.remove())
  })

  row.addEventListener('click', (event) => {
    if (event.target.closest('.artist-link')) return
    const queueIndex = state.queue[index] === track ? index : state.queue.indexOf(track)
    playIndex(queueIndex >= 0 ? queueIndex : index)
  })

  return row
}

function stopLazyList(state) {
  if (!state) return
  if (state.observer) {
    state.observer.disconnect()
    state.observer = null
  }
  if (state.sentinel) state.sentinel.hidden = true
}

function clearLazyList(key) {
  const state = lazyListStates.get(key)
  if (!state) return
  stopLazyList(state)
  lazyListStates.delete(key)
}

function appendLazyBatch(state) {
  const items = state.items
  const end = Math.min(items.length, state.rendered + LAZY_LIST_BATCH)
  if (end <= state.rendered) {
    stopLazyList(state)
    return
  }

  const fragment = document.createDocumentFragment()
  for (let i = state.rendered; i < end; i++) {
    fragment.appendChild(state.makeItem(items[i], i))
  }
  state.host.insertBefore(fragment, state.sentinel)
  state.rendered = end

  markRows()
  updateProfileWaves(trackPositionMs())

  if (state.rendered >= items.length) stopLazyList(state)
  else observeLazyList(state)
}

function observeLazyList(state) {
  if (state.rendered >= state.items.length) return
  if (state.observer) {
    state.observer.disconnect()
    state.observer = null
  }
  state.sentinel.hidden = false
  state.observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) appendLazyBatch(state)
    },
    { root: state.root || els.main, rootMargin: '600px 0px', threshold: 0 },
  )
  state.observer.observe(state.sentinel)
}

function mountLazyList(host, items, makeItem, options = {}) {
  const key = options.key || 'default'
  const previous = lazyListStates.get(key)
  const firstId = items[0] ? String(items[0].id) : ''
  let keepRendered = 0

  if (previous && previous.firstId === firstId) {
    keepRendered = Math.min(previous.rendered, items.length)
  }

  for (const [stateKey, existing] of lazyListStates) {
    if (stateKey === key || existing.host.isConnected) continue
    stopLazyList(existing)
    lazyListStates.delete(stateKey)
  }

  if (previous) stopLazyList(previous)

  host.replaceChildren()
  const sentinel = document.createElement('div')
  sentinel.className = 'list-sentinel'
  sentinel.setAttribute('aria-hidden', 'true')
  sentinel.hidden = true
  host.appendChild(sentinel)

  const state = {
    key,
    host,
    items,
    makeItem,
    firstId,
    rendered: 0,
    sentinel,
    observer: null,
    root: options.root || null,
  }
  lazyListStates.set(key, state)

  const end = Math.min(items.length, keepRendered + LAZY_LIST_BATCH)
  if (end > 0) {
    const fragment = document.createDocumentFragment()
    for (let i = 0; i < end; i++) fragment.appendChild(makeItem(items[i], i))
    host.insertBefore(fragment, sentinel)
    state.rendered = end
  }

  if (state.rendered < items.length) observeLazyList(state)
  return state
}

function setRowPlayIcon(button, playing) {
  if (!button) return
  const next = playing ? 'pause' : 'play'
  if (button.dataset.playIcon === next) return
  button.dataset.playIcon = next
  button.innerHTML = next === 'pause' ? ICON.pause : ICON.play
}

function markRows() {
  const currentId = state.track ? String(state.track.id) : ''
  const previousArtistProgress = activeArtistProgress
  const previousProfileWaves = activeProfileWaves

  $$('.row, .artist-row, .pf-card').forEach((row) => {
    const isCurrent = Boolean(currentId) && row.dataset.id === currentId
    if (row.classList.contains('playing') !== isCurrent) {
      row.classList.toggle('playing', isCurrent)
    }
    setRowPlayIcon(row.querySelector('.rowplay, .pf-play'), isCurrent && state.playing)
  })

  const nextArtistRow = currentId ? $('.artist-row.playing') : null
  const nextArtistProgress = nextArtistRow
    ? nextArtistRow.querySelector('.artist-row-progress i')
    : null
  const nextProfileNodes = currentId
    ? $$('.pf-wave').filter((node) => node.dataset.track === currentId)
    : []

  if (previousArtistProgress && previousArtistProgress !== nextArtistProgress) {
    previousArtistProgress.style.transform = 'scaleX(0)'
  }

  const nextSet = new Set(nextProfileNodes)
  for (const entry of previousProfileWaves) {
    if (nextSet.has(entry.node)) continue
    if (entry.fill) entry.fill.style.clipPath = 'inset(0 100% 0 0)'
    entry.node.setAttribute('aria-valuenow', '0')
  }

  activeArtistProgress = nextArtistProgress
  activeProfileWaves = nextProfileNodes.map((node) => ({
    node,
    fill: node.querySelector('.pf-wave-fill'),
  }))
}

/* ------------------------------------------------------------------ лайки */

function isTrackLiked(trackId) {
  return state.likes.some((track) => String(track.id) === String(trackId))
}

function setLikeUi(liked, animate) {
  state.liked = Boolean(liked)
  if (!els.likeBtn) return

  els.likeBtn.classList.toggle('active', state.liked)
  els.likeBtn.setAttribute('aria-pressed', state.liked ? 'true' : 'false')
  els.likeBtn.title = state.liked ? 'Убрать лайк в SoundCloud' : 'Лайкнуть в SoundCloud'

  if (animate) {
    els.likeBtn.classList.remove('pop')
    void els.likeBtn.offsetWidth
    els.likeBtn.classList.add('pop')
    setTimeout(() => els.likeBtn.classList.remove('pop'), 460)
  }
}

async function syncLikeStatus(track) {
  const id = track && track.id
  if (!id) {
    setLikeUi(false, false)
    return
  }

  if (isYouTubeTrack(track)) {
    setLikeUi(false, false)
    if (els.likeBtn) {
      els.likeBtn.disabled = true
      els.likeBtn.title = 'Лайки доступны только для треков SoundCloud'
    }
    return
  }

  if (els.likeBtn) {
    els.likeBtn.disabled = false
    els.likeBtn.title = state.liked ? 'Убрать лайк в SoundCloud' : 'Лайкнуть в SoundCloud'
  }

  const token = ++likeToken
  setLikeUi(isTrackLiked(id), false)
  if (!state.account) return

  try {
    const result = await api.likeStatus(id)
    if (token !== likeToken) return
    if (!state.track || String(state.track.id) !== String(id)) return
    if (result && result.authenticated) {
      setLikeUi(Boolean(result.liked), false)
      return
    }
    if (result && !result.authenticated && state.account && state.account.authenticated) {
      // Токен больше не действует — показываем это в панели аккаунта.
      state.account = (await api.accountGet().catch(() => null)) || state.account
      renderAccountChip()
      renderAccountPanel()
    }
  } catch {}
}

function applyLikeToCaches(track, liked) {
  const id = String(track.id)

  if (liked) {
    if (!isTrackLiked(track.id)) state.likes.unshift(track)
    state.wave = state.wave.filter((item) => String(item.id) !== id)
  } else {
    state.likes = state.likes.filter((item) => String(item.id) !== id)
  }

  if (state.account) {
    const current = Number(state.account.likes) || 0
    state.account.likes = Math.max(0, current + (liked ? 1 : -1))
  }

  writeLikesCache()
  writeWaveCache()
  renderWaveCta()

  if (state.view === 'likes') {
    if (state.libraryTab === 'tracks') renderLibraryContent()
  } else if (state.view === 'wave') {
    renderWave()
  }
}

async function toggleLike() {
  const track = state.track
  if (!track || state.likeBusy) return

  if (isYouTubeTrack(track)) {
    showToast('Лайки доступны только для треков SoundCloud')
    return
  }

  if (!state.account) {
    showToast('Сначала подключи аккаунт SoundCloud')
    openAccount()
    return
  }

  if (!state.account.authenticated) {
    showToast('Войди в SoundCloud, чтобы ставить лайки')
    openAccount()
    return
  }

  const target = !state.liked
  const previous = state.liked

  state.likeBusy = true
  els.likeBtn.disabled = true
  setLikeUi(target, true)

  try {
    const result = await api.likeSet({ trackId: track.id, liked: target })
    if (!result || result.ok === false) {
      throw new Error((result && result.error) || 'не удалось изменить лайк')
    }
    setLikeUi(target, false)
    applyLikeToCaches(track, target)
    showToast(target ? 'Лайк добавлен в SoundCloud' : 'Лайк убран из SoundCloud')
  } catch (err) {
    setLikeUi(previous, false)
    const message = errorText(err, 'Не удалось изменить лайк')
    showToast(message)
    if (/вход|войди|oauth|401|403|авториз|аккаунт/i.test(message)) {
      state.account = (await api.accountGet().catch(() => state.account)) || state.account
      openAccount()
    }
  } finally {
    state.likeBusy = false
    els.likeBtn.disabled = false
  }
}

/* ------------------------------------------------------ лайки плейлистов */

function updatePlaylistLikeButtons(playlistId) {
  const id = String(playlistId || '')
  if (!id) return
  const liked = isPlaylistLiked(id)
  const icon = liked ? ICON.heart : ICON.heartOutline
  const label = liked
    ? 'Убрать плейлист из лайков SoundCloud'
    : 'Лайкнуть плейлист в SoundCloud'

  $$('[data-playlist-like]').forEach((button) => {
    if (button.dataset.playlistLike !== id) return
    button.classList.toggle('active', liked)
    button.setAttribute('aria-pressed', liked ? 'true' : 'false')
    button.title = label

    if (button.classList.contains('playlist-like-btn')) {
      button.innerHTML = `${icon}<span>${liked ? 'В лайках' : 'Лайк'}</span>`
    } else {
      button.innerHTML = icon
      button.setAttribute('aria-label', label)
    }
  })
}

function applyPlaylistLiked(playlistId, liked, options = {}) {
  const id = String(playlistId || '')
  if (!id) return

  if (liked) state.likedPlaylistIds.add(id)
  else state.likedPlaylistIds.delete(id)
  state.playlistLikesAt = Date.now()

  if (options.persist === false) schedulePlaylistLikesCacheWrite()
  else writePlaylistLikesCache()

  updatePlaylistLikeButtons(id)
  if (state.playlist && String(state.playlist.id) === id) state.playlist.liked = Boolean(liked)

  if (options.animateButton) {
    options.animateButton.classList.remove('pop')
    void options.animateButton.offsetWidth
    options.animateButton.classList.add('pop')
    setTimeout(() => options.animateButton.classList.remove('pop'), 460)
  }
}

async function syncPlaylistLikeStatus(playlistId, options = {}) {
  const id = String(playlistId || '')
  if (!id || playlistLikeBusy.has(id)) return

  if (!state.account || !state.account.authenticated) {
    applyPlaylistLiked(id, false, { persist: false })
    return
  }

  const checkedAt = playlistLikeCheckedAt.get(id) || 0
  if (!options.force && Date.now() - checkedAt < PLAYLIST_LIKES_TTL) return
  playlistLikeCheckedAt.set(id, Date.now())

  try {
    const result = await api.playlistLikeStatus({
      playlistId: id,
      force: Boolean(options.force),
    })
    if (!result || playlistLikeBusy.has(id)) return
    if (result.authenticated) {
      applyPlaylistLiked(id, Boolean(result.liked), { persist: false })
      return
    }
    if (state.account && state.account.authenticated) {
      state.account = (await api.accountGet().catch(() => null)) || state.account
      renderAccountChip()
      renderAccountPanel()
    }
  } catch {}
}

function syncVisiblePlaylistLikes() {
  if (state.view === 'playlist' && state.playlist) {
    syncPlaylistLikeStatus(state.playlist.id, { force: true })
  }
  const ids = new Set(
    $$('[data-playlist-like]')
      .map((button) => button.dataset.playlistLike)
      .filter(Boolean),
  )
  ids.forEach((id) => syncPlaylistLikeStatus(id))
}

function findPlaylistById(playlistId) {
  const id = String(playlistId || '')
  if (!id) return null
  const pools = [
    state.playlist ? [state.playlist] : [],
    state.libraryLikedPlaylists,
    state.libraryPlaylists,
    state.profilePlaylists,
    (state.viewState && state.viewState.playlists) || [],
  ]
  for (const pool of pools) {
    const found = (pool || []).find((item) => item && String(item.id) === id)
    if (found) return found
  }
  return null
}

function upsertLikedPlaylist(playlist) {
  const found = playlist || findPlaylistById(playlist && playlist.id)
  if (!found || !found.id) return
  const item = { ...found, liked: true }
  state.libraryLikedPlaylists = [
    item,
    ...state.libraryLikedPlaylists.filter((entry) => String(entry.id) !== String(item.id)),
  ]
  state.libraryPlaylistsAt = Date.now()
  schedulePlaylistLikesCacheWrite()
}

function removeLikedPlaylist(playlistId) {
  const id = String(playlistId || '')
  state.libraryLikedPlaylists = state.libraryLikedPlaylists.filter(
    (playlist) => String(playlist.id) !== id,
  )
  state.libraryPlaylistsAt = Date.now()
  schedulePlaylistLikesCacheWrite()
}

function refreshLibraryPlaylistsView() {
  if (state.view === 'likes' && state.libraryTab === 'playlists') renderLibraryContent()
}

async function togglePlaylistLike(playlistId, playlist) {
  const id = String(playlistId || '')
  if (!id || playlistLikeBusy.has(id)) return
  if (!ensureAccount('лайкать плейлисты')) return

  const previous = isPlaylistLiked(id)
  const target = !previous
  const button = $$('[data-playlist-like]').find(
    (element) => element.dataset.playlistLike === id,
  )

  playlistLikeBusy.add(id)
  applyPlaylistLiked(id, target, { animateButton: button })

  try {
    const result = await api.playlistLikeSet({ playlistId: id, liked: target })
    if (!result || result.ok === false) {
      throw new Error((result && result.error) || 'не удалось изменить лайк плейлиста')
    }

    const confirmed = result.liked == null ? target : Boolean(result.liked)
    applyPlaylistLiked(id, confirmed, { persist: false })
    if (confirmed) upsertLikedPlaylist(playlist || findPlaylistById(id))
    else removeLikedPlaylist(id)
    writePlaylistLikesCache()

    showToast(
      confirmed
        ? 'Плейлист добавлен в лайки SoundCloud'
        : 'Плейлист убран из лайков SoundCloud',
    )
    refreshLibraryPlaylistsView()
  } catch (err) {
    applyPlaylistLiked(id, previous)
    const message = errorText(err, 'Не удалось изменить лайк плейлиста')
    showToast(message)
    if (/вход|войди|oauth|401|403|авториз|аккаунт/i.test(message)) {
      state.account = (await api.accountGet().catch(() => state.account)) || state.account
      openAccount()
    }
  } finally {
    playlistLikeBusy.delete(id)
  }
}

/* --------------------------------------------------------- источники */

function isYouTubeTrack(track) {
  return Boolean(track && (track.source === 'youtube' || track.videoId))
}

function trackSource(track) {
  return isYouTubeTrack(track) ? 'youtube' : 'soundcloud'
}

function sourceBadgeMarkup(track) {
  if (!track) return ''
  const source = trackSource(track)
  const label = source === 'youtube' ? 'YouTube' : 'SoundCloud'
  return `<span class="source-badge ${source}" title="${label}">${label}</span>`
}

function normalizeDedupText(value) {
  return String(value || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[\(\[\{][^\)\]\}]*[\)\]\}]/g, ' ')
    .replace(
      /\b(?:official|video|audio|music\s+video|lyric\s+video|lyrics?|visuali[sz]er|premiere|exclusive|hd|hq|4k|8k|remaster(?:ed)?|mv|m\/v|explicit|clean|radio\s+edit)\b/gi,
      ' ',
    )
    .replace(/\s+(?:feat(?:uring)?|ft)\.?\s+.*$/i, ' ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function normalizeDedupArtist(value) {
  return normalizeDedupText(value)
    .replace(/\b(?:vevo|official|topic|channel|records?|tv)\b/g, ' ')
    .replace(/(?:vevo|topic)$/i, '')
    .replace(/\s+music$/i, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function dedupTitleKey(title, artist) {
  let key = normalizeDedupText(title)
  const name = normalizeDedupArtist(artist)
  if (name && key.startsWith(name + ' ')) key = key.slice(name.length + 1).trim()
  return key
}

function isFullSourceTrack(track) {
  if (!track) return false
  if (isYouTubeTrack(track)) return true
  return track.policy !== 'SNIP' && !track.goPlus && track.streamable !== false
}

// Одна и та же песня из SoundCloud и YouTube: сравниваем нормализованные
// название и автора, а также длительность с допуском ±4 секунды.
function deduplicateTracks(tracks) {
  const result = []

  for (const track of tracks || []) {
    if (!track) continue

    const title = dedupTitleKey(track.title, track.user)
    const artist = normalizeDedupArtist(track.user)
    let match = null

    if (title && artist) {
      match = result.find((existing) => {
        if (!existing) return false
        if (normalizeDedupArtist(existing.user) !== artist) return false
        if (dedupTitleKey(existing.title, existing.user) !== title) return false

        const a = Number(existing.duration) || 0
        const b = Number(track.duration) || 0
        if (a > 0 && b > 0 && Math.abs(a - b) > 4000) return false
        return true
      })
    }

    if (!match) {
      result.push(track)
      continue
    }

    // Полноценный SoundCloud-трек важнее YouTube-дубля. Если SoundCloud
    // отдаёт только 30-секундный превью (SNIP), оставляем YouTube-версию.
    if (isFullSourceTrack(track) && !isFullSourceTrack(match)) {
      result[result.indexOf(match)] = track
    }
  }

  return result
}

function trackPositionMs() {
  if (isYouTubeTrack(state.track)) return Math.max(0, ytPlayer.current || 0)
  return Math.max(0, (audio.currentTime || 0) * 1000)
}

function trackIsPlaying() {
  if (isYouTubeTrack(state.track)) return Boolean(ytPlayer.playing)
  return !audio.paused && !audio.ended
}

/* -------------------------------------------------------------- playback */

function playIndex(index, seekRatio) {
  const track = state.queue[index]
  if (!track) return
  state.pendingSeek = typeof seekRatio === 'number' ? clamp(seekRatio, 0, 1) : null
  state.qi = index
  startTrack(track)
}

function onPlayError(err) {
  if (!err || err.name === 'AbortError') return
  if (streamSession) {
    recoverPlayback(playToken, 'play')
    return
  }
  showToast('Воспроизведение: ' + (err.message || 'не удалось запустить'))
}

/* ---------------------------------------------------- аудио-визуализатор */

const VIZ_BAR_COUNT = 48
const VIZ_FRAME_INTERVAL = 1000 / 30
const VIZ_ZERO_GRACE = 700

function buildVizBars() {
  if (!els.vizBars || vizBars.length) return
  const fragment = document.createDocumentFragment()
  for (let i = 0; i < VIZ_BAR_COUNT; i++) {
    const bar = document.createElement('i')
    bar.style.transform = 'scaleY(0.04)'
    fragment.appendChild(bar)
  }
  els.vizBars.replaceChildren(fragment)
  vizBars = Array.from(els.vizBars.children)
  vizValues = new Array(vizBars.length).fill(0)
  vizSpectrum = new Float32Array(vizBars.length)
}

function pulseTargets() {
  return [els.cover, els.lyricsCover].filter(Boolean)
}

function resumeAudioContext() {
  if (!audioCtx || audioCtx.state === 'running') return
  try {
    const resumed = audioCtx.resume()
    if (resumed && typeof resumed.catch === 'function') resumed.catch(() => {})
  } catch {}
}

function normalizeEqGain(value) {
  const number = Number(value)
  if (!Number.isFinite(number)) return 0
  return clamp(Math.round(number), EQ_GAIN_MIN, EQ_GAIN_MAX)
}

function readEqualizer() {
  const fallback = {
    enabled: false,
    preset: 'flat',
    gains: EQ_BANDS.map(() => 0),
  }
  try {
    const raw = JSON.parse(localStorage.getItem(EQ_STORAGE_KEY) || 'null')
    if (!raw || typeof raw !== 'object') return fallback

    const savedGains = Array.isArray(raw.gains) ? raw.gains : []
    const gains = EQ_BANDS.map((_, index) => normalizeEqGain(savedGains[index]))
    const preset = EQ_PRESETS.some((item) => item.id === raw.preset) ? raw.preset : 'custom'
    return { enabled: Boolean(raw.enabled), preset, gains }
  } catch {
    return fallback
  }
}

function saveEqualizer() {
  try {
    localStorage.setItem(EQ_STORAGE_KEY, JSON.stringify(equalizer))
  } catch {}
}

function buildEqualizerFilters() {
  if (!audioCtx) return []
  return EQ_BANDS.map((band, index) => {
    const filter = audioCtx.createBiquadFilter()
    if (index === 0) filter.type = 'lowshelf'
    else if (index === EQ_BANDS.length - 1) filter.type = 'highshelf'
    else filter.type = 'peaking'
    filter.frequency.value = band.hz
    filter.Q.value = 1.1
    filter.gain.value = 0
    return filter
  })
}

function applyEqualizerGains() {
  if (!audioEqFilters.length) return
  const now = audioCtx ? audioCtx.currentTime : 0
  const active = Boolean(equalizer.enabled) && !eqBlocked

  audioEqFilters.forEach((filter, index) => {
    const target = active ? normalizeEqGain(equalizer.gains[index]) : 0
    try {
      filter.gain.cancelScheduledValues(now)
      filter.gain.setTargetAtTime(target, now, 0.015)
    } catch {
      try {
        filter.gain.value = target
      } catch {}
    }
  })
}

// Web Audio нельзя подключать к потоку без CORS: источник начнёт отдавать
// тишину. Поэтому граф создаётся только для локального медиа-прокси, blob
// (HLS через MSE) или локальных файлов. Для остальных потоков звук идёт
// напрямую через <audio>, а эквалайзер остаётся в обходе.
function streamAllowsAudioGraph() {
  const url = String(lastStreamUrl || audio.currentSrc || '')
  if (!url) return false
  if (/^(blob:|data:|file:)/i.test(url)) return true
  try {
    const parsed = new URL(url)
    const local = parsed.hostname === '127.0.0.1' || parsed.hostname === 'localhost'
    // Прокси отдаёт CORS-заголовки, но после CORS-повтора crossorigin снят.
    // В таком режиме Web Audio получил бы тишину, поэтому остаёмся в обходе.
    if (local && audio.crossOrigin !== 'anonymous') return false
    return local
  } catch {
    return false
  }
}

function setEqBlocked(value, reason = '') {
  eqBlocked = Boolean(value)
  eqBlockedReason = eqBlocked ? reason : ''
}

function ensureAudioGraph() {
  // MediaElementSource создаётся ровно один раз за жизнь страницы: повторный
  // createMediaElementSource для того же <audio> выбрасывает исключение.
  if (audioSource) {
    resumeAudioContext()
    if (audioGraphBypassed) return false
    applyEqualizerGains()
    return Boolean(audioAnalyser)
  }
  if (vizBlocked) return false

  try {
    const AudioCtor = window.AudioContext || window.webkitAudioContext
    if (!AudioCtor) {
      vizBlocked = true
      return false
    }

    if (!audioCtx) audioCtx = new AudioCtor()
    if (!audioAnalyser) {
      audioAnalyser = audioCtx.createAnalyser()
      audioAnalyser.fftSize = 256
      audioAnalyser.smoothingTimeConstant = 0.82
      audioFreqData = new Uint8Array(audioAnalyser.frequencyBinCount)
    }

    audioSource = audioCtx.createMediaElementSource(audio)

    if (!audioEqFilters.length) {
      try {
        audioEqFilters = buildEqualizerFilters()
      } catch {
        audioEqFilters = []
      }
    }

    let output = audioSource
    for (const filter of audioEqFilters) {
      output.connect(filter)
      output = filter
    }
    output.connect(audioAnalyser)
    audioAnalyser.connect(audioCtx.destination)

    if (equalizer.enabled && !audioEqFilters.length) {
      setEqBlocked(true, 'audio')
    }
    applyEqualizerGains()
    resumeAudioContext()
    return true
  } catch {
    vizBlocked = true
    setEqBlocked(true, 'audio')
    // Если источник уже успел создаться, звук нельзя оставлять без выхода.
    try {
      if (audioSource && audioCtx) {
        try {
          audioSource.disconnect()
        } catch {}
        audioSource.connect(audioCtx.destination)
        audioGraphBypassed = true
      }
    } catch {}
    updateEqualizerUi()
    return false
  }
}

function primeAudioGraph() {
  if (!state.track || isYouTubeTrack(state.track)) return false
  if (customizer.visualizer === 'off' && !equalizer.enabled) return false
  if (!streamAllowsAudioGraph()) return false
  return ensureAudioGraph()
}

function syncEqualizerAudio() {
  if (!equalizer.enabled) {
    setEqBlocked(false)
    applyEqualizerGains()
    updateEqualizerUi()
    return
  }

  if (!state.track) {
    setEqBlocked(false)
    applyEqualizerGains()
    updateEqualizerUi()
    return
  }

  if (isYouTubeTrack(state.track)) {
    setEqBlocked(true, 'youtube')
    applyEqualizerGains()
    updateEqualizerUi()
    return
  }

  if (!streamAllowsAudioGraph()) {
    setEqBlocked(true, 'cors')
    applyEqualizerGains()
    updateEqualizerUi()
    return
  }

  const ok = ensureAudioGraph()
  setEqBlocked(!ok, ok ? '' : 'audio')
  applyEqualizerGains()
  updateEqualizerUi()
}

function renderEqualizerBands() {
  if (!els.eqBands || els.eqBands.dataset.ready === '1') return
  const fragment = document.createDocumentFragment()
  els.eqBandInputs = []
  els.eqBandValues = []

  EQ_BANDS.forEach((band, index) => {
    const column = document.createElement('div')
    column.className = 'eq-band'

    const value = document.createElement('span')
    value.className = 'eq-band-value'
    value.textContent = '0'

    const wrap = document.createElement('div')
    wrap.className = 'eq-slider-wrap'

    const input = document.createElement('input')
    input.type = 'range'
    input.className = 'eq-slider'
    input.min = String(EQ_GAIN_MIN)
    input.max = String(EQ_GAIN_MAX)
    input.step = '1'
    input.value = '0'
    input.title = band.hz >= 1000 ? `${band.hz / 1000} кГц` : `${band.hz} Гц`
    input.setAttribute('aria-label', input.title)
    input.addEventListener('input', () => {
      equalizer.gains[index] = normalizeEqGain(input.value)
      equalizer.preset = 'custom'
      saveEqualizer()
      applyEqualizerGains()
      updateEqualizerUi()
    })
    wrap.appendChild(input)

    const label = document.createElement('span')
    label.className = 'eq-band-freq'
    label.textContent = band.label

    column.append(value, wrap, label)
    fragment.appendChild(column)
    els.eqBandInputs.push(input)
    els.eqBandValues.push(value)
  })

  els.eqBands.replaceChildren(fragment)
  els.eqBands.dataset.ready = '1'
}

function renderEqualizerPresets() {
  if (!els.eqPresets || els.eqPresets.dataset.ready === '1') return
  const fragment = document.createDocumentFragment()
  els.eqPresetButtons = []

  EQ_PRESETS.forEach((preset) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'eq-preset'
    button.dataset.preset = preset.id
    button.textContent = preset.name
    button.title = preset.hint
    button.addEventListener('click', () => applyEqualizerPreset(preset.id))
    fragment.appendChild(button)
    els.eqPresetButtons.push(button)
  })

  els.eqPresets.replaceChildren(fragment)
  els.eqPresets.dataset.ready = '1'
}

function equalizerBlockedLabel() {
  if (!equalizer.enabled) return 'Выключен'
  if (!state.track) return 'Применится к следующему треку'
  if (!eqBlocked) return 'Активен'
  if (eqBlockedReason === 'youtube') return 'Для YouTube недоступен'
  if (eqBlockedReason === 'cors') return 'Поток без CORS · обход'
  if (eqBlockedReason === 'idle') return 'Применится к следующему треку'
  return 'Web Audio недоступен'
}

function updateEqualizerUi() {
  const enabled = Boolean(equalizer.enabled)

  if (els.eqBtn) {
    els.eqBtn.classList.toggle('active', enabled)
    els.eqBtn.setAttribute('aria-pressed', enabled ? 'true' : 'false')
    els.eqBtn.title = enabled ? 'Эквалайзер включён' : 'Эквалайзер'
  }

  if (els.eqToggle) {
    els.eqToggle.setAttribute('aria-checked', enabled ? 'true' : 'false')
    els.eqToggle.setAttribute('aria-label', enabled ? 'Выключить эквалайзер' : 'Включить эквалайзер')
  }

  els.eqBandInputs.forEach((input, index) => {
    const gain = normalizeEqGain(equalizer.gains[index])
    if (input.value !== String(gain)) input.value = String(gain)
    input.setAttribute('aria-valuetext', `${gain > 0 ? '+' : ''}${gain} дБ`)
  })

  els.eqBandValues.forEach((value, index) => {
    const gain = normalizeEqGain(equalizer.gains[index])
    value.textContent = `${gain > 0 ? '+' : ''}${gain}`
    value.classList.toggle('positive', gain > 0)
    value.classList.toggle('negative', gain < 0)
  })

  els.eqPresetButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.preset === equalizer.preset)
  })

  if (els.eqStatus) {
    const warning = enabled && eqBlocked && eqBlockedReason !== 'idle'
    els.eqStatus.textContent = equalizerBlockedLabel()
    els.eqStatus.classList.toggle('warn', warning)
  }
}

function setEqualizerEnabled(enabled) {
  equalizer.enabled = Boolean(enabled)
  saveEqualizer()
  syncEqualizerAudio()
}

function applyEqualizerPreset(id) {
  const preset = EQ_PRESETS.find((item) => item.id === id)
  if (!preset) return
  equalizer.preset = preset.id
  equalizer.gains = preset.gains.slice()
  saveEqualizer()
  applyEqualizerGains()
  updateEqualizerUi()
}

function resetEqualizer() {
  equalizer.preset = 'flat'
  equalizer.gains = EQ_BANDS.map(() => 0)
  saveEqualizer()
  applyEqualizerGains()
  updateEqualizerUi()
}

function setEqPopoverOpen(open) {
  if (!els.eqPopover || !els.eqBtn) return
  els.eqPopover.hidden = !open
  els.eqBtn.setAttribute('aria-expanded', open ? 'true' : 'false')
  if (open) {
    renderEqualizerBands()
    renderEqualizerPresets()
    updateEqualizerUi()
  }
}

function wireEqualizer() {
  renderEqualizerBands()
  renderEqualizerPresets()
  updateEqualizerUi()

  if (els.eqBtn) {
    els.eqBtn.addEventListener('click', () => {
      setEqPopoverOpen(Boolean(els.eqPopover && els.eqPopover.hidden))
    })
  }
  if (els.eqClose) els.eqClose.addEventListener('click', () => setEqPopoverOpen(false))
  if (els.eqToggle) {
    els.eqToggle.addEventListener('click', () => {
      setEqualizerEnabled(!equalizer.enabled)
    })
  }
  if (els.eqReset) els.eqReset.addEventListener('click', resetEqualizer)

  document.addEventListener('click', (event) => {
    if (!els.eqPopover || els.eqPopover.hidden) return
    if (event.target.closest('.eq-wrap')) return
    setEqPopoverOpen(false)
  })
}

/* ------------------------------------------------------------ MediaSession */

function mediaSessionArtwork(track) {
  const src = track && track.artwork ? String(track.artwork) : ''
  if (!src) return []
  const artwork = [{ src, sizes: '500x500' }]
  return artwork
}

function updateMediaSessionMetadata(track = state.track) {
  if (!('mediaSession' in navigator)) return
  if (!track) {
    try {
      navigator.mediaSession.metadata = null
    } catch {}
    return
  }

  try {
    const MediaMetadataCtor = window.MediaMetadata
    if (!MediaMetadataCtor) return
    navigator.mediaSession.metadata = new MediaMetadataCtor({
      title: track.title || 'Без названия',
      artist: track.user || 'SoundCloud',
      album: 'SoundCloud Mod',
      artwork: mediaSessionArtwork(track),
    })
  } catch {}
}

function updateMediaSessionPosition(force = false) {
  if (!('mediaSession' in navigator)) return
  const mediaSession = navigator.mediaSession
  if (typeof mediaSession.setPositionState !== 'function') return

  const now = Date.now()
  if (!force && now - lastMediaPositionUpdate < 1000) return
  lastMediaPositionUpdate = now

  const duration = Math.max(0, Number(state.duration) || 0) / 1000
  if (!state.track || !(duration > 0)) {
    try {
      mediaSession.setPositionState()
    } catch {}
    return
  }

  const position = clamp(trackPositionMs() / 1000, 0, Math.max(0, duration - 0.05))
  try {
    mediaSession.setPositionState({
      duration,
      playbackRate: 1,
      position,
    })
  } catch {}
}

function updateMediaSessionPlaybackState(playing = state.playing) {
  if (!('mediaSession' in navigator)) return
  try {
    navigator.mediaSession.playbackState = state.track ? (playing ? 'playing' : 'paused') : 'none'
  } catch {}
  updateMediaSessionPosition(true)
}

function runMediaAction(action, source = 'ui') {
  const now = Date.now()

  if (source === 'global') {
    if (now - lastGlobalMediaKeyAt < 220) return
    lastGlobalMediaKeyAt = now
  } else if (source === 'session') {
    if (now - lastSessionMediaActionAt < 220) return
    lastSessionMediaActionAt = now
  }

  // Одно нажатие иногда приходит и от globalShortcut, и от Media Session.
  if (
    action === lastMediaActionKey &&
    source !== lastMediaActionSource &&
    now - lastMediaActionAt < 320
  ) {
    return
  }
  lastMediaActionKey = action
  lastMediaActionSource = source
  lastMediaActionAt = now

  if (action === 'playpause' || action === 'toggle') {
    togglePlay()
  } else if (action === 'play') {
    if (!state.playing) togglePlay()
  } else if (action === 'pause') {
    if (state.playing) togglePlay()
  } else if (action === 'next') {
    playNext(false)
  } else if (action === 'previous') {
    playPrev()
  } else if (action === 'stop') {
    if (state.playing) togglePlay()
  }
}

function setupMediaSession() {
  if (!('mediaSession' in navigator)) return
  const mediaSession = navigator.mediaSession
  const bind = (action, handler) => {
    try {
      mediaSession.setActionHandler(action, handler)
    } catch {}
  }

  bind('play', () => runMediaAction('play', 'session'))
  bind('pause', () => runMediaAction('pause', 'session'))
  bind('previoustrack', () => runMediaAction('previous', 'session'))
  bind('nexttrack', () => runMediaAction('next', 'session'))
  bind('seekto', (details) => {
    if (!details || !Number.isFinite(details.seekTime)) return
    seekTo(details.seekTime * 1000)
  })
  bind('seekbackward', (details) => {
    const offset = details && Number.isFinite(details.seekOffset) ? details.seekOffset : 10
    seekTo(trackPositionMs() - offset * 1000)
  })
  bind('seekforward', (details) => {
    const offset = details && Number.isFinite(details.seekOffset) ? details.seekOffset : 10
    seekTo(trackPositionMs() + offset * 1000)
  })

  if (api && typeof api.onMediaKey === 'function') {
    try {
      api.onMediaKey((action) => runMediaAction(action, 'global'))
    } catch {}
  }
}

function primeVisualizer() {
  if (customizer.visualizer === 'off') {
    syncVisualizerLoop()
    return
  }
  if (!isYouTubeTrack(state.track)) primeAudioGraph()
  else resumeAudioContext()
  syncVisualizerLoop()
}

function resetPulseVisuals() {
  vizBass = 0
  for (const target of pulseTargets()) {
    target.style.setProperty('--bass-level', '0')
    target.style.setProperty('--bass-scale', '1')
    target.style.removeProperty('box-shadow')
  }
}

function resetVisualizer() {
  vizBars.forEach((bar) => {
    bar.style.transform = 'scaleY(0.04)'
  })
  vizValues.fill(0)
  if (vizSpectrum.length) vizSpectrum.fill(0)
  resetPulseVisuals()
}

// Анализатор отдаёт одни нули, если поток не разрешает CORS (частая ситуация
// у CDN и у YouTube). Тогда включаем плавный процедурный спектр — он не
// зависит от аудиоданных и гарантированно двигает визуализатор.
function analyserHasSignal(timestamp) {
  if (!audioAnalyser || !audioFreqData || vizBlocked || isYouTubeTrack(state.track)) {
    return false
  }

  audioAnalyser.getByteFrequencyData(audioFreqData)
  let sum = 0
  for (let i = 0; i < audioFreqData.length; i++) sum += audioFreqData[i]

  if (sum > 0) {
    vizZeroSince = 0
    if (vizCorsBlocked) {
      vizCorsBlocked = false
      updateVizStatus()
    }
    return true
  }

  if (!vizZeroSince) vizZeroSince = timestamp
  if (!vizCorsBlocked && timestamp - vizZeroSince >= VIZ_ZERO_GRACE) {
    vizCorsBlocked = true
    updateVizStatus()
  }
  return false
}

function proceduralSpectrum(timestamp) {
  const t = timestamp / 1000
  const kick = 0.5 + 0.5 * Math.sin(t * 7.1)
  const sway = 0.5 + 0.5 * Math.sin(t * 3.55 + 1.2)
  const count = vizSpectrum.length

  for (let i = 0; i < count; i++) {
    const x = count === 1 ? 0 : i / (count - 1)
    const low = Math.exp(-x * 7.4) * (0.46 + 0.5 * kick)
    const mid = Math.exp(-((x - 0.36) ** 2) * 10.5) * (0.24 + 0.18 * sway)
    const high =
      Math.exp(-((x - 0.8) ** 2) * 24) *
      (0.08 + 0.07 * (0.5 + 0.5 * Math.sin(t * 9.2 + x * 20)))
    const ripple = 0.03 * Math.sin(t * 12 + i * 0.85)
    vizSpectrum[i] = clamp(low * 0.95 + mid + high + ripple, 0.02, 1)
  }
}

function sampleAnalyserSpectrum() {
  const count = vizSpectrum.length
  if (!count || !audioFreqData) return
  const usable = Math.max(8, Math.floor(audioFreqData.length * 0.72))

  for (let i = 0; i < count; i++) {
    const from = Math.floor(Math.pow(i / count, 1.65) * usable)
    const to = Math.max(from + 1, Math.floor(Math.pow((i + 1) / count, 1.65) * usable))
    let sum = 0
    for (let j = from; j < to && j < audioFreqData.length; j++) sum += audioFreqData[j]
    const value = sum / Math.max(1, to - from) / 255
    vizSpectrum[i] = Math.pow(value, 0.9)
  }
}

function smoothSpectrum() {
  const count = vizBars.length
  if (!count) return

  for (let i = 0; i < count; i++) {
    const target = 0.03 + (vizSpectrum[i] || 0) * 0.97
    const previous = vizValues[i] || 0
    vizValues[i] = previous + (target - previous) * 0.36
  }

  const bassBars = Math.min(5, count)
  let sum = 0
  for (let i = 0; i < bassBars; i++) sum += vizSpectrum[i] || 0
  const bass = clamp(sum / Math.max(1, bassBars), 0, 1)
  vizBass += (bass - vizBass) * 0.32
}

function paintVisualizerBars() {
  for (let i = 0; i < vizBars.length; i++) {
    vizBars[i].style.transform = `scaleY(${Math.max(0.04, vizValues[i] || 0).toFixed(3)})`
  }
}

function paintVisualizerPulse() {
  const level = vizBass.toFixed(3)
  const scale = (1 + vizBass * 0.12).toFixed(3)
  for (const target of pulseTargets()) {
    target.style.setProperty('--bass-level', level)
    target.style.setProperty('--bass-scale', scale)
  }
}

function visualizerPlaying() {
  if (!state.track) return false
  if (isYouTubeTrack(state.track)) {
    return Boolean(ytPlayer.playing) && !ytPlayer.ended && !ytPlayer.failed
  }
  return !audio.paused && !audio.ended
}

function visualizerActive() {
  return (
    customizer.visualizer !== 'off' &&
    !state.settings.reduceMotion &&
    !document.hidden &&
    visualizerPlaying()
  )
}

function visualizerFrame(timestamp) {
  vizRaf = 0
  if (!visualizerActive()) {
    resetVisualizer()
    return
  }

  if (timestamp - vizLastFrame < VIZ_FRAME_INTERVAL) {
    vizRaf = requestAnimationFrame(visualizerFrame)
    return
  }
  vizLastFrame = timestamp

  if (analyserHasSignal(timestamp)) sampleAnalyserSpectrum()
  else proceduralSpectrum(timestamp)
  smoothSpectrum()

  if (customizer.visualizer === 'bars') paintVisualizerBars()
  else paintVisualizerPulse()

  vizRaf = requestAnimationFrame(visualizerFrame)
}

// При выключенном визуализаторе rAF-цикл не запускается вовсе, а при
// скрытом окне / reduced motion — останавливается и сбрасывает полосы.
function syncVisualizerLoop() {
  if (visualizerActive()) {
    if (!vizRaf) {
      vizLastFrame = 0
      vizRaf = requestAnimationFrame(visualizerFrame)
    }
  } else {
    if (vizRaf) cancelAnimationFrame(vizRaf)
    vizRaf = 0
    resetVisualizer()
  }
}

function syncVisualizerMode() {
  if (customizer.visualizer !== 'off' && state.track && !isYouTubeTrack(state.track)) {
    ensureAudioGraph()
  }

  if (customizer.visualizer !== 'bars') {
    vizBars.forEach((bar) => {
      bar.style.transform = 'scaleY(0.04)'
    })
    vizValues.fill(0)
  }
  if (customizer.visualizer !== 'pulse') resetPulseVisuals()

  syncVisualizerLoop()
  updateVizStatus()
}

function updateVizStatus() {
  if (!els.vizStatus) return
  if (customizer.visualizer === 'off') {
    els.vizStatus.hidden = true
    return
  }

  els.vizStatus.hidden = false
  if (state.settings.reduceMotion) {
    els.vizStatus.textContent = 'Анимация отключена настройкой «Меньше анимаций».'
  } else if (!state.track) {
    els.vizStatus.textContent = 'Включи трек, чтобы визуализатор начал работать.'
  } else if (!visualizerPlaying()) {
    els.vizStatus.textContent = 'Визуализатор включится при воспроизведении.'
  } else if (vizBlocked) {
    els.vizStatus.textContent =
      'AudioContext недоступен — включён плавный процедурный визуализатор.'
  } else if (vizCorsBlocked) {
    els.vizStatus.textContent =
      'Поток не отдаёт аудиоданные (CORS) — включён плавный процедурный визуализатор.'
  } else if (isYouTubeTrack(state.track)) {
    els.vizStatus.textContent =
      'YouTube не отдаёт частоты — включён плавный процедурный визуализатор.'
  } else {
    els.vizStatus.textContent =
      customizer.visualizer === 'bars' ? 'Эквалайзер активен.' : 'Пульсация басов активна.'
  }
}

function clearStreamWatchdog() {
  if (!streamWatchdog) return
  clearTimeout(streamWatchdog)
  streamWatchdog = 0
}

function destroyHlsStream() {
  if (!hls) return
  try {
    hls.destroy()
  } catch {}
  hls = null
}

function resetAudioSource() {
  try {
    audio.pause()
  } catch {}
  audio.removeAttribute('src')
  try {
    audio.load()
  } catch {}
  lastStreamUrl = ''
}

function armStreamWatchdog(token) {
  clearStreamWatchdog()
  streamWatchdog = setTimeout(() => {
    streamWatchdog = 0
    if (token !== playToken) return
    if (!audio.paused && audio.readyState >= 2) return
    recoverPlayback(token, 'timeout')
  }, STREAM_LOAD_TIMEOUT)
}

function beginStreamSession(track) {
  clearStreamWatchdog()
  destroyHlsStream()
  streamSession = {
    track,
    token: playToken,
    protocol: '',
    corsRetried: false,
    hlsTried: false,
    freshProgressiveTried: false,
    freshHlsTried: false,
    recovering: false,
    done: false,
  }
  loadStreamAttempt(streamSession, {})
}

async function loadStreamAttempt(session, options) {
  const token = session.token
  if (token !== playToken || session !== streamSession || session.done) return

  session.recovering = true
  clearStreamWatchdog()
  destroyHlsStream()
  resetAudioSource()

  try {
    const stream = await api.stream(session.track.id, options)
    if (token !== playToken || session !== streamSession || session.done) return

    state.duration = stream.duration || session.track.duration || 0
    els.dur.textContent = fmtTime(state.duration)
    session.protocol = stream.protocol === 'hls' ? 'hls' : 'progressive'
    session.recovering = false

    if (session.protocol === 'hls') attachHlsStream(session, stream)
    else attachProgressiveStream(session, stream)
  } catch (err) {
    if (token !== playToken || session !== streamSession || session.done) return
    session.recovering = false

    const message = String((err && err.message) || '')
    if (/Go\+/i.test(message)) {
      failPlayback(session, 'Трек доступен только в SoundCloud Go+')
      return
    }
    if (/заблокирован правообладателем/i.test(message)) {
      failPlayback(session, 'Трек заблокирован правообладателем')
      return
    }
    if (/запретил стриминг/i.test(message)) {
      failPlayback(session, 'Автор запретил стриминг этого трека')
      return
    }
    if (/Нет доступных потоков/i.test(message)) {
      failPlayback(session, 'Для этого трека нет доступного аудиопотока')
      return
    }
    if (/Сессия SoundCloud истекла/i.test(message)) {
      failPlayback(session, 'Сессия SoundCloud истекла — войди в аккаунт заново')
      return
    }

    recoverPlayback(token, 'request')
  }
}

function attachProgressiveStream(session, stream) {
  lastStreamUrl = stream.url
  if (vizCorsBlocked) {
    audio.crossOrigin = null
    audio.removeAttribute('crossorigin')
  } else {
    audio.crossOrigin = 'anonymous'
  }
  audio.src = stream.url
  syncEqualizerAudio()
  armStreamWatchdog(session.token)
  audio.play().catch((err) => {
    if (!err || err.name === 'AbortError') return
    if (session.token !== playToken || session !== streamSession) return
    recoverPlayback(session.token, 'play')
  })
}

function attachHlsStream(session, stream) {
  const Hls = window.Hls
  if (!Hls || !Hls.isSupported()) throw new Error('HLS-поток не поддерживается')

  audio.crossOrigin = 'anonymous'
  const instance = new Hls({ enableWorker: true })
  hls = instance

  instance.on(Hls.Events.ERROR, (_event, data) => {
    if (session.token !== playToken || session !== streamSession) return
    if (!data || !data.fatal) return
    recoverPlayback(session.token, 'hls')
  })

  instance.on(Hls.Events.MANIFEST_PARSED, () => {
    if (session.token !== playToken || session !== streamSession) return
    audio.play().catch((err) => {
      if (!err || err.name === 'AbortError') return
      recoverPlayback(session.token, 'play')
    })
  })

  instance.loadSource(stream.url)
  instance.attachMedia(audio)
  syncEqualizerAudio()
  armStreamWatchdog(session.token)
}

function failPlayback(session, message) {
  session.done = true
  if (streamSession === session) streamSession = null
  clearStreamWatchdog()
  destroyHlsStream()
  resetAudioSource()
  state.playing = false
  els.play.innerHTML = ICON.play
  markRows()
  syncRpc()
  showToast(message || 'Не удалось запустить трек. Попробуй другой или повтори позже.')
}

function recoverPlayback(token, reason) {
  if (token !== playToken) return
  const session = streamSession
  if (!session || session.done || session.recovering) return

  session.recovering = true
  clearStreamWatchdog()

  // Иногда поток ломается только из-за CORS — пробуем тот же URL без crossorigin.
  if (
    (reason === 'media' || reason === 'play') &&
    session.protocol === 'progressive' &&
    lastStreamUrl &&
    !session.corsRetried
  ) {
    session.corsRetried = true
    vizCorsBlocked = true
    audio.crossOrigin = null
    audio.removeAttribute('crossorigin')
    audio.src = lastStreamUrl
    audio.load()
    armStreamWatchdog(token)
    audio.play().catch((err) => {
      if (!err || err.name === 'AbortError') return
      recoverPlayback(token, 'play')
    })
    session.recovering = false
    updateVizStatus()
    return
  }

  let next = null
  if (session.protocol !== 'hls' && !session.hlsTried) {
    session.hlsTried = true
    next = { protocol: 'hls' }
  } else if (!session.freshProgressiveTried) {
    session.freshProgressiveTried = true
    next = { protocol: 'progressive' }
  } else if (!session.freshHlsTried) {
    session.freshHlsTried = true
    next = { protocol: 'hls' }
  }

  if (!next) {
    failPlayback(session)
    return
  }

  session.recovering = false
  loadStreamAttempt(session, next)
}

/* ------------------------------------------------------ YouTube-плеер */

async function ensureYouTubeFrame() {
  if (ytPlayer.bridgeUrl) return true
  if (ytPlayer.bridgePromise) return ytPlayer.bridgePromise

  ytPlayer.bridgePromise = (async () => {
    try {
      const bridge = await api.youtubeBridge()
      if (!bridge || !bridge.url) throw new Error('локальный плеер не запустился')
      ytPlayer.bridgeUrl = bridge.url
      try {
        ytPlayer.token = new URL(bridge.url).searchParams.get('token') || ''
      } catch {}
      els.ytFrame.src = bridge.url
      return true
    } catch (err) {
      ytPlayer.bridgePromise = null
      showToast('YouTube: ' + ((err && err.message) || 'не удалось запустить плеер'))
      return false
    }
  })()

  return ytPlayer.bridgePromise
}

function ytSend(command) {
  if (!command || !ytPlayer.bridgeUrl) return false
  if (!ytPlayer.bridgeReady) {
    ytPlayer.pending.push(command)
    return false
  }
  const frame = els.ytFrame && els.ytFrame.contentWindow
  if (!frame) {
    ytPlayer.pending.push(command)
    return false
  }
  try {
    frame.postMessage(
      { type: 'yt:command', token: ytPlayer.token, ...command },
      '*',
    )
    return true
  } catch {
    return false
  }
}

function flushYouTubeQueue() {
  if (!ytPlayer.pending.length) return
  const pending = ytPlayer.pending
  ytPlayer.pending = []
  for (const command of pending) ytSend(command)
}

function setPlayingState(playing) {
  state.playing = Boolean(playing)
  els.play.innerHTML = state.playing ? ICON.pause : ICON.play
  markRows()
  syncRpc()
  syncVisualizerLoop()
  updateVizStatus()
  updateMediaSessionPlaybackState(state.playing)
  syncEqualizerAudio()
  if (state.clipOpen) syncClipPlayback(true)
}

async function startYouTubeTrack(track) {
  const token = playToken

  ytPlayer.pending = []
  ytPlayer.videoId = String(track.videoId || '')
  ytPlayer.current = 0
  ytPlayer.duration = Number(track.duration) || 0
  ytPlayer.playing = false
  ytPlayer.ended = false
  ytPlayer.failed = false
  ytPlayer.ready = false

  state.duration = ytPlayer.duration
  els.dur.textContent = fmtTime(state.duration)
  setProgress(0, true)

  if (!ytPlayer.videoId) {
    onYouTubeError(2)
    return
  }

  const ok = await ensureYouTubeFrame()
  if (token !== playToken) return
  if (!ok) {
    onYouTubeError('api')
    return
  }

  const ratio = state.pendingSeek
  state.pendingSeek = null
  const start = ratio != null && state.duration > 0 ? (ratio * state.duration) / 1000 : 0

  ytSend({ action: 'load', videoId: ytPlayer.videoId, start, autoplay: true })

  setTimeout(() => {
    if (token !== playToken || !isYouTubeTrack(state.track)) return
    if (ytPlayer.bridgeReady || ytPlayer.failed) return
    onYouTubeError('api')
  }, 15000)
}

function onYouTubeMessage(event) {
  if (!els.ytFrame || event.source !== els.ytFrame.contentWindow) return
  const data = event.data
  if (!data || typeof data !== 'object' || data.type !== 'yt:event') return
  if (ytPlayer.token && data.token !== ytPlayer.token) return
  onYouTubeEvent(data)
}

function onYouTubeEvent(data) {
  if (!data) return

  if (data.event === 'bridge') return

  if (data.event === 'ready') {
    ytPlayer.bridgeReady = true
    ytPlayer.ready = true
    ytSend({ action: 'volume', volume: Math.round(state.volume * 100) })
    flushYouTubeQueue()
    return
  }

  if (!isYouTubeTrack(state.track)) return
  if (data.videoId && ytPlayer.videoId && String(data.videoId) !== String(ytPlayer.videoId)) {
    return
  }

  if (data.event === 'time' || data.event === 'state') {
    if (data.current != null) ytPlayer.current = Math.max(0, Number(data.current) || 0)
    if (data.duration) {
      ytPlayer.duration = Math.max(0, Number(data.duration) || 0)
      state.duration = ytPlayer.duration
      els.dur.textContent = fmtTime(state.duration)
    }

    if (data.event === 'state' && data.state === 0) {
      onYouTubeEnded()
      return
    }

    if (data.state === 1) {
      ytPlayer.ended = false
      ytPlayer.playing = true
      if (!state.playing) setPlayingState(true)
    } else if (data.state === 2 || data.state === 5) {
      ytPlayer.playing = false
      if (state.playing) setPlayingState(false)
    }

    setProgress(ytPlayer.current)
    if (state.lyricsOpen) syncLyricsTime(ytPlayer.current)
    updateMediaSessionPosition()
    return
  }

  if (data.event === 'error') onYouTubeError(data.errorCode)
}

function onYouTubeEnded() {
  if (ytPlayer.ended) return
  ytPlayer.ended = true
  ytPlayer.playing = false
  setPlayingState(false)

  if (state.settings.repeat) {
    ytPlayer.ended = false
    ytSend({ action: 'seek', seconds: 0 })
    ytSend({ action: 'play' })
  } else if (state.settings.autoplayNext) {
    playNext(true)
  }
}

function onYouTubeError(code) {
  if (ytPlayer.failed) return
  ytPlayer.failed = true
  ytPlayer.playing = false

  const value = String(code)
  let message = 'YouTube: не удалось воспроизвести видео.'
  if (value === '2') message = 'YouTube: некорректная ссылка на видео.'
  else if (value === '5') message = 'YouTube: ошибка HTML5-плеера.'
  else if (value === '100') message = 'YouTube: видео удалено или приватное.'
  else if (value === '101' || value === '150') {
    message = 'YouTube: это видео запрещено встраивать. Выберите другой результат.'
  } else if (value === 'api') {
    message = 'YouTube: не удалось загрузить IFrame API. Проверьте сеть.'
  } else if (value === '-1') {
    message = 'YouTube: локальный плеер вернул ошибку.'
  }

  setPlayingState(false)
  showToast(message)
}

/* --------------------------------------------------------------- видеоклип */

function getClipCache() {
  if (!clipCacheStore) clipCacheStore = readJsonStorage(CLIP_CACHE_KEY, {})
  return clipCacheStore
}

function clipQueryForTrack(track) {
  if (!track) return ''
  const artist = String(track.user || '').trim()
  const title = String(track.title || '').trim()
  const titled = /\S\s+[–—-]\s+\S/.test(title)
  if (titled) return `${title} official video`
  return `${artist}${artist && title ? ' - ' : ''}${title} official video`.trim()
}

function clipCandidateFromTrack(track) {
  return {
    videoId: String((track && track.videoId) || ''),
    title: String((track && track.title) || ''),
    user: String((track && track.user) || ''),
  }
}

function clipCandidatesFromResult(result) {
  const tracks = (result && Array.isArray(result.tracks) && result.tracks) || []
  const seen = new Set()
  const candidates = []

  for (const track of tracks) {
    const videoId = String((track && track.videoId) || '').trim()
    if (!videoId || seen.has(videoId)) continue
    seen.add(videoId)
    candidates.push({
      videoId,
      title: String((track && track.title) || ''),
      user: String((track && track.user) || ''),
    })
    if (candidates.length >= 12) break
  }

  return candidates
}

function readCachedClip(track) {
  if (!track) return null
  const entry = getClipCache()[String(track.id)]
  if (!entry || !entry.videoId) return null

  const candidates = Array.isArray(entry.candidates)
    ? entry.candidates
        .map((candidate) => ({
          videoId: String((candidate && candidate.videoId) || ''),
          title: String((candidate && candidate.title) || ''),
          user: String((candidate && candidate.user) || ''),
        }))
        .filter((candidate) => candidate.videoId)
    : []

  if (!candidates.some((candidate) => candidate.videoId === String(entry.videoId))) {
    candidates.unshift({
      videoId: String(entry.videoId),
      title: String(entry.title || ''),
      user: String(entry.author || ''),
    })
  }

  const index = Math.max(
    0,
    candidates.findIndex((candidate) => candidate.videoId === String(entry.videoId)),
  )

  return {
    videoId: String(entry.videoId),
    title: String(entry.title || ''),
    author: String(entry.author || ''),
    query: String(entry.query || ''),
    candidates,
    index,
    searched: Boolean(entry.searched),
  }
}

function cacheCurrentClip() {
  const track = state.track
  const clip = state.clip
  if (!track || !clip.videoId) return
  if (clip.trackId !== String(track.id)) return

  const store = getClipCache()
  store[String(track.id)] = {
    videoId: clip.videoId,
    title: clip.title,
    author: clip.author,
    query: clip.query,
    candidates: clip.candidates.slice(0, 12),
    searched: Boolean(clip.searched),
    at: Date.now(),
  }

  const keys = Object.keys(store)
  if (keys.length > 120) {
    keys
      .sort((a, b) => (Number(store[a].at) || 0) - (Number(store[b].at) || 0))
      .slice(0, keys.length - 120)
      .forEach((key) => delete store[key])
  }

  writeJsonStorage(CLIP_CACHE_KEY, store)
}

function clearCachedClip(track) {
  if (!track) return
  const store = getClipCache()
  if (!Object.prototype.hasOwnProperty.call(store, String(track.id))) return
  delete store[String(track.id)]
  writeJsonStorage(CLIP_CACHE_KEY, store)
}

function setClipButtonState(open) {
  if (!els.clipBtn) return
  els.clipBtn.classList.toggle('active', Boolean(open))
  els.clipBtn.setAttribute('aria-pressed', open ? 'true' : 'false')
  els.clipBtn.title = open ? 'Скрыть видеоклип' : 'Видеоклип'
}

function updateClipHeader(track) {
  if (!els.clipView) return

  if (!track) {
    els.clipTrackTitle.textContent = ''
    els.clipTrackArtist.textContent = ''
    setLyricsImage(els.clipBg, '')
    setLyricsImage(els.clipCoverImg, '')
    els.clipSource.hidden = true
    return
  }

  els.clipTrackTitle.textContent = track.title || 'Без названия'
  els.clipTrackArtist.textContent = track.user || 'Неизвестный автор'
  setLyricsImage(els.clipBg, track.artwork || '')
  setLyricsImage(els.clipCoverImg, track.artwork || '')

  const clip = state.clip
  if (clip.videoId) {
    els.clipSource.hidden = false
    els.clipSource.textContent = 'YouTube'
    els.clipSource.title = clip.title || 'Видеоклип'
  } else {
    els.clipSource.hidden = true
  }
}

function updateClipUi() {
  if (!els.clipView) return
  const clip = state.clip
  const loading = clip.status === 'searching' || clip.status === 'loading'
  const failed = clip.status === 'error'

  els.clipPlaceholder.hidden = !loading
  els.clipLoadingText.textContent =
    clip.status === 'searching' ? 'Ищу видеоклип…' : 'Загружаю видео…'
  els.clipError.hidden = !failed
  if (failed) els.clipErrorText.textContent = clip.error || 'Не удалось открыть клип.'
  els.clipView.setAttribute('aria-busy', loading ? 'true' : 'false')

  if (clip.videoId) {
    els.clipSource.hidden = false
    els.clipSource.textContent = 'YouTube'
    els.clipSource.title = clip.title || 'Видеоклип'
  } else {
    els.clipSource.hidden = true
  }

  updateClipPlayOverlay()
}

function updateClipPlayOverlay() {
  if (!els.clipFrameWrap) return
  const ready = Boolean(state.clip.videoId) && state.clip.status === 'ready'
  const paused = ready && !trackIsPlaying()
  els.clipFrameWrap.classList.toggle('paused', paused)
}

function updateClipSubtitle(force = false) {
  if (!els.clipSubtitle) return
  const lyrics = state.lyrics
  const show =
    state.clipOpen &&
    lyrics.status === 'ready' &&
    lyrics.synced &&
    lyrics.lines.length > 0

  if (!show) {
    if (!els.clipSubtitle.hidden) els.clipSubtitle.hidden = true
    if (els.clipSubtitle.textContent) els.clipSubtitle.textContent = ''
    lastClipLyric = ''
    return
  }

  const index = findActiveLyricsIndex(trackPositionMs())
  const text = index >= 0 ? String((lyrics.lines[index] && lyrics.lines[index].text) || '').trim() : ''
  if (!force && text === lastClipLyric) return
  lastClipLyric = text
  els.clipSubtitle.textContent = text
  els.clipSubtitle.hidden = !text
}

function ensureClipLyrics(track) {
  if (!track) return
  const id = String(track.id)
  if (state.lyrics.trackId !== id || state.lyrics.status === 'idle') {
    loadLyrics(track)
  }
}

function currentClipCandidate() {
  const clip = state.clip
  const candidate = clip.candidates[clip.index]
  if (candidate && candidate.videoId) return candidate
  if (clip.videoId) {
    return { videoId: clip.videoId, title: clip.title, user: clip.author }
  }
  return null
}

function destroyClipPlayer() {
  if (clipPlayer.loadTimer) {
    clearTimeout(clipPlayer.loadTimer)
    clipPlayer.loadTimer = 0
  }

  const frame = els.clipFrame
  els.clipFrame = null
  clipPlayer.ready = false
  clipPlayer.pending = []
  clipPlayer.videoId = ''
  clipPlayer.time = 0
  clipPlayer.duration = 0
  clipPlayer.playing = false
  clipPlayer.state = -1
  clipPlayer.muted = true
  clipPlayer.lastSeekAt = 0

  if (frame) {
    try {
      frame.src = 'about:blank'
    } catch {}
    frame.remove()
  }
}

async function mountClipPlayer() {
  if (!state.clipOpen || document.hidden) return false
  if (els.clipFrame) return true

  const ok = await ensureYouTubeFrame()
  if (!ok || !state.clipOpen || document.hidden) return false

  const separator = ytPlayer.bridgeUrl.includes('?') ? '&' : '?'
  const frame = document.createElement('iframe')
  frame.id = 'clipFrame'
  frame.className = 'clip-frame'
  frame.title = 'Видеоклип'
  frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'
  frame.referrerPolicy = 'strict-origin-when-cross-origin'
  frame.src = ytPlayer.bridgeUrl + separator + 'mute=1'

  els.clipFrame = frame
  clipPlayer.ready = false
  clipPlayer.pending = []
  els.clipFrameWrap.insertBefore(frame, els.clipFrameWrap.firstChild)
  return true
}

function clipSend(command) {
  if (!command || !state.clipOpen || !els.clipFrame) return false
  if (!clipPlayer.ready) {
    clipPlayer.pending.push(command)
    return false
  }

  const target = els.clipFrame.contentWindow
  if (!target) {
    clipPlayer.pending.push(command)
    return false
  }

  try {
    target.postMessage(
      { type: 'yt:command', token: ytPlayer.token, ...command },
      '*',
    )
    return true
  } catch {
    return false
  }
}

function flushClipQueue() {
  if (!clipPlayer.pending.length) return
  const pending = clipPlayer.pending
  clipPlayer.pending = []
  for (const command of pending) clipSend(command)
}

function clipMainBuffering() {
  if (isYouTubeTrack(state.track)) return false
  return audio.seeking || audio.readyState < 2
}

function syncClipPlayback(force = false) {
  updateClipPlayOverlay()
  updateClipSubtitle()
  if (!state.clipOpen || !clipPlayer.ready || !state.clip.videoId || document.hidden) return

  const playing = trackIsPlaying() && !clipMainBuffering()
  if (playing !== clipPlayer.playing) {
    clipPlayer.playing = playing
    clipSend({ action: playing ? 'play' : 'pause' })
  }

  if (clipPlayer.duration > 0) {
    const target = trackPositionMs() / 1000
    const drift = Math.abs((clipPlayer.time || 0) - target)
    const now = Date.now()
    if (drift > 1.2 && (force || now - clipPlayer.lastSeekAt > 1500)) {
      clipPlayer.lastSeekAt = now
      clipPlayer.time = target
      clipSend({ action: 'seek', seconds: target })
    }
  }
}

async function playClipCandidate(candidate) {
  if (!candidate || !candidate.videoId) {
    showClipError('Не удалось выбрать видео для этого трека.')
    return
  }

  const token = clipLoadToken
  const clip = state.clip
  clip.videoId = String(candidate.videoId)
  clip.title = String(candidate.title || '')
  clip.author = String(candidate.user || '')
  clip.status = 'loading'
  clip.error = ''

  updateClipHeader(state.track)
  updateClipUi()

  if (!state.clipOpen || document.hidden) return

  const mounted = await mountClipPlayer()
  if (!mounted || token !== clipLoadToken || !state.clipOpen || document.hidden) return

  clipPlayer.videoId = clip.videoId
  clipPlayer.time = trackPositionMs() / 1000
  clipPlayer.duration = 0
  clipPlayer.playing = trackIsPlaying()
  clipPlayer.state = -1
  clipPlayer.lastSeekAt = 0

  clipSend({ action: 'mute' })
  clipSend({
    action: 'load',
    videoId: clip.videoId,
    start: clipPlayer.time,
    autoplay: clipPlayer.playing,
  })
  if (!clipPlayer.playing) clipSend({ action: 'pause' })

  if (clipPlayer.loadTimer) clearTimeout(clipPlayer.loadTimer)
  clipPlayer.loadTimer = setTimeout(() => {
    if (!state.clipOpen || state.clip.status !== 'loading') return
    if (clipPlayer.videoId !== clip.videoId) return
    showClipError('YouTube не загрузил видео. Попробуй ещё раз.')
  }, 20000)
}

async function activateClipForTrack(track) {
  if (!track) return

  const token = ++clipLoadToken
  const clip = state.clip
  const cached = readCachedClip(track)
  clip.searched = false

  updateClipHeader(track)
  ensureClipLyrics(track)

  if (isYouTubeTrack(track) && track.videoId) {
    const direct = clipCandidateFromTrack(track)
    const extra = cached
      ? cached.candidates.filter((candidate) => candidate.videoId !== direct.videoId)
      : []
    clip.query = clipQueryForTrack(track)
    clip.candidates = [direct, ...extra].filter((candidate) => candidate.videoId)
    clip.index = 0
    clip.searched = Boolean(cached && cached.searched)
    await playClipCandidate(direct)
    return
  }

  if (cached && cached.videoId) {
    clip.query = cached.query || clipQueryForTrack(track)
    clip.candidates = cached.candidates
    clip.index = cached.index
    clip.searched = cached.searched
    await playClipCandidate(clip.candidates[clip.index])
    return
  }

  clip.status = 'searching'
  clip.error = ''
  clip.videoId = ''
  clip.title = ''
  clip.author = ''
  clip.query = clipQueryForTrack(track)
  clip.candidates = []
  clip.index = 0
  updateClipUi()
  updateClipHeader(track)

  try {
    const result = await api.youtubeSearch(clip.query)
    if (token !== clipLoadToken) return
    const candidates = clipCandidatesFromResult(result)
    if (!candidates.length) {
      const message =
        (result && result.error) ||
        'YouTube не нашёл видео по этому треку. Попробуй ещё раз позже.'
      showClipError(message)
      return
    }

    clip.candidates = candidates
    clip.index = 0
    clip.searched = true
    await playClipCandidate(candidates[0])
  } catch (err) {
    if (token !== clipLoadToken) return
    showClipError(errorText(err, 'Не удалось найти видеоклип.'))
  }
}

async function tryNextClipCandidate() {
  if (clipPlayer.fallbackBusy) return true
  clipPlayer.fallbackBusy = true

  try {
    const clip = state.clip
    const trackId = String((state.track && state.track.id) || '')
    if (clip.index + 1 < clip.candidates.length) {
      clip.index += 1
      await playClipCandidate(clip.candidates[clip.index])
      return true
    }

    if (!clip.searched && state.track) {
      const query = clip.query || clipQueryForTrack(state.track)
      const result = await api.youtubeSearch(query)
      if (
        state.clip !== clip ||
        String((state.track && state.track.id) || '') !== trackId
      ) {
        return false
      }
      const existing = new Set(clip.candidates.map((candidate) => candidate.videoId))
      const extra = clipCandidatesFromResult(result).filter(
        (candidate) => !existing.has(candidate.videoId),
      )
      clip.searched = true
      if (extra.length) {
        clip.candidates.push(...extra)
        clip.index = clip.candidates.length - extra.length
        await playClipCandidate(clip.candidates[clip.index])
        return true
      }
    }

    return false
  } catch {
    return false
  } finally {
    clipPlayer.fallbackBusy = false
  }
}

function showClipError(message) {
  if (clipPlayer.loadTimer) {
    clearTimeout(clipPlayer.loadTimer)
    clipPlayer.loadTimer = 0
  }
  state.clip.status = 'error'
  state.clip.error = String(message || 'Не удалось открыть видеоклип.')
  clipPlayer.pending = []
  updateClipUi()
  updateClipHeader(state.track)
  updateClipPlayOverlay()
}

async function onClipEmbedError(code) {
  const value = String(code)
  const recoverable =
    value === '101' || value === '150' || value === '100' || value === '2' || value === '5'

  if (recoverable) {
    const switched = await tryNextClipCandidate()
    if (switched) return
  }

  let message = 'YouTube не смог воспроизвести этот клип.'
  if (value === '101' || value === '150') {
    message = 'Это видео запрещено встраивать, а другие результаты не подошли.'
  } else if (value === '100') {
    message = 'Видео удалено или доступно только на YouTube.'
  } else if (value === 'api') {
    message = 'Не удалось загрузить YouTube-плеер. Проверь подключение к интернету.'
  } else if (value === '-1') {
    message = 'YouTube-плеер вернул ошибку.'
  }
  showClipError(message)
}

function updateClipFullscreenButton() {
  if (!els.clipFullscreen) return
  const active = Boolean(
    document.fullscreenElement && els.clipStage.contains(document.fullscreenElement),
  )
  els.clipFullscreen.classList.toggle('active', active)
  const label = active ? 'Выйти из полноэкранного режима' : 'На весь экран'
  els.clipFullscreen.title = label
  els.clipFullscreen.setAttribute('aria-label', label)
}

async function toggleClipFullscreen() {
  if (!els.clipStage) return
  if (document.fullscreenElement) {
    try {
      await document.exitFullscreen()
    } catch {}
    return
  }
  try {
    await els.clipStage.requestFullscreen()
  } catch {
    showToast('Не удалось открыть полноэкранный режим')
  }
}

function onClipPlayerEvent(data) {
  if (data.event === 'bridge') return

  if (data.event === 'ready') {
    clipPlayer.ready = true
    clipSend({ action: 'mute' })
    flushClipQueue()
    syncClipPlayback(true)
    return
  }

  if (data.event === 'error') {
    const errorVideoId = String(data.videoId || '')
    if (clipPlayer.videoId && errorVideoId && errorVideoId !== clipPlayer.videoId) return
    onClipEmbedError(data.errorCode)
    return
  }

  if (!state.clipOpen || !els.clipFrame) return
  const eventVideoId = String(data.videoId || '')
  if (state.clip.videoId && eventVideoId !== String(state.clip.videoId)) return

  if (data.current != null) clipPlayer.time = Math.max(0, Number(data.current) || 0) / 1000
  if (data.duration != null) clipPlayer.duration = Math.max(0, Number(data.duration) || 0) / 1000
  if (data.state != null) clipPlayer.state = Number(data.state)
  if (data.muted != null) clipPlayer.muted = Boolean(data.muted)

  if (data.event === 'time' || data.event === 'state') {
    const videoState = data.state == null ? -1 : Number(data.state)
    if (state.clip.status === 'loading' && videoState >= 0) {
      if (clipPlayer.loadTimer) {
        clearTimeout(clipPlayer.loadTimer)
        clipPlayer.loadTimer = 0
      }
      state.clip.status = 'ready'
      updateClipUi()
      cacheCurrentClip()
      syncClipPlayback(true)
    }
    updateClipSubtitle()
    updateClipPlayOverlay()
  }
}

function onClipMessage(event) {
  if (!els.clipFrame || event.source !== els.clipFrame.contentWindow) return
  const data = event.data
  if (!data || typeof data !== 'object' || data.type !== 'yt:event') return
  if (ytPlayer.token && data.token !== ytPlayer.token) return
  onClipPlayerEvent(data)
}

function prepareClipForTrack(track) {
  clipLoadToken += 1
  destroyClipPlayer()
  state.clip = {
    trackId: track ? String(track.id) : '',
    status: 'idle',
    videoId: '',
    title: '',
    author: '',
    query: '',
    candidates: [],
    index: 0,
    error: '',
    searched: false,
  }
  if (els.clipBtn) els.clipBtn.disabled = !track
  lastClipLyric = ''
  if (els.clipSubtitle) els.clipSubtitle.hidden = true

  if (!track) {
    if (state.clipOpen) closeClip()
    updateClipHeader(null)
    return
  }

  updateClipHeader(track)
  if (state.clipOpen) activateClipForTrack(track)
}

function openClip() {
  if (!state.track) {
    showToast('Включи трек, чтобы открыть клип')
    return
  }
  if (state.clipOpen) return

  if (state.lyricsOpen) closeLyrics()
  if (state.commentsOpen) closeComments()

  state.clipOpen = true
  state.clipReturnScroll = els.main.scrollTop
  els.main.scrollTop = 0
  els.main.classList.add('clip-open')
  els.clipView.hidden = false
  setClipButtonState(true)
  updateClipHeader(state.track)
  ensureClipLyrics(state.track)
  updateClipUi()
  updateClipSubtitle(true)

  const candidate = currentClipCandidate()
  if (state.clip.trackId === String(state.track.id) && candidate) {
    playClipCandidate(candidate)
  } else {
    activateClipForTrack(state.track)
  }
}

function closeClip() {
  if (!state.clipOpen) return false

  if (
    document.fullscreenElement &&
    els.clipStage &&
    els.clipStage.contains(document.fullscreenElement)
  ) {
    document.exitFullscreen().catch(() => {})
  }

  state.clipOpen = false
  state.clipReturnView = ''
  clipLoadToken += 1
  destroyClipPlayer()
  els.clipView.hidden = true
  els.main.classList.remove('clip-open')
  setClipButtonState(false)
  els.main.scrollTop = state.clipReturnScroll || 0
  if (els.clipSubtitle) {
    els.clipSubtitle.hidden = true
    els.clipSubtitle.textContent = ''
  }
  lastClipLyric = ''
  return true
}

function retryClip() {
  const track = state.track
  if (!track) return
  clearCachedClip(track)
  state.clip.status = 'idle'
  state.clip.error = ''
  activateClipForTrack(track)
}

function resumeClipPlayer() {
  if (!state.clipOpen || document.hidden || state.clip.status === 'error') return
  const candidate = currentClipCandidate()
  if (candidate) playClipCandidate(candidate)
}

async function startTrack(track) {
  ++playToken
  state.track = track
  vizZeroSince = 0
  vizCorsBlocked = false
  if (!isYouTubeTrack(track) && customizer.visualizer !== 'off') primeVisualizer()

  state.duration = track.duration || 0
  state.playing = false
  els.likeBtn.disabled = false
  els.lyricsBtn.disabled = false
  els.clipBtn.disabled = false

  rememberTrack(track)
  renderNowPlaying(track)
  updateAdaptiveAccent(track)
  applyAppearance()
  prepareLyricsForTrack(track)
  prepareClipForTrack(track)
  prepareCommentsForTrack(track)
  buildWave(track)
  markRows()
  syncLikeStatus(track)
  syncRpc()

  destroyHlsStream()
  resetAudioSource()
  els.play.innerHTML = ICON.play

  if (isYouTubeTrack(track)) {
    streamSession = null
    clearStreamWatchdog()
    syncEqualizerAudio()
    await startYouTubeTrack(track)
    return
  }

  ytPlayer.pending = []
  ytPlayer.videoId = ''
  ytPlayer.playing = false
  ytPlayer.ended = false
  ytPlayer.current = 0
  ytSend({ action: 'stop' })

  beginStreamSession(track)
}

function renderNowPlaying(track) {
  els.title.textContent = track.title || 'Без названия'
  els.artist.textContent = track.user || 'Неизвестный автор'

  const artistId = track.userId || ''
  els.artist.dataset.user = artistId ? String(artistId) : ''
  els.artist.classList.toggle('artist-link', Boolean(artistId))
  els.artist.title = artistId ? 'Открыть профиль артиста' : ''

  if (els.trackSource) {
    const source = trackSource(track)
    els.trackSource.hidden = false
    els.trackSource.className = 'source-badge ' + source
    els.trackSource.textContent = source === 'youtube' ? 'YouTube' : 'SoundCloud'
  }

  if (track.artwork) {
    els.coverImg.src = track.artwork
    els.coverImg.hidden = false
    if (els.coverPlaceholder) els.coverPlaceholder.style.display = 'none'
  } else {
    els.coverImg.hidden = true
    els.coverImg.removeAttribute('src')
    if (els.coverPlaceholder) els.coverPlaceholder.style.display = ''
  }

  updateMediaSessionMetadata(track)
  updateMediaSessionPlaybackState(false)
}

function togglePlay() {
  if (!state.track) {
    if (state.queue.length) playIndex(0)
    return
  }

  if (isYouTubeTrack(state.track)) {
    if (ytPlayer.failed) {
      startTrack(state.track)
      return
    }
    if (ytPlayer.playing) {
      ytPlayer.playing = false
      setPlayingState(false)
      ytSend({ action: 'pause' })
      return
    }
    if (ytPlayer.ended) {
      ytPlayer.ended = false
      ytSend({ action: 'seek', seconds: 0 })
    }
    ytPlayer.playing = true
    setPlayingState(true)
    ytSend({ action: 'play' })
    return
  }

  if (audio.paused) {
    if (!streamSession && !lastStreamUrl && state.track) {
      startTrack(state.track)
      return
    }
    if (customizer.visualizer !== 'off') primeVisualizer()
    audio.play().catch(onPlayError)
  } else {
    audio.pause()
  }
}

function playNext(auto) {
  if (!state.queue.length) return
  if (state.qi + 1 < state.queue.length) return playIndex(state.qi + 1)
  if (state.settings.repeat || !auto) return playIndex(0)
  els.play.innerHTML = ICON.play
}

function playPrev() {
  if (!state.queue.length) return

  if (isYouTubeTrack(state.track)) {
    if (ytPlayer.current > 3000) {
      ytPlayer.current = 0
      ytPlayer.ended = false
      ytSend({ action: 'seek', seconds: 0 })
      setProgress(0, true)
      syncRpc()
      return
    }
    playIndex(state.qi > 0 ? state.qi - 1 : state.queue.length - 1)
    return
  }

  if (audio.currentTime > 3) {
    audio.currentTime = 0
    setProgress(0, true)
    syncRpc()
    return
  }
  playIndex(state.qi > 0 ? state.qi - 1 : state.queue.length - 1)
}

function seekTo(ms) {
  const duration = state.duration || 0
  const target = clamp(ms, 0, duration || ms)

  if (isYouTubeTrack(state.track)) {
    ytPlayer.current = target
    ytPlayer.ended = false
    ytSend({ action: 'seek', seconds: target / 1000 })
    setProgress(target, true)
    syncRpc()
    syncLyricsTime(target)
    updateMediaSessionPosition(true)
    if (state.clipOpen) syncClipPlayback(true)
    return
  }

  if (audio.readyState > 0) {
    try {
      audio.currentTime = target / 1000
    } catch {}
  }
  setProgress(target, true)
  syncRpc()
  syncLyricsTime(target)
  updateMediaSessionPosition(true)
  if (state.clipOpen) syncClipPlayback(true)
}

/* ---------------------------------------------------------------- лирика */

function getLyricsLocalCache() {
  if (!lyricsLocalCache) lyricsLocalCache = readJsonStorage(LYRICS_CACHE_KEY, {})
  return lyricsLocalCache
}

function lyricsDurationMatches(data, durationMs) {
  const wanted = Math.round((Number(durationMs) || 0) / 1000)
  const actual = Number(data && data.duration) || 0
  if (!wanted || !actual) return true
  return Math.abs(wanted - actual) <= 5
}

function readCachedLyrics(id, durationMs) {
  if (!id) return null
  const entry = getLyricsLocalCache()[String(id)]
  if (!entry || (!entry.syncedLyrics && !entry.plainLyrics)) return null
  const data = {
    found: true,
    source: entry.source || 'LRCLIB',
    trackName: entry.trackName || '',
    artistName: entry.artistName || '',
    duration: Number(entry.duration) || 0,
    instrumental: Boolean(entry.instrumental),
    syncedLyrics: String(entry.syncedLyrics || ''),
    plainLyrics: String(entry.plainLyrics || ''),
  }
  return lyricsDurationMatches(data, durationMs) ? data : null
}

function persistCachedLyrics(id, data, track) {
  if (!id || !data || (!data.syncedLyrics && !data.plainLyrics)) return

  const store = getLyricsLocalCache()
  store[String(id)] = {
    at: Date.now(),
    trackName: data.trackName || (track && track.title) || '',
    artistName: data.artistName || (track && track.user) || '',
    duration: Number(data.duration) || 0,
    source: data.source || 'LRCLIB',
    instrumental: Boolean(data.instrumental),
    syncedLyrics: String(data.syncedLyrics || ''),
    plainLyrics: String(data.plainLyrics || ''),
  }

  let entries = Object.entries(store).sort((a, b) => (b[1].at || 0) - (a[1].at || 0))
  entries = entries.slice(0, 60)
  let payload = Object.fromEntries(entries)
  let raw = JSON.stringify(payload)

  while (raw.length > 1400000 && entries.length > 1) {
    entries.pop()
    payload = Object.fromEntries(entries)
    raw = JSON.stringify(payload)
  }

  if (!writeJsonStorage(LYRICS_CACHE_KEY, payload)) {
    // Если место закончилось, сначала жертвуем старым кэшем, но не ручным текстом.
    lyricsLocalCache = { [String(id)]: store[String(id)] }
    writeJsonStorage(LYRICS_CACHE_KEY, lyricsLocalCache)
  } else {
    lyricsLocalCache = payload
  }
}

function getManualLyricsStore() {
  if (!manualLyricsStore) manualLyricsStore = readJsonStorage(LYRICS_MANUAL_KEY, {})
  return manualLyricsStore
}

function readManualLyrics(id) {
  if (!id) return null
  const entry = getManualLyricsStore()[String(id)]
  const text = String((entry && entry.text) || '').trim()
  return text ? { text, at: Number(entry.at) || 0 } : null
}

function writeManualLyrics(id, text, track) {
  if (!id) return false
  const store = getManualLyricsStore()
  const key = String(id)
  const value = String(text || '').trim()

  if (!value) {
    delete store[key]
  } else {
    store[key] = {
      at: Date.now(),
      text: value,
      title: (track && track.title) || '',
      artist: (track && track.user) || '',
    }
  }

  let entries = Object.entries(store).sort((a, b) => (b[1].at || 0) - (a[1].at || 0)).slice(0, 40)
  let payload = Object.fromEntries(entries)
  manualLyricsStore = payload

  if (writeJsonStorage(LYRICS_MANUAL_KEY, payload)) return true

  // Освобождаем место за счёт сетевого кэша и пробуем ещё раз.
  lyricsLocalCache = {}
  writeJsonStorage(LYRICS_CACHE_KEY, {})
  return writeJsonStorage(LYRICS_MANUAL_KEY, payload)
}


function readLyricsOffset(id) {
  if (!id) return 0
  const store = readJsonStorage(LYRICS_OFFSET_KEY, {})
  const value = Number(store[String(id)]) || 0
  return clamp(value, -30000, 30000)
}

function writeLyricsOffset(id, offset) {
  if (!id) return
  const store = readJsonStorage(LYRICS_OFFSET_KEY, {})
  const key = String(id)
  const value = clamp(Number(offset) || 0, -30000, 30000)
  if (value === 0) delete store[key]
  else store[key] = value

  const entries = Object.entries(store)
    .sort((a, b) => Math.abs(Number(b[1]) || 0) - Math.abs(Number(a[1]) || 0))
    .slice(0, 200)
  writeJsonStorage(LYRICS_OFFSET_KEY, Object.fromEntries(entries))
}

function rememberLyrics(id, data, track) {
  if (!id || !data || (!data.syncedLyrics && !data.plainLyrics)) return
  lyricsCache.set(id, data)
  while (lyricsCache.size > 80) {
    const oldest = lyricsCache.keys().next().value
    if (!oldest) break
    lyricsCache.delete(oldest)
  }
  persistCachedLyrics(id, data, track)
}

function setLyricsButtonState(open) {
  if (!els.lyricsBtn) return
  els.lyricsBtn.classList.toggle('active', Boolean(open))
  els.lyricsBtn.setAttribute('aria-pressed', open ? 'true' : 'false')
  els.lyricsBtn.title = open ? 'Скрыть текст песни' : 'Текст песни'
}

function prepareLyricsForTrack(track) {
  lyricsToken += 1
  state.lyrics = {
    trackId: track ? String(track.id) : '',
    status: 'idle',
    lines: [],
    synced: false,
    source: '',
    error: '',
    instrumental: false,
    manual: false,
    rawText: '',
    offset: track ? readLyricsOffset(track.id) : 0,
    active: -1,
  }
  lyricsLineEls = []
  els.lyricsBtn.disabled = !track
  if (els.lyricsEditor) els.lyricsEditor.hidden = true

  if (state.lyricsOpen) {
    updateLyricsHeader(track)
    loadLyrics(track)
  }
}

function setLyricsImage(img, src) {
  if (!img) return

  if (!src) {
    img.hidden = true
    img.classList.remove('loaded')
    img.removeAttribute('src')
    delete img.dataset.src
    return
  }

  img.hidden = false
  if (img.dataset.src === src) {
    if (img.complete && img.naturalWidth) img.classList.add('loaded')
    return
  }

  img.dataset.src = src
  img.classList.remove('loaded')
  img.onload = () => img.classList.add('loaded')
  img.onerror = () => {
    img.hidden = true
    img.classList.remove('loaded')
  }
  img.src = src
}

function updateLyricsHeader(track) {
  if (!track) return

  els.lyricsTrackTitle.textContent = track.title || 'Без названия'
  els.lyricsTrackArtist.textContent = track.user || 'Неизвестный автор'

  const artistId = track.userId || ''
  els.lyricsTrackArtist.dataset.user = artistId ? String(artistId) : ''
  els.lyricsTrackArtist.classList.toggle('artist-link', Boolean(artistId))
  els.lyricsTrackArtist.title = artistId ? 'Открыть профиль артиста' : ''

  const artwork = track.artwork || ''
  setLyricsImage(els.lyricsBg, artwork)
  setLyricsImage(els.lyricsCoverImg, artwork)
}

function fracToMs(value) {
  if (!value) return 0
  const number = Number(value) || 0
  if (String(value).length === 1) return number * 100
  if (String(value).length === 2) return number * 10
  return number
}

function parseLrc(raw) {
  const lines = []
  const timeRe = /\[(\d{1,3}):(\d{1,2})(?:[.:](\d{1,3}))?\]/g
  let offset = 0

  for (const source of String(raw || '').split(/\r?\n/)) {
    const row = source.trim()
    if (!row) continue

    const offsetMatch = row.match(/^\[offset:\s*([+-]?\d+)\s*\]/i)
    if (offsetMatch) {
      offset = Number(offsetMatch[1]) || 0
      continue
    }

    const stamps = []
    let match
    timeRe.lastIndex = 0
    while ((match = timeRe.exec(row))) {
      const minutes = Number(match[1]) || 0
      const seconds = Number(match[2]) || 0
      if (seconds > 59) continue
      stamps.push(minutes * 60000 + seconds * 1000 + fracToMs(match[3]))
    }
    if (!stamps.length) continue

    const text = row.replace(timeRe, '').trim()
    if (!text) continue

    for (const stamp of stamps) {
      lines.push({ time: Math.max(0, stamp + offset), text })
    }
  }

  lines.sort((a, b) => a.time - b.time)

  const unique = []
  for (const line of lines) {
    const previous = unique[unique.length - 1]
    if (previous && previous.time === line.time && previous.text === line.text) continue
    unique.push(line)
  }
  return unique
}

function parsePlainLyrics(raw) {
  const lines = []
  for (const source of String(raw || '').split(/\r?\n/)) {
    const text = source.trim()
    if (!text) {
      if (lines.length && !lines[lines.length - 1].gap) {
        lines.push({ text: '', gap: true })
      }
      continue
    }
    lines.push({ text })
  }
  while (lines.length && lines[lines.length - 1].gap) lines.pop()
  return lines
}

function parseLyricsData(data, offsetMs = 0) {
  if (!data) return { lines: [], synced: false }

  const shift = Number(offsetMs) || 0
  const applyOffset = (lines) =>
    shift
      ? lines.map((line) =>
          typeof line.time === 'number'
            ? { ...line, time: Math.max(0, line.time + shift) }
            : line,
        )
      : lines

  const syncedRaw = String(data.syncedLyrics || '').trim()
  if (syncedRaw) {
    const lines = parseLrc(syncedRaw)
    if (lines.length) return { lines: applyOffset(lines), synced: true }
  }

  const plainRaw = String(data.plainLyrics || '').trim()
  if (plainRaw) {
    const lines = parsePlainLyrics(plainRaw)
    if (lines.length) return { lines, synced: false }
  }

  return { lines: [], synced: false }
}

function setLyricsSource() {
  const lyrics = state.lyrics
  if (!els.lyricsSource) return

  if (lyrics.status !== 'ready' || !lyrics.lines.length) {
    els.lyricsSource.hidden = true
    return
  }

  if (lyrics.manual) {
    els.lyricsSource.textContent = lyrics.synced ? 'Вручную · синхронизировано' : 'Вручную'
    els.lyricsSource.hidden = false
    return
  }

  if (lyrics.synced) {
    els.lyricsSource.hidden = true
    return
  }

  els.lyricsSource.textContent = 'Без таймкодов'
  els.lyricsSource.hidden = false
}

function formatLyricsOffset(ms) {
  const value = Number(ms) || 0
  if (!value) return '0,0с'
  const sign = value > 0 ? '+' : '−'
  return sign + (Math.abs(value) / 1000).toFixed(1).replace('.', ',') + 'с'
}

function updateLyricsOffsetUi() {
  const lyrics = state.lyrics
  const visible =
    lyrics.status === 'ready' && lyrics.synced && lyrics.lines.length > 0
  if (els.lyricsOffset) els.lyricsOffset.hidden = !visible
  if (els.lyricsOffsetValue) {
    els.lyricsOffsetValue.textContent = formatLyricsOffset(lyrics.offset)
  }
}

function setLyricsEmptyState() {
  const lyrics = state.lyrics
  const isError = lyrics.status === 'error'

  els.lyricsEmptyTitle.textContent = isError ? 'Не удалось загрузить текст' : 'Текст не найден'
  els.lyricsEmptyText.textContent = isError
    ? lyrics.error || 'Проверь подключение к интернету и попробуй ещё раз.'
    : lyrics.instrumental
      ? 'Похоже, это инструментальный трек — вокала и текста здесь нет. Можно вставить свой текст вручную.'
      : 'В LRCLIB нет подходящего текста для этого трека. Можно вставить его вручную.'
  els.lyricsRetry.hidden = false
  if (els.lyricsManualBtn) els.lyricsManualBtn.hidden = false
}

function renderLyricsLines() {
  const lyrics = state.lyrics
  const fragment = document.createDocumentFragment()
  lyricsLineEls = []
  lyrics.active = -1

  lyrics.lines.forEach((line, index) => {
    if (line.gap) {
      const gap = document.createElement('div')
      gap.className = 'lyrics-gap'
      fragment.appendChild(gap)
      return
    }

    let node
    if (lyrics.synced) {
      node = document.createElement('button')
      node.type = 'button'
      node.className = 'lyrics-line'
      node.dataset.time = String(line.time)
      node.title = 'Перейти к ' + fmtTime(line.time)
      node.addEventListener('click', () => {
        seekTo(line.time)
        setActiveLyricsLine(index, true, true)
        node.blur()
      })
      lyricsLineEls.push(node)
    } else {
      node = document.createElement('div')
      node.className = 'lyrics-line plain'
    }

    node.textContent = line.text
    fragment.appendChild(node)
  })

  els.lyricsLines.replaceChildren(fragment)
}

function layoutLyricsScroll() {
  if (!state.lyricsOpen) return
  const height = els.lyricsScroll.clientHeight || 0
  const pad = state.lyrics.synced
    ? Math.max(76, Math.round(height * 0.4))
    : Math.max(28, Math.round(height * 0.14))
  els.lyricsLines.style.paddingTop = pad + 'px'
  els.lyricsLines.style.paddingBottom = pad + 'px'
}

function renderLyricsState() {
  if (!state.lyricsOpen) return

  const lyrics = state.lyrics
  const ready = lyrics.status === 'ready' && lyrics.lines.length > 0
  const loading = lyrics.status === 'loading' || lyrics.status === 'idle'
  const empty = lyrics.status === 'empty' || lyrics.status === 'error'

  updateLyricsHeader(state.track)
  els.lyricsLoading.hidden = !loading
  if (els.lyricsLoadingText) els.lyricsLoadingText.textContent = 'Ищу текст…'
  els.lyricsEmpty.hidden = !empty
  els.lyricsScroll.hidden = !ready
  if (els.lyricsEditBtn) els.lyricsEditBtn.hidden = !ready
  updateLyricsOffsetUi()

  if (ready) {
    renderLyricsLines()
    requestAnimationFrame(() => {
      layoutLyricsScroll()
      syncLyricsTime(trackPositionMs(), true, false)
    })
  } else {
    lyricsLineEls = []
    lyrics.active = -1
    els.lyricsLines.replaceChildren()
  }

  if (empty) setLyricsEmptyState()
  setLyricsSource()
}

function applyLyricsData(track, data, options = {}) {
  const token = options.token == null ? lyricsToken : options.token
  if (token !== lyricsToken) return false
  if (!state.track || String(state.track.id) !== String(track.id)) return false

  const parsed = parseLyricsData(data, state.lyrics.offset || 0)
  state.lyrics.manual = Boolean(options.manual)
  state.lyrics.rawText = String(
    (data && (data.syncedLyrics || data.plainLyrics)) || '',
  ).trim()

  if (parsed.lines.length) {
    state.lyrics.status = 'ready'
    state.lyrics.lines = parsed.lines
    state.lyrics.synced = parsed.synced
    state.lyrics.source = (data && data.source) || 'LRCLIB'
    state.lyrics.instrumental = Boolean(data && data.instrumental)
  } else {
    state.lyrics.status = 'empty'
    state.lyrics.lines = []
    state.lyrics.synced = false
    state.lyrics.instrumental = Boolean(data && data.instrumental)
  }

  if (state.lyricsOpen) renderLyricsState()
  if (state.clipOpen) updateClipSubtitle(true)
  return true
}

async function loadLyrics(track, options = {}) {
  if (!track) return

  const id = String(track.id)
  const token = ++lyricsToken

  if (options.force) {
    lyricsCache.delete(id)
    const stored = getLyricsLocalCache()
    if (Object.prototype.hasOwnProperty.call(stored, id)) {
      delete stored[id]
      writeJsonStorage(LYRICS_CACHE_KEY, stored)
    }
  }

  state.lyrics = {
    trackId: id,
    status: 'loading',
    lines: [],
    synced: false,
    source: '',
    error: '',
    instrumental: false,
    manual: false,
    rawText: '',
    offset: readLyricsOffset(id),
    active: -1,
  }
  lyricsLineEls = []
  els.lyricsScroll.scrollTop = 0
  if (state.lyricsOpen) renderLyricsState()
  if (state.clipOpen) updateClipSubtitle(true)

  try {
    const manual = readManualLyrics(id)
    let data = null
    let isManual = false

    if (manual) {
      isManual = true
      data = {
        found: true,
        source: 'Вручную',
        syncedLyrics: manual.text,
        plainLyrics: manual.text,
        manual: true,
      }
    } else {
      const durationMs = track.duration || state.duration || 0
      data = lyricsCache.get(id) || readCachedLyrics(id, durationMs)
      if (data && !lyricsDurationMatches(data, durationMs)) data = null
      if (!data) {
        data = await api.lyricsGet({
          title: track.title,
          artist: track.user,
          durationMs: track.duration || state.duration || 0,
        })
        if (data && (data.syncedLyrics || data.plainLyrics)) rememberLyrics(id, data, track)
      }
    }

    if (token !== lyricsToken) return
    if (!state.track || String(state.track.id) !== id) return

    applyLyricsData(track, data, { manual: isManual, token })
  } catch (err) {
    if (token !== lyricsToken) return
    state.lyrics.status = 'error'
    state.lyrics.error = errorText(err, 'Не удалось загрузить текст')
    if (state.lyricsOpen) renderLyricsState()
    if (state.clipOpen) updateClipSubtitle(true)
  }
}

function findActiveLyricsIndex(ms) {
  const lines = state.lyrics.lines
  const target = ms + 60
  let low = 0
  let high = lines.length - 1
  let index = -1

  while (low <= high) {
    const mid = (low + high) >> 1
    const time = lines[mid].time
    if (typeof time === 'number' && time <= target) {
      index = mid
      low = mid + 1
    } else {
      high = mid - 1
    }
  }

  return index
}

function setActiveLyricsLine(index, smooth = true, force = false) {
  const lyrics = state.lyrics
  if (!lyrics.synced || !lyricsLineEls.length) return
  if (!force && lyrics.active === index) return

  lyrics.active = index
  lyricsLineEls.forEach((node, i) => {
    const active = i === index
    node.classList.toggle('active', active)
    node.classList.toggle('past', i < index)
    node.classList.toggle('future', i > index)
    if (active) node.setAttribute('aria-current', 'true')
    else node.removeAttribute('aria-current')
  })

  if (index < 0) return

  const node = lyricsLineEls[index]
  if (!node) return

  requestAnimationFrame(() => {
    if (!state.lyricsOpen || document.hidden || state.lyrics.active !== index) return
    const nodeRect = node.getBoundingClientRect()
    const scrollRect = els.lyricsScroll.getBoundingClientRect()
    const target =
      els.lyricsScroll.scrollTop +
      (nodeRect.top - scrollRect.top) -
      (scrollRect.height - nodeRect.height) / 2
    els.lyricsScroll.scrollTo({
      top: Math.max(0, target),
      behavior: smooth && !state.settings.reduceMotion ? 'smooth' : 'auto',
    })
  })
}

function syncLyricsTime(ms, force = false, smooth = true) {
  if (!state.lyricsOpen || state.lyrics.status !== 'ready' || !state.lyrics.synced) return
  setActiveLyricsLine(findActiveLyricsIndex(ms), smooth, force)
}

function adjustLyricsOffset(deltaMs) {
  const lyrics = state.lyrics
  if (!lyrics.synced || !lyrics.rawText) return

  const next = clamp((Number(lyrics.offset) || 0) + deltaMs, -30000, 30000)
  if (next === lyrics.offset) return

  lyrics.offset = next
  writeLyricsOffset(lyrics.trackId, next)
  const parsed = parseLyricsData({ syncedLyrics: lyrics.rawText }, next)
  lyrics.lines = parsed.lines
  lyrics.active = -1
  renderLyricsState()
  syncLyricsTime(trackPositionMs(), true, false)
}

function resetLyricsOffset() {
  const lyrics = state.lyrics
  if (!lyrics.synced || !lyrics.rawText || !lyrics.offset) return
  lyrics.offset = 0
  writeLyricsOffset(lyrics.trackId, 0)
  const parsed = parseLyricsData({ syncedLyrics: lyrics.rawText }, 0)
  lyrics.lines = parsed.lines
  lyrics.active = -1
  renderLyricsState()
  syncLyricsTime(trackPositionMs(), true, false)
}

function openLyrics() {
  if (!state.track) {
    showToast('Включи трек, чтобы открыть текст')
    return
  }
  if (state.clipOpen) closeClip()
  if (state.commentsOpen) closeComments()
  if (state.lyricsOpen) {
    closeLyrics()
    return
  }

  state.lyricsOpen = true
  state.lyricsReturnScroll = els.main.scrollTop
  els.main.scrollTop = 0
  els.main.classList.add('lyrics-open')
  els.lyricsView.hidden = false
  setLyricsButtonState(true)
  updateLyricsHeader(state.track)
  layoutLyricsScroll()

  const id = String(state.track.id)
  if (state.lyrics.trackId !== id || state.lyrics.status === 'idle') {
    loadLyrics(state.track)
  } else {
    renderLyricsState()
    if (state.lyrics.status === 'ready') {
      requestAnimationFrame(() => {
        layoutLyricsScroll()
        syncLyricsTime(trackPositionMs(), true, false)
      })
    }
  }
}

function closeLyrics() {
  if (state.clipOpen) closeClip()
  if (!state.lyricsOpen) return false

  closeLyricsEditor()
  state.lyricsOpen = false
  lyricsToken += 1
  if (state.lyrics.status === 'loading') state.lyrics.status = 'idle'

  els.lyricsView.hidden = true
  els.main.classList.remove('lyrics-open')
  setLyricsButtonState(false)
  els.main.scrollTop = state.lyricsReturnScroll || 0
  return true
}

function openLyricsEditor() {
  if (!state.track || !els.lyricsEditor) return
  const lyrics = state.lyrics
  els.lyricsEditorText.value = lyrics.rawText || ''
  els.lyricsEditorDelete.hidden = !lyrics.manual
  els.lyricsEditor.hidden = false
  requestAnimationFrame(() => {
    els.lyricsEditorText.focus()
    const length = els.lyricsEditorText.value.length
    try {
      els.lyricsEditorText.setSelectionRange(length, length)
    } catch {}
  })
}

function closeLyricsEditor() {
  if (!els.lyricsEditor || els.lyricsEditor.hidden) return false
  els.lyricsEditor.hidden = true
  els.lyricsEditorText.value = ''
  return true
}

function saveLyricsEditor() {
  const track = state.track
  if (!track) return

  const text = els.lyricsEditorText.value.trim()
  if (!text) {
    showToast('Вставь текст песни или нажми «Отмена»')
    els.lyricsEditorText.focus()
    return
  }

  const saved = writeManualLyrics(track.id, text, track)
  closeLyricsEditor()
  loadLyrics(track, { force: true })
  showToast(saved ? 'Текст сохранён' : 'Текст сохранён только до перезапуска')
}

function deleteManualLyrics() {
  const track = state.track
  if (!track) return

  writeManualLyrics(track.id, '', track)
  closeLyricsEditor()
  loadLyrics(track, { force: true })
  showToast('Свой текст удалён')
}

function retryLyrics() {
  if (!state.track) return
  loadLyrics(state.track, { force: true })
}

function wireLyrics() {
  els.lyricsBtn.addEventListener('click', () => {
    if (state.lyricsOpen) closeLyrics()
    else openLyrics()
    els.lyricsBtn.blur()
  })

  els.lyricsClose.addEventListener('click', () => {
    closeLyrics()
    els.lyricsClose.blur()
  })

  els.lyricsRetry.addEventListener('click', retryLyrics)
  els.lyricsManualBtn.addEventListener('click', openLyricsEditor)
  els.lyricsEditBtn.addEventListener('click', openLyricsEditor)

  if (els.lyricsOffsetMinus) {
    els.lyricsOffsetMinus.addEventListener('click', () => adjustLyricsOffset(-500))
  }
  if (els.lyricsOffsetPlus) {
    els.lyricsOffsetPlus.addEventListener('click', () => adjustLyricsOffset(500))
  }
  if (els.lyricsOffsetReset) {
    els.lyricsOffsetReset.addEventListener('click', resetLyricsOffset)
  }
  els.lyricsEditorForm.addEventListener('submit', (event) => {
    event.preventDefault()
    saveLyricsEditor()
  })
  els.lyricsEditorClose.addEventListener('click', closeLyricsEditor)
  els.lyricsEditorCancel.addEventListener('click', closeLyricsEditor)
  els.lyricsEditorVeil.addEventListener('click', closeLyricsEditor)
  els.lyricsEditorDelete.addEventListener('click', deleteManualLyrics)
  els.lyricsEditorText.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      closeLyricsEditor()
    } else if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault()
      saveLyricsEditor()
    }
  })

  els.lyricsTrackArtist.addEventListener('click', () => {
    const userId = els.lyricsTrackArtist.dataset.user
    if (!userId) return
    openProfile(userId)
  })

  window.addEventListener('resize', () => {
    if (!state.lyricsOpen) return
    layoutLyricsScroll()
    if (state.lyrics.status === 'ready') {
      syncLyricsTime(trackPositionMs(), true, false)
    }
  })
}

function wireClip() {
  if (!els.clipBtn) return

  els.clipBtn.addEventListener('click', () => {
    if (state.clipOpen) {
      const returnView = state.clipReturnView
      closeClip()
      if (returnView === 'lyrics') openLyrics()
    } else {
      if (state.lyricsOpen) {
        state.clipReturnView = 'lyrics'
        closeLyrics()
      }
      openClip()
    }
    els.clipBtn.blur()
  })

  els.clipClose.addEventListener('click', () => {
    closeClip()
    els.clipClose.blur()
  })

  els.clipRetry.addEventListener('click', () => {
    retryClip()
    els.clipRetry.blur()
  })

  els.clipHit.addEventListener('click', () => {
    if (!state.track) return
    togglePlay()
    els.clipHit.blur()
  })

  els.clipFullscreen.addEventListener('click', toggleClipFullscreen)
  document.addEventListener('fullscreenchange', updateClipFullscreenButton)
}

/* --------------------------------------------------------------- комментарии */

const COMMENTS_UI_CACHE_TTL = 5 * 60 * 1000

function commentsAvailable(track = state.track) {
  return Boolean(track && !isYouTubeTrack(track) && Number(track.id))
}

function setCommentsButtonState(open) {
  if (!els.commentsBtn) return
  els.commentsBtn.classList.toggle('active', Boolean(open))
  els.commentsBtn.setAttribute('aria-pressed', open ? 'true' : 'false')
  els.commentsBtn.title = open ? 'Закрыть комментарии' : 'Комментарии к треку'
}

function updateCommentsCount(track = state.track) {
  if (!els.commentsCount) return
  const count = Math.max(0, Number(track && track.comments) || 0)
  els.commentsCount.textContent = fmtCompact(count)
  if (els.commentsBtn) {
    const available = commentsAvailable(track)
    els.commentsBtn.disabled = !available
    els.commentsBtn.title = available
      ? `Комментарии${count ? ' · ' + fmtCount(count) : ''}`
      : 'Комментарии доступны для треков SoundCloud'
  }
}

function updateCommentsHeader(track = state.track) {
  if (!els.commentsTrackTitle) return
  els.commentsTrackTitle.textContent = track ? track.title || 'Без названия' : ''
  const count = Math.max(0, Number(track && track.comments) || 0)
  els.commentsTotal.textContent = count
    ? `${fmtCount(count)} ${plural(count, 'комментарий', 'комментария', 'комментариев')}`
    : ''
}

function updateCommentsAuth() {
  if (!els.commentsAuthHint) return
  const authed = Boolean(state.account && state.account.authenticated)
  els.commentsAuthHint.hidden = authed
  if (els.commentsInput) {
    els.commentsInput.placeholder = 'Написать комментарий…'
  }
}

function updateCommentsTimeChip() {
  if (!els.commentsTsValue) return
  els.commentsTsValue.textContent = fmtTime(state.track ? trackPositionMs() : 0)
}

function layoutCommentsPanel() {
  if (!els.commentsPanel || els.commentsPanel.hidden) return
  const topbar = document.querySelector('.topbar')
  if (!topbar) return
  const top = Math.max(0, topbar.getBoundingClientRect().bottom)
  const bottom = els.player
    ? Math.max(0, window.innerHeight - els.player.getBoundingClientRect().top)
    : 0
  els.commentsPanel.style.top = top + 'px'
  els.commentsPanel.style.bottom = bottom + 'px'
}

function cachedComments(trackId) {
  const key = String(trackId)
  const entry = commentsCache.get(key)
  if (!entry) return null
  if (Date.now() - entry.at > COMMENTS_UI_CACHE_TTL) {
    commentsCache.delete(key)
    return null
  }
  return entry
}

function prepareCommentsForTrack(track) {
  const trackId = track ? String(track.id) : ''
  const changed = state.comments.trackId !== trackId

  if (changed) {
    commentsToken += 1
    state.comments = {
      trackId,
      status: 'idle',
      items: [],
      next: false,
      loadingMore: false,
      posting: false,
      error: '',
      sort: state.comments.sort,
      tsAttached: state.comments.tsAttached,
    }
    if (els.commentsList) els.commentsList.innerHTML = ''
    if (els.commentsState) {
      els.commentsState.hidden = true
      els.commentsState.innerHTML = ''
    }
    if (els.commentsMore) els.commentsMore.hidden = true
  }

  updateCommentsCount(track)
  updateCommentsHeader(track)
  updateCommentsAuth()

  if (state.commentsOpen) {
    if (!commentsAvailable(track)) closeComments()
    else if (changed) loadComments({ force: true })
  }
}

async function loadComments({ force = false } = {}) {
  const track = state.track
  if (!commentsAvailable(track)) return

  const trackId = String(track.id)
  const token = ++commentsToken

  if (!force) {
    const cached = cachedComments(trackId)
    if (cached && cached.items.length) {
      state.comments.items = cached.items.slice()
      state.comments.next = Boolean(cached.next)
      state.comments.status = 'ready'
      state.comments.error = ''
      renderComments()
      return
    }
  }

  state.comments.status = 'loading'
  state.comments.error = ''
  state.comments.loadingMore = false
  renderComments()

  try {
    const result = await api.commentsGet({ trackId, offset: 0, limit: 50 })
    if (token !== commentsToken || state.comments.trackId !== trackId) return

    const items = Array.isArray(result.comments) ? result.comments : []
    state.comments.items = items
    state.comments.next = Boolean(result.next)
    state.comments.status = 'ready'
    state.comments.error = ''
    commentsCache.set(trackId, {
      at: Date.now(),
      items: items.slice(),
      next: state.comments.next,
    })
    renderComments()
  } catch (err) {
    if (token !== commentsToken || state.comments.trackId !== trackId) return
    state.comments.status = 'error'
    state.comments.error = errorText(err, 'Не удалось загрузить комментарии')
    renderComments()
  }
}

async function loadMoreComments() {
  const comments = state.comments
  if (!comments.next || comments.loadingMore || comments.status !== 'ready') return
  if (!commentsAvailable()) return

  const trackId = String(state.track.id)
  const token = commentsToken
  comments.loadingMore = true
  if (els.commentsMore) els.commentsMore.hidden = false

  try {
    const result = await api.commentsGet({
      trackId,
      offset: comments.items.length,
      limit: 50,
    })
    if (token !== commentsToken || comments.trackId !== trackId) return

    const seen = new Set(comments.items.map((item) => String(item.id)))
    const fresh = (Array.isArray(result.comments) ? result.comments : []).filter(
      (item) => item && !seen.has(String(item.id)),
    )
    comments.items = comments.items.concat(fresh)
    comments.next = Boolean(result.next)

    const cached = commentsCache.get(trackId)
    if (cached) {
      cached.items = comments.items.slice()
      cached.next = comments.next
      cached.at = Date.now()
    }
    renderComments({ keepScroll: true })
  } catch (err) {
    if (token === commentsToken) {
      showToast(errorText(err, 'Не удалось загрузить ещё комментарии'))
    }
  } finally {
    if (token === commentsToken) {
      comments.loadingMore = false
      if (els.commentsMore) els.commentsMore.hidden = true
    }
  }
}

function commentHtml(comment) {
  const user = comment.user || {}
  const username = user.username || 'Слушатель'
  const initial = username.slice(0, 1).toUpperCase()
  const avatar = user.avatar
    ? `<img src="${esc(user.avatar)}" alt="" data-initial="${esc(initial)}" loading="lazy" decoding="async" />`
    : `<span>${esc(initial)}</span>`
  const author = user.id
    ? `<button type="button" class="comment-author" data-user="${esc(user.id)}">${esc(username)}</button>`
    : `<b class="comment-author">${esc(username)}</b>`
  const avatarTag = user.id
    ? `<button type="button" class="comment-avatar" data-user="${esc(user.id)}" title="Открыть профиль ${esc(username)}">${avatar}</button>`
    : `<span class="comment-avatar">${avatar}</span>`
  const timestamp =
    Number(comment.timestamp) > 0
      ? `<button type="button" class="comment-ts comment-ts-badge" data-ms="${Number(comment.timestamp)}" title="Перемотать на ${fmtTime(comment.timestamp)}">${fmtTime(comment.timestamp)}</button>`
      : ''
  const created = timeAgo(comment.createdAt)

  return `<article class="comment" data-id="${esc(comment.id)}">
    ${avatarTag}
    <div class="comment-bubble">
      <header class="comment-head">
        ${author}
        ${created ? `<time class="comment-date">${esc(created)}</time>` : ''}
      </header>
      <div class="comment-text">${timestamp}${renderCommentBody(comment.body)}</div>
    </div>
  </article>`
}

function bindCommentAvatars() {
  if (!els.commentsList) return
  els.commentsList.querySelectorAll('.comment-avatar img').forEach((img) => {
    img.addEventListener(
      'error',
      () => {
        const parent = img.parentElement
        if (!parent) return
        const initial = img.dataset.initial || '?'
        img.remove()
        const fallback = document.createElement('span')
        fallback.textContent = initial
        parent.appendChild(fallback)
      },
      { once: true },
    )
  })
}

function renderCommentsState(kind, message) {
  if (!els.commentsState) return
  els.commentsState.hidden = false
  els.commentsState.className = 'comments-state ' + kind
  if (kind === 'loading') {
    els.commentsState.innerHTML =
      '<span class="lyrics-spinner" aria-hidden="true"></span><p>' + esc(message) + '</p>'
  } else if (kind === 'error') {
    els.commentsState.innerHTML =
      '<p>' +
      esc(message) +
      '</p><button type="button" class="btn" data-comments-retry>Попробовать снова</button>'
  } else {
    els.commentsState.innerHTML =
      '<span class="comments-empty-icon" aria-hidden="true">💬</span><p>' +
      esc(message) +
      '</p>'
  }
}

function renderComments({ keepScroll = false } = {}) {
  if (!els.commentsList) return
  const comments = state.comments
  const list = els.commentsList
  const scrollTop = keepScroll ? list.scrollTop : 0

  if (comments.status === 'loading' && !comments.items.length) {
    list.hidden = true
    list.innerHTML = ''
    renderCommentsState('loading', 'Загружаю комментарии…')
    return
  }

  if (comments.status === 'error' && !comments.items.length) {
    list.hidden = true
    list.innerHTML = ''
    renderCommentsState('error', comments.error || 'Не удалось загрузить комментарии')
    return
  }

  if (!comments.items.length) {
    list.hidden = true
    list.innerHTML = ''
    renderCommentsState('empty', 'Комментариев пока нет. Напиши первым!')
    return
  }

  if (els.commentsState) {
    els.commentsState.hidden = true
    els.commentsState.innerHTML = ''
  }
  list.hidden = false

  const items = comments.items.slice()
  if (comments.sort === 'time') {
    items.sort((a, b) => {
      const at = Number(a.timestamp) || 0
      const bt = Number(b.timestamp) || 0
      if (at && bt) return at - bt
      if (at) return -1
      if (bt) return 1
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })
  } else {
    items.sort((a, b) => {
      const at = new Date(a.createdAt).getTime() || Number(a.id) || 0
      const bt = new Date(b.createdAt).getTime() || Number(b.id) || 0
      return bt - at
    })
  }

  list.innerHTML = items.map(commentHtml).join('')
  bindCommentAvatars()
  list.scrollTop = keepScroll ? scrollTop : 0
}

function openComments() {
  if (!state.track) {
    showToast('Включи трек, чтобы открыть комментарии')
    return
  }
  if (!commentsAvailable(state.track)) {
    showToast('Комментарии доступны для треков SoundCloud')
    return
  }
  if (state.commentsOpen) {
    closeComments()
    return
  }

  if (state.clipOpen) closeClip()
  if (state.lyricsOpen) closeLyrics()

  state.commentsOpen = true
  els.commentsPanel.hidden = false
  setCommentsButtonState(true)
  updateCommentsHeader(state.track)
  updateCommentsAuth()
  updateCommentsTimeChip()
  layoutCommentsPanel()

  els.commentsPanel.classList.remove('comments-opening')
  void els.commentsPanel.offsetWidth
  els.commentsPanel.classList.add('comments-opening')

  const trackId = String(state.track.id)
  if (state.comments.trackId !== trackId) {
    prepareCommentsForTrack(state.track)
  } else if (!state.comments.items.length && state.comments.status !== 'loading') {
    loadComments()
  }
}

function closeComments() {
  if (!state.commentsOpen) return false
  state.commentsOpen = false
  commentsToken += 1
  if (state.comments.status === 'loading') state.comments.status = 'idle'
  state.comments.loadingMore = false
  if (els.commentsMore) els.commentsMore.hidden = true
  if (els.commentsPanel) els.commentsPanel.hidden = true
  setCommentsButtonState(false)
  return true
}

function seekFromComment(ms) {
  if (!state.track) return
  const target = Math.max(0, Number(ms) || 0)
  const wasPaused = !trackIsPlaying()
  seekTo(target)
  if (wasPaused) togglePlay()
}

function autoGrowCommentsInput() {
  if (!els.commentsInput) return
  els.commentsInput.style.height = 'auto'
  els.commentsInput.style.height = Math.min(120, els.commentsInput.scrollHeight) + 'px'
}

async function sendComment() {
  if (!state.track || !commentsAvailable()) return
  if (!state.account || !state.account.authenticated) {
    showToast('Войдите в аккаунт, чтобы оставлять комментарии')
    closeComments()
    openAccount()
    return
  }

  const text = els.commentsInput.value.trim()
  if (!text) {
    els.commentsInput.focus()
    return
  }
  if (state.comments.posting) return

  state.comments.posting = true
  els.commentsSend.disabled = true
  els.commentsInput.disabled = true

  try {
    const timestamp = state.comments.tsAttached ? Math.round(trackPositionMs()) : null
    const result = await api.commentsPost({
      trackId: state.track.id,
      body: text,
      timestamp,
    })

    if (result && result.comment) {
      state.comments.items.unshift(result.comment)
      state.comments.status = 'ready'
      const trackId = String(state.track.id)
      const cached = commentsCache.get(trackId)
      if (cached) {
        cached.items = state.comments.items.slice()
        cached.at = Date.now()
      }
      state.track.comments = (Number(state.track.comments) || 0) + 1
      updateCommentsCount(state.track)
      updateCommentsHeader(state.track)
      renderComments()
      els.commentsList.scrollTop = 0
    }

    els.commentsInput.value = ''
    els.commentsInput.style.height = ''
    showToast('Комментарий отправлен')
    els.commentsInput.focus()
  } catch (err) {
    showToast(errorText(err, 'Не удалось отправить комментарий'))
  } finally {
    state.comments.posting = false
    els.commentsSend.disabled = false
    els.commentsInput.disabled = false
  }
}

function wireComments() {
  if (!els.commentsBtn) return

  els.commentsBtn.addEventListener('click', () => {
    if (state.commentsOpen) closeComments()
    else openComments()
    els.commentsBtn.blur()
  })

  els.commentsClose.addEventListener('click', () => {
    closeComments()
    els.commentsClose.blur()
  })

  els.commentsSort.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-sort]')
    if (!button) return
    const sort = button.dataset.sort === 'time' ? 'time' : 'new'
    if (state.comments.sort === sort) return
    state.comments.sort = sort
    $$('button[data-sort]', els.commentsSort).forEach((item) => {
      const active = item === button
      item.classList.toggle('active', active)
      item.setAttribute('aria-selected', active ? 'true' : 'false')
    })
    try {
      localStorage.setItem('sc_comments_sort', sort)
    } catch {}
    renderComments()
  })

  els.commentsList.addEventListener('click', (event) => {
    const timestamp = event.target.closest('.comment-ts')
    if (timestamp) {
      event.preventDefault()
      seekFromComment(Number(timestamp.dataset.ms))
      return
    }
    const author = event.target.closest('[data-user]')
    if (!author) return
    const userId = author.dataset.user
    if (!userId) return
    closeComments()
    openProfile(userId)
  })

  els.commentsList.addEventListener(
    'scroll',
    () => {
      const list = els.commentsList
      if (list.scrollHeight - list.scrollTop - list.clientHeight < 240) {
        loadMoreComments()
      }
    },
    { passive: true },
  )

  els.commentsState.addEventListener('click', (event) => {
    if (event.target.closest('[data-comments-retry]')) loadComments({ force: true })
  })

  els.commentsForm.addEventListener('submit', (event) => {
    event.preventDefault()
    sendComment()
  })

  els.commentsInput.addEventListener('input', autoGrowCommentsInput)
  els.commentsInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      sendComment()
    }
  })

  els.commentsTsChip.addEventListener('click', () => {
    state.comments.tsAttached = !state.comments.tsAttached
    els.commentsTsChip.classList.toggle('active', state.comments.tsAttached)
    els.commentsTsChip.setAttribute(
      'aria-pressed',
      state.comments.tsAttached ? 'true' : 'false',
    )
    updateCommentsTimeChip()
  })

  els.commentsAuthHint.addEventListener('click', () => {
    closeComments()
    openAccount()
  })

  try {
    const savedSort = localStorage.getItem('sc_comments_sort')
    if (savedSort === 'time') {
      state.comments.sort = 'time'
      $$('button[data-sort]', els.commentsSort).forEach((item) => {
        const active = item.dataset.sort === 'time'
        item.classList.toggle('active', active)
        item.setAttribute('aria-selected', active ? 'true' : 'false')
      })
    }
  } catch {}

  window.addEventListener('resize', layoutCommentsPanel)
  if (typeof ResizeObserver === 'function' && els.player) {
    const observer = new ResizeObserver(layoutCommentsPanel)
    observer.observe(els.player)
  }
}

/* ------------------------------------------------------------------- rpc */

function syncRpc() {
  if (!state.settings.discordEnabled || !state.track) {
    api.rpcClear().catch(() => {})
    return
  }
  api
    .rpcUpdate({
      id: state.track.id,
      videoId: state.track.videoId || '',
      title: state.track.title,
      artist: state.track.user,
      artwork: state.track.artwork,
      permalink: state.track.permalink,
      duration: Math.round(state.duration || 0),
      position: Math.round(trackPositionMs()),
      playing: trackIsPlaying(),
    })
    .catch(() => {})
}

/* ---------------------------------------------------------- фон и темы */

function cssImageUrl(src) {
  return 'url("' + String(src || '').replace(/"/g, '%22').replace(/[\r\n]+/g, '') + '")'
}

function setAppBackdropImage(src) {
  if (!els.appBackdropA || !els.appBackdropB) return
  if (!src) {
    els.appBackdropA.classList.remove('active')
    els.appBackdropB.classList.remove('active')
    appBgCurrent = ''
    return
  }
  if (src === appBgCurrent) return

  const layers = [els.appBackdropA, els.appBackdropB]
  const nextIndex = appBgActiveLayer === 0 ? 1 : 0
  const next = layers[nextIndex]
  const previous = layers[appBgActiveLayer]

  next.style.backgroundImage = cssImageUrl(src)
  next.classList.add('active')
  previous.classList.remove('active')
  appBgActiveLayer = nextIndex
  appBgCurrent = src
}

function applyAppearance() {
  const app = getAppearance()
  const settings = state.settings || SETTINGS_DEFAULTS
  const mode = app.background

  patchAppearance({ theme: settings.theme, accent: settings.accent })
  document.documentElement.dataset.bg = mode

  const artwork = state.track && state.track.artwork ? state.track.artwork : ''
  const customSrc = getCustomBackground() || app.bgUrl || ''
  const imageSrc = mode === 'dynamic' ? artwork : mode === 'custom' ? customSrc : ''
  const blur = mode === 'custom' ? app.bgBlur : 48
  const dim = mode === 'custom' ? app.bgDim : 42
  const root = document.documentElement

  root.style.setProperty('--app-bg-blur', blur + 'px')
  root.style.setProperty('--app-bg-brightness', String(1 - (dim / 100) * 0.46))
  root.style.setProperty('--app-bg-dim', String((dim / 100) * 0.6))

  setAppBackdropImage(imageSrc)

  if (els.bgGrid) {
    $$('.bg-card', els.bgGrid).forEach((card) => {
      card.classList.toggle('active', card.dataset.bg === mode)
    })
    const preview = $('.bg-preview.dynamic', els.bgGrid)
    if (preview && artwork) preview.style.backgroundImage = cssImageUrl(artwork)
  }

  if (els.bgCustom) els.bgCustom.hidden = mode !== 'custom'
  if (els.bgBlur) els.bgBlur.value = String(app.bgBlur)
  if (els.bgBlurValue) els.bgBlurValue.textContent = String(app.bgBlur)
  if (els.bgDim) els.bgDim.value = String(app.bgDim)
  if (els.bgDimValue) els.bgDimValue.textContent = String(app.bgDim)
  if (els.bgUrl && document.activeElement !== els.bgUrl) els.bgUrl.value = app.bgUrl || ''

  if (els.bgCustomHint) {
    if (mode !== 'custom') {
      els.bgCustomHint.textContent = 'Картинка или GIF сохраняется локально на этом компьютере.'
    } else if (customSrc) {
      els.bgCustomHint.textContent = app.customName
        ? `Фон: ${app.customName}. Хранится локально на этом компьютере.`
        : 'Свой фон активен. Можно заменить картинку или подкрутить размытие.'
    } else {
      els.bgCustomHint.textContent = 'Загрузи картинку/GIF или вставь ссылку — фон появится сразу.'
    }
  }
}

function selectAppBackground(mode) {
  if (!BG_MODES.some((item) => item.id === mode)) return
  clearPreset()
  patchAppearance({ background: mode })
  applyAppearance()
  if (mode === 'custom') {
    const hasImage = getCustomBackground() || getAppearance().bgUrl
    if (!hasImage) els.bgUrl && els.bgUrl.focus()
  }
  const item = BG_MODES.find((entry) => entry.id === mode)
  if (item) showToast('Фон: ' + item.name)
}

function buildBackgrounds() {
  if (!els.bgGrid) return
  const fragment = document.createDocumentFragment()
  BG_MODES.forEach((mode) => {
    const card = document.createElement('button')
    card.type = 'button'
    card.className = 'bg-card'
    card.dataset.bg = mode.id
    card.innerHTML =
      `<span class="bg-preview ${mode.id}" aria-hidden="true"></span>` +
      `<span class="bg-card-text"><b>${mode.name}</b><small>${mode.hint}</small></span>`
    card.addEventListener('click', () => selectAppBackground(mode.id))
    fragment.appendChild(card)
  })
  els.bgGrid.replaceChildren(fragment)
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result || ''))
    reader.onerror = () => reject(new Error('Не удалось прочитать файл'))
    reader.readAsDataURL(file)
  })
}

function loadImageElement(src) {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('Не удалось открыть изображение'))
    image.src = src
  })
}

async function prepareCustomFile(file) {
  if (!file || !/^image\//i.test(file.type || '')) {
    throw new Error('Выбери картинку или GIF')
  }

  const dataUrl = await readFileAsDataUrl(file)
  if (/gif/i.test(file.type) || file.size < 900000) return dataUrl

  const image = await loadImageElement(dataUrl)
  const maxSide = 1920
  const scale = Math.min(1, maxSide / Math.max(image.naturalWidth || 1, image.naturalHeight || 1))
  if (scale >= 1 && file.size < 1800000) return dataUrl

  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round((image.naturalWidth || 1) * scale))
  canvas.height = Math.max(1, Math.round((image.naturalHeight || 1) * scale))
  const ctx = canvas.getContext('2d')
  if (!ctx) return dataUrl
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height)

  const webp = canvas.toDataURL('image/webp', 0.86)
  if (webp.indexOf('data:image/webp') === 0) return webp
  return canvas.toDataURL('image/jpeg', 0.88)
}

async function applyCustomFile(file) {
  if (!file) return
  const label = els.bgUploadBtn ? els.bgUploadBtn.textContent : ''
  if (els.bgUploadBtn) {
    els.bgUploadBtn.disabled = true
    els.bgUploadBtn.textContent = 'Загружаю…'
  }

  try {
    const dataUrl = await prepareCustomFile(file)
    const saved = setCustomBackground(dataUrl)
    clearPreset()
    patchAppearance({ background: 'custom', bgUrl: '', customName: file.name || 'картинка' })
    applyAppearance()
    showToast(saved ? 'Фон сохранён' : 'Фон активен до перезапуска — файл слишком тяжёлый')
  } catch (err) {
    showToast(errorText(err, 'Не удалось загрузить фон'))
  } finally {
    if (els.bgUploadBtn) {
      els.bgUploadBtn.disabled = false
      els.bgUploadBtn.textContent = label || 'Загрузить файл'
    }
    if (els.bgFile) els.bgFile.value = ''
  }
}

function applyCustomUrl() {
  if (!els.bgUrl) return
  const url = els.bgUrl.value.trim()
  if (!url) {
    showToast('Вставь ссылку на картинку')
    els.bgUrl.focus()
    return
  }
  if (!/^(https:\/\/|data:image\/)/i.test(url)) {
    showToast('Нужна ссылка https:// на изображение')
    els.bgUrl.focus()
    return
  }

  const image = new Image()
  image.onload = () => {
    setCustomBackground('')
    clearPreset()
    patchAppearance({ background: 'custom', bgUrl: url, customName: '' })
    applyAppearance()
    showToast('Фон обновлён')
  }
  image.onerror = () => showToast('Не удалось загрузить картинку по ссылке')
  image.src = url
}

function wireAppearance() {
  if (els.bgUploadBtn && els.bgFile) {
    els.bgUploadBtn.addEventListener('click', () => els.bgFile.click())
    els.bgFile.addEventListener('change', () => {
      const file = els.bgFile.files && els.bgFile.files[0]
      if (file) applyCustomFile(file)
    })
  }
  if (els.bgUrlApply) els.bgUrlApply.addEventListener('click', applyCustomUrl)
  if (els.bgUrl) {
    els.bgUrl.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault()
        applyCustomUrl()
      }
    })
  }
  if (els.bgBlur) {
    els.bgBlur.addEventListener('input', () => {
      const value = clamp(Number(els.bgBlur.value) || 0, 0, 60)
      patchAppearance({ bgBlur: value })
      applyAppearance()
    })
  }
  if (els.bgDim) {
    els.bgDim.addEventListener('input', () => {
      const value = clamp(Number(els.bgDim.value) || 0, 0, 85)
      patchAppearance({ bgDim: value })
      applyAppearance()
    })
  }
}

/* --------------------------------------------------------------- настройки */

function applySettingsToUi() {
  const settings = state.settings

  document.documentElement.dataset.theme = settings.theme
  try {
    localStorage.setItem('sc_theme', settings.theme)
  } catch {}

  document.body.classList.toggle('line-progress', settings.progressStyle === 'line')
  document.body.classList.toggle('smooth-progress', settings.progressStyle === 'smooth')
  document.body.classList.toggle('reduce-motion', Boolean(settings.reduceMotion))
  document.body.classList.toggle('monochrome', Boolean(settings.monochrome))
  document.body.classList.toggle('hide-promo', Boolean(settings.hidePromo))
  applyCustomizer()
  applyCurrentAccent()

  els.repeat.classList.toggle('active', Boolean(settings.repeat))
  if (els.shuffle) {
    els.shuffle.classList.toggle('active', Boolean(settings.shuffle))
    els.shuffle.setAttribute('aria-pressed', settings.shuffle ? 'true' : 'false')
  }

  $$('.theme-card', els.themeGrid).forEach((card) => {
    card.classList.toggle('active', card.dataset.theme === settings.theme)
  })

  if (els.accentPicker) {
    $$('.accent-swatch', els.accentPicker).forEach((swatch) => {
      swatch.classList.toggle(
        'active',
        String(swatch.dataset.accent || '') === String(settings.accent || ''),
      )
    })
  }

  const custom = $('#accentCustom')
  if (custom) {
    custom.value = /^#[0-9a-f]{6}$/i.test(settings.accent || '') ? settings.accent : '#ff5500'
  }

  $$('[data-setting]').forEach((control) => {
    const key = control.dataset.setting
    if (!(key in settings)) return

    if (control.classList.contains('switch')) {
      control.setAttribute('aria-checked', settings[key] ? 'true' : 'false')
    } else if (control.classList.contains('segmented')) {
      $$('button', control).forEach((button) => {
        button.classList.toggle('active', String(settings[key]) === button.dataset.value)
      })
    }
  })

  applyAppearance()
}

function applyPayload(payload) {
  if (!payload) return

  state.settings = { ...SETTINGS_DEFAULTS, ...(payload.settings || {}) }

  if (payload.discord) {
    if (document.activeElement !== els.cfgAppId) {
      els.cfgAppId.value = payload.discord.appId || ''
      els.cfgAppId.placeholder = payload.discord.defaultAppId
        ? `По умолчанию: ${payload.discord.defaultAppId}`
        : 'Оставь пустым — будет ID мода'
    }
    if (document.activeElement !== els.cfgAsset) els.cfgAsset.value = payload.discord.asset || ''
  }
  if (payload.soundcloud) {
    if (document.activeElement !== els.cfgClientId) {
      els.cfgClientId.value = payload.soundcloud.manualClientId || ''
    }
    const active = payload.soundcloud.activeClientId
    if (active) {
      els.scDot.classList.add('on')
      els.scStatus.textContent = `Работает ключ ${active}`
    } else {
      els.scDot.classList.remove('on')
      els.scStatus.textContent = 'Ключ ещё не получен — будет получен при первом запросе'
    }
  }
  if (payload.youtube) {
    if (document.activeElement !== els.cfgYoutubeKey) {
      els.cfgYoutubeKey.value = payload.youtube.apiKey || ''
    }
    els.ytDot.classList.remove('err')
    const available = payload.youtube.available !== false
    els.ytDot.classList.toggle('on', available)
    els.ytStatus.textContent = !available
      ? 'YouTube недоступен — проверьте сеть или укажите API-ключ'
      : payload.youtube.configured
        ? 'Ключ сохранён — используется официальный YouTube Data API v3'
        : 'Работает встроенный поиск без ключа (можно указать свой API-ключ для повышенной стабильности)'
  }
  if (payload.versions) {
    els.verApp.textContent = payload.versions.app || '—'
    els.verElectron.textContent = payload.versions.electron || '—'
    els.verChrome.textContent = payload.versions.chrome || '—'
    els.verNode.textContent = payload.versions.node || '—'
  }
  if (payload.paths) {
    els.configPath.textContent = payload.paths.config || '—'
  }

  applySettingsToUi()
  syncRpc()
}

async function saveSettings(patch, options = {}) {
  const appearanceKeys = ['theme', 'accent', 'progressStyle', 'compact', 'reduceMotion', 'monochrome']
  if (!options.fromPreset && appearanceKeys.some((key) => key in patch)) clearPreset()

  const next = { ...state.settings, ...patch }
  state.settings = next
  applySettingsToUi()
  try {
    const payload = await api.settingsSet({ settings: patch })
    state.settings = { ...SETTINGS_DEFAULTS, ...(payload.settings || {}) }
    applySettingsToUi()
    if (Object.keys(patch).some((key) => key.startsWith('discord'))) {
      syncRpc()
      setTimeout(refreshDiscordStatus, 500)
    }
  } catch {
    showToast('Не удалось сохранить настройку')
  }
}

function scheduleSaveText() {
  clearTimeout(saveTimer)
  saveTimer = setTimeout(saveTextFields, 600)
}

async function saveTextFields() {
  try {
    const payload = await api.settingsSet({
      discord: { appId: els.cfgAppId.value.trim(), asset: els.cfgAsset.value.trim() },
      soundcloud: { clientId: els.cfgClientId.value.trim() },
      youtube: { apiKey: els.cfgYoutubeKey.value.trim() },
    })
    applyPayload(payload)
    refreshDiscordStatus()
  } catch {
    showToast('Не удалось сохранить настройки')
  }
}

function openSettings(section) {
  closeLyrics()
  state.settingsOpen = true
  els.settingsView.hidden = false
  if (section) selectSection(section)
  refreshSettings()
}

function closeSettings() {
  state.settingsOpen = false
  els.settingsView.hidden = true
}

function selectSection(section) {
  state.settingsSection = section || 'appearance'
  $$('.nav-item', els.settingsNav).forEach((button) => {
    button.classList.toggle('active', button.dataset.section === state.settingsSection)
  })
  $$('.set-section', els.settingsContent).forEach((block) => {
    block.classList.toggle('active', block.dataset.section === state.settingsSection)
  })
  els.settingsContent.scrollTop = 0
}

async function refreshSettings() {
  try {
    const payload = await api.settingsGet()
    applyPayload(payload)
    refreshDiscordStatus()
  } catch {
    showToast('Не удалось прочитать настройки')
  }
}

async function refreshDiscordStatus() {
  try {
    const status = await api.rpcStatus()
    const enabled = state.settings.discordEnabled !== false
    const connected = Boolean(status && status.connected)
    const error = state.rpc && state.rpc.error
    els.discordDot.classList.toggle('on', connected)
    els.discordDot.classList.toggle(
      'err',
      !connected &&
        (Boolean(error) || Boolean(status && status.reason && status.reason !== 'disabled')),
    )
    if (els.discordReconnect) els.discordReconnect.disabled = !enabled

    if (!enabled || (status && status.reason === 'disabled')) {
      els.discordStatus.textContent = 'Активность выключена'
    } else if (connected) {
      els.discordStatus.textContent =
        'Подключено' + (state.rpc && state.rpc.user ? ` как ${state.rpc.user}` : '')
    } else if (error) {
      els.discordStatus.textContent = error
    } else if (status && status.reason === 'no-app-id') {
      els.discordStatus.textContent = 'Нужен Discord Application ID'
    } else {
      els.discordStatus.textContent = 'Discord не запущен или ещё подключается'
    }
  } catch {}
}

function buildThemes() {
  const fragment = document.createDocumentFragment()
  THEMES.forEach((theme) => {
    const card = document.createElement('button')
    card.className = 'theme-card'
    card.dataset.theme = theme.id
    card.type = 'button'
    card.innerHTML =
      `<span class="theme-swatch" style="background:linear-gradient(135deg,${theme.colors[0]},${theme.colors[1]})"></span>` +
      `<span>${theme.name}</span>`
    card.addEventListener('click', () => {
      saveSettings({ theme: theme.id })
      showToast('Тема: ' + theme.name)
    })
    fragment.appendChild(card)
  })
  els.themeGrid.replaceChildren(fragment)
}

const ACCENTS = [
  { value: '#ff5500', name: 'Оранжевый' },
  { value: '#f43f5e', name: 'Розовый' },
  { value: '#a855f7', name: 'Фиолетовый' },
  { value: '#3b82f6', name: 'Синий' },
  { value: '#06b6d4', name: 'Голубой' },
  { value: '#22c55e', name: 'Зелёный' },
  { value: '#eab308', name: 'Жёлтый' },
  { value: '#e5e7eb', name: 'Светлый' },
]

function buildAccents() {
  const fragment = document.createDocumentFragment()

  const auto = document.createElement('button')
  auto.type = 'button'
  auto.className = 'accent-swatch auto'
  auto.dataset.accent = ''
  auto.title = 'Цвет темы'
  auto.addEventListener('click', () => saveSettings({ accent: '' }))
  fragment.appendChild(auto)

  ACCENTS.forEach((item) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'accent-swatch'
    button.dataset.accent = item.value
    button.style.background = item.value
    button.title = item.name
    button.addEventListener('click', () => saveSettings({ accent: item.value }))
    fragment.appendChild(button)
  })

  const custom = document.createElement('label')
  custom.className = 'accent-custom'
  custom.title = 'Свой цвет'
  custom.innerHTML =
    '<input type="color" id="accentCustom" value="#ff5500" aria-label="Свой акцентный цвет" />' +
    '<span aria-hidden="true">+</span>'

  const input = custom.querySelector('input')
  input.addEventListener('input', () => {
    state.settings = { ...state.settings, accent: input.value }
    applySettingsToUi()
  })
  input.addEventListener('change', () => saveSettings({ accent: input.value }))

  fragment.appendChild(custom)
  els.accentPicker.replaceChildren(fragment)
  els.accentCustom = input
}

function wireCustomizer() {
  const bindRange = (input, key) => {
    if (!input) return
    const handler = () => setCustomizer({ [key]: Number(input.value) })
    input.addEventListener('input', handler)
    input.addEventListener('change', handler)
  }

  bindRange(els.panelOpacity, 'panelOpacity')
  bindRange(els.glassBlur, 'glassBlur')
  bindRange(els.radiusRange, 'radius')
  bindRange(els.effectIntensity, 'effectIntensity')

  $$('[data-custom-setting]').forEach((control) => {
    const key = control.dataset.customSetting
    if (!(key in customizer)) return

    if (control.classList.contains('switch')) {
      control.addEventListener('click', () => {
        const value = control.getAttribute('aria-checked') !== 'true'
        setCustomizer({ [key]: value })
      })
    } else if (control.classList.contains('segmented')) {
      $$('button', control).forEach((button) => {
        button.addEventListener('click', () => {
          setCustomizer({ [key]: button.dataset.value })
        })
      })
    }
  })

  if (els.resetCustomizer) {
    els.resetCustomizer.addEventListener('click', resetCustomizer)
  }
}

function wireUpdates() {
  if (!els.checkUpdates) return
  els.checkUpdates.addEventListener('click', async () => {
    els.checkUpdates.disabled = true
    els.checkUpdates.textContent = 'Проверяю…'
    if (els.updateStatus) els.updateStatus.textContent = 'Связываюсь с GitHub…'
    try {
      const result = await checkForAppUpdates({ force: true, manual: true })
      if (result && result.available) {
        if (els.updateStatus) els.updateStatus.textContent = `Доступна версия ${result.version}`
      } else if (result && result.skipped) {
        if (els.updateStatus) els.updateStatus.textContent = 'Проверка доступна в собранной версии'
        showToast('Проверка обновлений доступна в собранной версии')
      } else if (result && result.error) {
        if (els.updateStatus) els.updateStatus.textContent = 'Не удалось проверить обновления'
        showToast('Не удалось проверить обновления')
      } else {
        if (els.updateStatus) els.updateStatus.textContent = 'У вас последняя версия'
        showToast('У вас последняя версия')
      }
    } catch {
      if (els.updateStatus) els.updateStatus.textContent = 'Не удалось проверить обновления'
      showToast('Не удалось проверить обновления')
    } finally {
      els.checkUpdates.disabled = false
      els.checkUpdates.textContent = 'Проверить'
    }
  })
}

function wireSettings() {
  $$('.nav-item', els.settingsNav).forEach((button) => {
    button.addEventListener('click', () => selectSection(button.dataset.section))
  })

  els.setClose.addEventListener('click', closeSettings)
  els.setMin.addEventListener('click', () => api.windowAction('minimize'))
  els.settingsBtn.addEventListener('click', () => openSettings('appearance'))

  $$('[data-setting]').forEach((control) => {
    const key = control.dataset.setting
    if (!(key in SETTINGS_DEFAULTS)) return

    if (control.classList.contains('switch')) {
      control.addEventListener('click', () => {
        const value = control.getAttribute('aria-checked') !== 'true'
        saveSettings({ [key]: value })
      })
    } else if (control.classList.contains('segmented')) {
      $$('button', control).forEach((button) => {
        button.addEventListener('click', () => {
          const raw = button.dataset.value
          const value = /^\d+$/.test(raw) ? Number(raw) : raw
          saveSettings({ [key]: value })
        })
      })
    }
  })

  ;[
    els.cfgAppId,
    els.cfgAsset,
    els.cfgClientId,
    els.cfgYoutubeKey,
  ]
    .filter(Boolean)
    .forEach((input) => {
    input.addEventListener('input', scheduleSaveText)
    input.addEventListener('change', saveTextFields)
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault()
        clearTimeout(saveTimer)
        saveTextFields()
        input.blur()
        showToast('Сохранено')
      }
    })
  })

  els.discordReconnect.addEventListener('click', async () => {
    if (!state.settings.discordEnabled) {
      showToast('Сначала включи активность в Discord')
      return
    }
    els.discordReconnect.disabled = true
    try {
      await saveTextFields()
      await api.rpcReconnect()
      setTimeout(refreshDiscordStatus, 700)
      showToast('Переподключаю Discord…')
    } finally {
      setTimeout(() => (els.discordReconnect.disabled = false), 1200)
    }
  })

  els.scRefresh.addEventListener('click', async () => {
    els.scRefresh.disabled = true
    els.scStatus.textContent = 'Получаю новый client_id…'
    try {
      const result = await api.refreshClientId()
      if (result && result.ok && result.payload) applyPayload(result.payload)
      else showToast('Не удалось обновить: ' + ((result && result.error) || 'ошибка'))
    } catch (err) {
      showToast('Не удалось обновить: ' + ((err && err.message) || 'ошибка'))
    } finally {
      els.scRefresh.disabled = false
    }
  })

  els.scVerify.addEventListener('click', async () => {
    els.scVerify.disabled = true
    els.scVerify.textContent = 'Проверяю…'
    els.scStatus.textContent = 'Отправляю тестовый запрос…'
    els.scDot.classList.remove('on', 'err')
    try {
      const result = await api.search('lofi')
      if (!result || !result.tracks.length) throw new Error('пустой ответ')
      els.scDot.classList.add('on')
      els.scStatus.textContent = `Ключ работает · найдено ${result.tracks.length} треков`
    } catch (err) {
      els.scDot.classList.add('err')
      els.scStatus.textContent = 'Ключ не работает: ' + ((err && err.message) || 'ошибка')
    } finally {
      els.scVerify.disabled = false
      els.scVerify.textContent = 'Проверить'
    }
  })

  els.ytVerify.addEventListener('click', async () => {
    els.ytVerify.disabled = true
    els.ytVerify.textContent = 'Проверяю…'
    els.ytDot.classList.remove('on', 'err')
    els.ytStatus.textContent = 'Проверяю поиск YouTube…'
    try {
      await saveTextFields()
      const youtube = (await api.youtubeSearch('lofi')) || {}
      if (youtube.error) throw new Error(youtube.error)
      const count = (youtube.tracks || []).length
      els.ytDot.classList.add('on')
      if (youtube.warning) {
        els.ytStatus.textContent =
          `Ключ не сработал: ${youtube.warning}. Используется встроенный поиск` +
          (count ? ` · найдено ${count} видео` : '')
      } else if (youtube.mode === 'api') {
        els.ytStatus.textContent = count
          ? `Официальный API работает · найдено ${count} видео`
          : 'Официальный API работает, но по тестовому запросу ничего не найдено'
      } else {
        els.ytStatus.textContent = count
          ? `Встроенный поиск работает · найдено ${count} видео`
          : 'Встроенный поиск работает, но по тестовому запросу ничего не найдено'
      }
    } catch (err) {
      els.ytDot.classList.remove('on')
      els.ytDot.classList.add('err')
      els.ytStatus.textContent = 'YouTube не работает: ' + ((err && err.message) || 'ошибка')
    } finally {
      els.ytVerify.disabled = false
      els.ytVerify.textContent = 'Проверить'
    }
  })

  els.ytHelp.addEventListener('click', () => {
    api
      .openExternal('https://console.cloud.google.com/apis/library/youtube.googleapis.com')
      .catch(() => showToast('Не удалось открыть браузер'))
  })

  els.resetSettings.addEventListener('click', async () => {
    try {
      const payload = await api.settingsReset()
      applyPayload(payload)
      resetCustomizer()
      showToast('Настройки сброшены')
    } catch {
      showToast('Не удалось сбросить настройки')
    }
  })

  els.openConfig.addEventListener('click', () => api.openConfigFolder().catch(() => {}))

  els.settingsView.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      closeSettings()
    }
  })
}

/* ------------------------------------------------------------------- UI */

function wireAudio() {
  audio.volume = state.volume
  els.vol.value = String(state.volume)

  audio.addEventListener('play', () => {
    if (isYouTubeTrack(state.track)) return
    setPlayingState(true)
    if (customizer.visualizer !== 'off') primeVisualizer()
    syncEqualizerAudio()
    updateMediaSessionPosition(true)
  })

  audio.addEventListener('pause', () => {
    if (isYouTubeTrack(state.track)) return
    clearStreamWatchdog()
    setPlayingState(false)
  })

  audio.addEventListener('playing', () => {
    clearStreamWatchdog()
    if (streamSession) streamSession.recovering = false
    if (state.clipOpen) syncClipPlayback(true)
  })

  audio.addEventListener('waiting', () => {
    if (!state.clipOpen || !clipPlayer.ready) return
    if (clipPlayer.playing) {
      clipPlayer.playing = false
      clipSend({ action: 'pause' })
    }
  })

  audio.addEventListener('seeked', () => {
    if (state.clipOpen) syncClipPlayback(true)
  })

  audio.addEventListener('error', () => {
    if (isYouTubeTrack(state.track)) return
    if (!audio.error || hls || !streamSession) return
    if (lastStreamUrl && audio.currentSrc && audio.currentSrc !== lastStreamUrl) return
    recoverPlayback(playToken, 'media')
  })

  audio.addEventListener('timeupdate', () => {
    if (isYouTubeTrack(state.track)) return
    const ms = audio.currentTime * 1000
    setProgress(ms)
    if (state.lyricsOpen) syncLyricsTime(ms)
    if (state.commentsOpen) updateCommentsTimeChip()
    updateMediaSessionPosition()
  })

  document.addEventListener('visibilitychange', () => {
    syncVisualizerLoop()
    updateVizStatus()
    if (!state.clipOpen) return
    if (document.hidden) destroyClipPlayer()
    else resumeClipPlayer()
  })

  audio.addEventListener('loadedmetadata', () => {
    if (isYouTubeTrack(state.track)) return
    if (isFinite(audio.duration) && audio.duration > 0) {
      state.duration = audio.duration * 1000
      els.dur.textContent = fmtTime(state.duration)
    }
    if (state.pendingSeek != null) {
      const ratio = state.pendingSeek
      state.pendingSeek = null
      try {
        audio.currentTime = ratio * (audio.duration || 0)
      } catch {}
    }
    syncEqualizerAudio()
    updateMediaSessionPosition(true)
  })

  audio.addEventListener('ended', () => {
    if (isYouTubeTrack(state.track)) return
    if (state.settings.repeat) {
      audio.currentTime = 0
      audio.play().catch(onPlayError)
    } else if (state.settings.autoplayNext) {
      playNext(true)
    } else {
      els.play.innerHTML = ICON.play
      setPlayingState(false)
    }
  })

  window.addEventListener('message', onYouTubeMessage)
  window.addEventListener('message', onClipMessage)
}

function wireControls() {
  els.play.addEventListener('click', togglePlay)
  els.next.addEventListener('click', () => playNext(false))
  els.prev.addEventListener('click', playPrev)
  els.likeBtn.addEventListener('click', toggleLike)

  els.repeat.addEventListener('click', () => {
    const value = !state.settings.repeat
    saveSettings({ repeat: value })
    showToast(value ? 'Повтор включён' : 'Повтор выключен')
  })

  if (els.shuffle) {
    els.shuffle.addEventListener('click', () => {
      const enabled = !state.settings.shuffle
      if (enabled && state.queue.length > 1) {
        const current = state.queue[state.qi] || null
        const rest = state.queue.filter((_, index) => index !== state.qi)
        state.queue = current ? [current, ...shuffleArray(rest)] : shuffleArray(rest)
        state.qi = current ? 0 : -1
      }
      saveSettings({ shuffle: enabled })
      showToast(enabled ? 'Перемешивание включено' : 'Перемешивание выключено')
    })
  }

  els.vol.addEventListener('input', () => {
    state.volume = clamp(Number(els.vol.value), 0, 1)
    audio.volume = state.volume
    if (isYouTubeTrack(state.track)) {
      ytSend({ action: 'volume', volume: Math.round(state.volume * 100) })
    }
    localStorage.setItem('sc_volume', String(state.volume))
  })

  els.wave.addEventListener('click', (event) => {
    if (!state.track || !state.duration) return
    const rect = els.wave.getBoundingClientRect()
    const ratio = clamp((event.clientX - rect.left) / rect.width, 0, 1)
    seekTo(ratio * state.duration)
  })

  els.searchBtn.addEventListener('click', () => doSearch())
  els.q.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      doSearch()
    }
  })

  els.homeBtn.addEventListener('click', () => {
    state.backStack = []
    showHome()
  })

  els.navHome.addEventListener('click', () => {
    state.backStack = []
    showHome()
  })
  els.navWave.addEventListener('click', () => {
    state.backStack = []
    showWave()
  })
  els.navLikes.addEventListener('click', () => {
    state.backStack = []
    showLikes()
  })
  els.pageBack.addEventListener('click', goBack)

  document.addEventListener('click', (event) => {
    const link = event.target.closest('.artist-link')
    if (link) {
      event.preventDefault()
      event.stopPropagation()
      const userId = link.dataset.user
      if (userId) openProfile(userId)
      return
    }

    if (!event.target.closest('.pf-menu, .pf-more')) {
      $$('.pf-menu').forEach((menu) => { menu.hidden = true })
    }
  })
  els.waveRefresh.addEventListener('click', () => syncWave({ force: true }))
  els.waveCta.addEventListener('click', () => showWave({ autoplay: true }))
  els.accountBtn.addEventListener('click', openAccount)
  els.accClose.addEventListener('click', closeAccount)
  els.syncLikes.addEventListener('click', () => syncLikes({ force: true }))
  els.accountView.addEventListener('click', (event) => {
    if (event.target === els.accountView) closeAccount()
  })

  els.clearRecent.addEventListener('click', () => {
    writeRecent([])
    renderRecent([])
    showToast('История очищена')
  })

  els.chips.addEventListener('click', (event) => {
    const chip = event.target.closest('.chip')
    if (chip) doSearch(chip.dataset.genre || chip.textContent)
  })

  els.minBtn.addEventListener('click', () => api.windowAction('minimize'))
  els.maxBtn.addEventListener('click', () => api.windowAction('maximize'))
  els.closeBtn.addEventListener('click', () => api.windowAction('close'))

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      const openMenus = $$('.pf-menu').filter((menu) => !menu.hidden)
      if (openMenus.length) {
        event.preventDefault()
        openMenus.forEach((menu) => { menu.hidden = true })
        return
      }
    }
    if (event.key === 'Escape' && state.profileSheet) {
      event.preventDefault()
      closeProfileSheet()
      return
    }
    if (event.key === 'Escape' && !els.accountView.hidden) {
      event.preventDefault()
      closeAccount()
      return
    }
    if (!els.accountView.hidden) return

    if (event.key === 'Escape' && state.commentsOpen) {
      event.preventDefault()
      closeComments()
      return
    }

    if (event.key === 'Escape' && state.clipOpen) {
      if (document.fullscreenElement) return
      event.preventDefault()
      closeClip()
      return
    }

    if (event.key === 'Escape' && state.lyricsOpen && !els.lyricsEditor.hidden) {
      event.preventDefault()
      closeLyricsEditor()
      return
    }

    if (event.key === 'Escape' && state.lyricsOpen) {
      event.preventDefault()
      closeLyrics()
      return
    }

    if (event.key === 'Escape' && els.eqPopover && !els.eqPopover.hidden) {
      event.preventDefault()
      setEqPopoverOpen(false)
      return
    }

    if (state.lyricsOpen) {
      const tag = (event.target && event.target.tagName) || ''
      if (tag !== 'INPUT' && tag !== 'TEXTAREA') return
    }

    const tag = (event.target && event.target.tagName) || ''
    if (tag === 'INPUT' || tag === 'TEXTAREA') return
    if (event.target.closest('button, a, [role="button"], [contenteditable="true"]')) return

    if (event.key === 'Escape' && state.settingsOpen) {
      event.preventDefault()
      closeSettings()
      return
    }
    if (state.settingsOpen) return

    if (event.code === 'Space') {
      event.preventDefault()
      togglePlay()
    } else if (event.code === 'ArrowRight') {
      event.preventDefault()
      seekTo(trackPositionMs() + state.settings.seekStep * 1000)
    } else if (event.code === 'ArrowLeft') {
      event.preventDefault()
      seekTo(trackPositionMs() - state.settings.seekStep * 1000)
    } else if (event.code === 'ArrowUp') {
      event.preventDefault()
      els.vol.value = String(clamp(state.volume + 0.05, 0, 1))
      els.vol.dispatchEvent(new Event('input'))
    } else if (event.code === 'ArrowDown') {
      event.preventDefault()
      els.vol.value = String(clamp(state.volume - 0.05, 0, 1))
      els.vol.dispatchEvent(new Event('input'))
    } else if (event.key === '/') {
      event.preventDefault()
      els.q.focus()
    }
  })
}

function buildChips() {
  const fragment = document.createDocumentFragment()
  GENRES.forEach((genre) => {
    const chip = document.createElement('button')
    chip.className = 'chip'
    chip.dataset.genre = genre
    chip.textContent = genre
    fragment.appendChild(chip)
  })
  els.chips.replaceChildren(fragment)
}

/* ------------------------------------------------------------------- rpc */

function applyRpcState(rpcState) {
  state.rpc = rpcState || null
  if (rpcState && rpcState.connected) syncRpc()
  if (state.settingsOpen) refreshDiscordStatus()
}

api.onRpcState(applyRpcState)
api.onOpenSettings((section) => openSettings(section || 'launcher'))

/* ------------------------------------------------------------------ init */

async function loadAccount() {
  try {
    state.account = (await api.accountGet()) || null
  } catch {
    state.account = null
  }

  const cached = readLikesCache()
  if (state.account && cached && String(cached.userId) === String(state.account.id)) {
    state.likes = cached.tracks || []
    state.likesAt = cached.at || 0
    state.likesLoaded = true
  }

  const cachedPlaylistLikes = readPlaylistLikesCache()
  if (
    state.account &&
    cachedPlaylistLikes &&
    String(cachedPlaylistLikes.userId) === String(state.account.id)
  ) {
    state.likedPlaylistIds = new Set(cachedPlaylistLikes.ids)
    state.playlistLikesAt = cachedPlaylistLikes.at || 0
    if (cachedPlaylistLikes.playlists.length) {
      state.libraryLikedPlaylists = cachedPlaylistLikes.playlists
    }
  }

  const cachedWave = readWaveCache()
  if (state.account && cachedWave && String(cachedWave.userId) === String(state.account.id)) {
    state.wave = cachedWave.tracks || []
    state.waveSeeds = cachedWave.seeds || []
    state.waveTotalLikes = cachedWave.totalLikes || 0
    state.waveAt = cachedWave.at || 0
    state.waveLoaded = true
    state.waveNeedsRefresh = state.wave.length > 0
  }

  renderAccountChip()
  renderWaveCta()
  setTabs()
  syncLikeStatus(state.track)
  syncVisiblePlaylistLikes()

  if (state.account) syncLikes({ force: true, silent: true })
}

function init() {
  try {
    localStorage.removeItem('sc_lyrics_ai_v1')
  } catch {}
  buildChips()
  buildPresets()
  buildThemes()
  buildAccents()
  buildBackgrounds()
  buildVizBars()
  wireAudio()
  wireControls()
  wireEqualizer()
  setupMediaSession()
  wireLyrics()
  wireClip()
  wireComments()
  wireCustomizer()
  wireSettings()
  wireUpdates()
  wireAppearance()
  initFxEngine()
  applyCustomizer()
  applyAppearance()
  renderRecent()
  markRows()
  els.dur.textContent = '0:00'
  selectSection('appearance')

  if (state.volume === 0) {
    state.volume = 0.8
    els.vol.value = '0.8'
    audio.volume = 0.8
  }

  refreshSettings().catch(() => {})

  loadAccount()

  api
    .clientId()
    .then(() => refreshSettings())
    .catch(() => {
      showToast('Не удалось получить client_id. Открой настройки → SoundCloud.')
    })

  api
    .rpcStatus()
    .then(applyRpcState)
    .catch(() => {})

  setTimeout(() => {
    checkForAppUpdates().catch(() => {})
  }, 3000)
}

init()
