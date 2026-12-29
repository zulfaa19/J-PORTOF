import { computed, reactive, watch } from 'vue'
import { PORTFOLIO } from '@/data/portfolio'
import { getWallpaper } from '@/data/wallpapers'

export type AppId =
  | 'projects'
  | 'about'
  | 'resume'
  | 'experience'
  | 'notes'
  | 'terminal'
  | 'mail'
  | 'safari'
  | 'vscode'
  | 'settings'
  | 'gallery'

export type MenuId = 'brand' | 'app' | 'file' | 'edit' | 'view' | 'go' | 'window' | 'help' | null
export type FontChoice = 'jakarta' | 'inter' | 'geist'
export type LangChoice = 'en' | 'id'
export type PowerState = 'active' | 'sleeping' | 'locked'

export interface AppMeta {
  id: AppId
  name: string
  title: string
  icon: string
  defaultWidth: number
  defaultHeight: number
  minWidth: number
  minHeight: number
}

export const APP_REGISTRY: Record<AppId, AppMeta> = {
  projects: {
    id: 'projects',
    name: 'Finder',
    title: 'Projects — Finder',
    icon: './macos-icons/folder.png',
    defaultWidth: 940,
    defaultHeight: 610,
    minWidth: 540,
    minHeight: 380,
  },
  about: {
    id: 'about',
    name: 'About Me',
    title: 'About Isnaini Zulfa',
    icon: './macos-icons/contacts.png',
    defaultWidth: 820,
    defaultHeight: 590,
    minWidth: 480,
    minHeight: 380,
  },
  resume: {
    id: 'resume',
    name: 'Preview',
    title: 'CV.pdf',
    icon: './macos-icons/pdf.png',
    defaultWidth: 820,
    defaultHeight: 640,
    minWidth: 480,
    minHeight: 380,
  },
  experience: {
    id: 'experience',
    name: 'Pengalaman',
    title: 'KKN UM-BBM & Organisasi',
    icon: './macos-icons/folder-documents.png',
    defaultWidth: 900,
    defaultHeight: 610,
    minWidth: 520,
    minHeight: 380,
  },
  notes: {
    id: 'notes',
    name: 'Notes',
    title: 'Notes',
    icon: './macos-icons/notes.png',
    defaultWidth: 740,
    defaultHeight: 520,
    minWidth: 440,
    minHeight: 340,
  },
  terminal: {
    id: 'terminal',
    name: 'Terminal',
    title: 'isnaini@porto-mac — zsh',
    icon: './macos-icons/terminal.png',
    defaultWidth: 720,
    defaultHeight: 460,
    minWidth: 420,
    minHeight: 280,
  },
  mail: {
    id: 'mail',
    name: 'Mail',
    title: 'Mail',
    icon: './macos-icons/mail.png',
    defaultWidth: 780,
    defaultHeight: 540,
    minWidth: 460,
    minHeight: 360,
  },
  safari: {
    id: 'safari',
    name: 'Safari',
    title: 'Safari — Portfolio Web',
    icon: './macos-icons/safari.png',
    defaultWidth: 960,
    defaultHeight: 640,
    minWidth: 500,
    minHeight: 380,
  },
  vscode: {
    id: 'vscode',
    name: 'VSCodium',
    title: 'VSCodium — portfolio-data',
    icon: './macos-icons/vscode.png',
    defaultWidth: 880,
    defaultHeight: 560,
    minWidth: 500,
    minHeight: 340,
  },
  settings: {
    id: 'settings',
    name: 'System Settings',
    title: 'System Settings',
    icon: './macos-icons/settings.png',
    defaultWidth: 780,
    defaultHeight: 560,
    minWidth: 500,
    minHeight: 380,
  },
  gallery: {
    id: 'gallery',
    name: 'Galeri',
    title: 'Galeri Karya',
    icon: './macos-icons/town.svg',
    defaultWidth: 920,
    defaultHeight: 600,
    minWidth: 500,
    minHeight: 380,
  },
}

export interface WindowInstance {
  id: AppId
  x: number
  y: number
  width: number
  height: number
  zIndex: number
  isMinimized: boolean
  isMaximized: boolean
  prevRect?: { x: number; y: number; width: number; height: number }
}

export interface NoteItem {
  id: string
  title: string
  content: string
  updatedAt: string
}

export interface TrashItem {
  id: string
  label: string
  sizeLabel: string
  icon: string
  noteEn: string
  noteId: string
  actionAppId?: AppId
  actionLabelEn?: string
  actionLabelId?: string
}

export interface OsNotification {
  id: string
  appName: string
  appIcon: string
  title: string
  body: string
  time: string
  actionAppId?: AppId
}

export interface WidgetRect {
  id: WidgetId
  x: number
  y: number
  w: number
  h: number
  minW: number
  minH: number
  visible: boolean
}

export type WidgetId = 'activity' | 'weather' | 'clock' | 'profile' | 'music' | 'pinned' | 'memo'

export interface LightboxPayload {
  title: string
  desc?: string
  image: string
  url?: string
  buttonText?: string
}

const STORAGE_KEYS = {
  settings: 'portomac_settings_v1',
  notes: 'portomac_notes_v1',
  memo: 'portomac_memo_v1',
  tourSeen: 'portomac_quick_tour_seen',
}

export function hasSeenQuickTour(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEYS.tourSeen) === 'true'
  } catch {
    return false
  }
}

function getDefaultWidgets(viewportWidth: number): Record<WidgetId, WidgetRect> {
  if (viewportWidth >= 1200) {
    // Matches capture/screenshot-1440.png top row + second row geometry cleanly
    return {
      activity: { id: 'activity', x: 12, y: 12, w: 196, h: 196, minW: 168, minH: 170, visible: true },
      weather: { id: 'weather', x: 222, y: 12, w: 186, h: 186, minW: 168, minH: 170, visible: true },
      clock: { id: 'clock', x: 422, y: 12, w: 186, h: 186, minW: 156, minH: 156, visible: true },
      profile: { id: 'profile', x: 622, y: 12, w: 186, h: 196, minW: 168, minH: 176, visible: true },
      music: { id: 'music', x: 822, y: 12, w: 394, h: 192, minW: 280, minH: 164, visible: true },
      pinned: { id: 'pinned', x: 12, y: 222, w: 368, h: 184, minW: 260, minH: 156, visible: true },
      memo: { id: 'memo', x: 394, y: 222, w: 368, h: 154, minW: 240, minH: 132, visible: true },
    }
  }
  // Matches capture/screenshot-768.png layout cleanly (3 widgets across row 1)
  return {
    activity: { id: 'activity', x: 16, y: 12, w: 196, h: 196, minW: 168, minH: 170, visible: true },
    weather: { id: 'weather', x: 224, y: 12, w: 186, h: 186, minW: 168, minH: 170, visible: true },
    clock: { id: 'clock', x: 422, y: 12, w: 186, h: 186, minW: 156, minH: 156, visible: true },
    profile: { id: 'profile', x: 16, y: 222, w: 186, h: 196, minW: 168, minH: 176, visible: true },
    music: { id: 'music', x: 214, y: 222, w: 394, h: 192, minW: 280, minH: 164, visible: true },
    pinned: { id: 'pinned', x: 16, y: 432, w: 368, h: 184, minW: 260, minH: 156, visible: true },
    memo: { id: 'memo', x: 16, y: 630, w: 368, h: 154, minW: 240, minH: 132, visible: true },
  }
}

const DEFAULT_NOTES: NoteItem[] = [
  {
    id: 'quick-memo',
    title: 'Quick Memo',
    content:
      'Setiap proyek adalah ruang belajar. Terus eksplorasi ide, desain pembelajaran, dan solusi digital yang bermakna.',
    updatedAt: 'Synced with widget',
  },
  {
    id: 'about-summary',
    title: 'Ringkasan Profil',
    content: `${PORTFOLIO.profile.fullName}\n${PORTFOLIO.profile.program} — ${PORTFOLIO.profile.university}\nSemester ${PORTFOLIO.profile.semester} · IPK ${PORTFOLIO.profile.gpa}\n${PORTFOLIO.profile.organization} (${PORTFOLIO.profile.organizationPeriods})`,
    updatedAt: '29 Dec 2026',
  },
  {
    id: 'kkn-notes',
    title: 'Catatan KKN UM-BBM',
    content: `Staf PDD — Akun IG ${PORTFOLIO.experiences.kkn.instagramHandle}\nScriptwriter & voice over video profil Desa Maguan.\nVideo editor profil Kampung KB Desa Maguan.\n\n12 Highlight:\n- ${PORTFOLIO.experiences.kkn.highlights.join('\n- ')}`,
    updatedAt: '29 Dec 2026',
  },
  {
    id: 'heyzine-links',
    title: 'Daftar E-Modul Heyzine',
    content: PORTFOLIO.projects.ebooks
      .map((e, i) => `${i + 1}. ${e.title} (${e.badge})\n   ${e.heyzineUrl}`)
      .concat([
        `5. ${PORTFOLIO.projects.personalColorTraining.title}\n   ${PORTFOLIO.projects.personalColorTraining.heyzineUrl}`,
      ])
      .join('\n\n'),
    updatedAt: '29 Dec 2026',
  },
]

const DEFAULT_TRASH: TrashItem[] = [
  {
    id: 'egg-cv-final',
    label: 'CV_final_v2_REALLY_FINAL.pdf',
    sizeLabel: '420 KB',
    icon: './macos-icons/pdf.png',
    noteEn: 'Nice try — the real, up-to-date resume is right on the desktop.',
    noteId: 'Hampir kena — CV asli terbaru ada langsung di desktop.',
    actionAppId: 'resume',
    actionLabelEn: 'Open CV.pdf',
    actionLabelId: 'Buka CV.pdf',
  },
  {
    id: 'egg-draft-poster',
    label: 'poster-revisi-ke-9.fig',
    sizeLabel: '18.4 MB',
    icon: './macos-icons/folder.png',
    noteEn: 'Old layout draft before settling on the final palette.',
    noteId: 'Draf layout lama sebelum memilih palet warna final.',
    actionAppId: 'projects',
    actionLabelEn: 'Open Projects',
    actionLabelId: 'Buka Projects',
  },
  {
    id: 'egg-script-notes',
    label: 'vo-take-01-bloopers.txt',
    sizeLabel: '12 KB',
    icon: './macos-icons/notes.png',
    noteEn: 'Unused voice-over takes from Desa Maguan profile video.',
    noteId: 'Take voice-over awal untuk video profil Desa Maguan.',
  },
]

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

const savedSettings = loadJson<Partial<{
  theme: 'dark' | 'light'
  font: FontChoice
  wallpaperId: string
  animateWallpaper: boolean
  brightness: number
  muted: boolean
  language: LangChoice
}>>(STORAGE_KEYS.settings, {})

const savedNotes = loadJson<NoteItem[]>(STORAGE_KEYS.notes, DEFAULT_NOTES)
const initialViewportW = typeof window !== 'undefined' ? window.innerWidth : 1440

export const osState = reactive({
  // Settings
  theme: (savedSettings.theme ?? 'dark') as 'dark' | 'light',
  font: (savedSettings.font ?? 'jakarta') as FontChoice,
  wallpaperId: savedSettings.wallpaperId ?? 'prism',
  animateWallpaper: savedSettings.animateWallpaper ?? true,
  brightness: savedSettings.brightness ?? 100,
  muted: savedSettings.muted ?? false,
  language: (savedSettings.language ?? 'en') as LangChoice,
  settingsTab: 'appearance' as 'appearance' | 'wallpaper' | 'widgets' | 'displays' | 'about',
  mailUnread: 1,

  // Window manager
  windows: [] as WindowInstance[],
  activeAppId: null as AppId | null,
  zIndexCounter: 40,
  launchingAppId: null as AppId | null,

  // Cross-app initial states
  projectsCategory: 'all' as string,
  experienceTab: 'kkn' as 'kkn' | 'college',
  selectedNoteId: savedNotes[0]?.id ?? 'quick-memo',
  lightbox: null as LightboxPayload | null,

  // Menus & overlays
  openMenuId: null as MenuId,
  spotlightOpen: false,
  controlCenterOpen: false,
  notificationCenterOpen: false,
  launchpadOpen: false,
  trashOpen: false,
  powerState: 'active' as PowerState,
  quickStartOpen: false,
  quickStartStep: 0 as 0 | 1 | 2,
  islandExpanded: false,
  contextMenu: null as { x: number; y: number } | null,

  // Widgets
  widgets: getDefaultWidgets(initialViewportW),
  weatherUnit: 'C' as 'C' | 'F',
  weatherGlass: 'Auto' as 'Auto' | 'Clear' | 'Frosted',
  weatherDetails: false,
  weatherHourIndex: 0,
  weatherMenuOpen: false,

  // Notes synced with Quick Memo
  notes: savedNotes,

  // Music player (offline Web Audio gentle chord pad)
  activeTrackIndex: 0,
  isPlaying: false,
  musicTab: 'now' as 'now' | 'recent',
  musicVideoMode: false,
  musicProgress: 0,
  musicVolume: 0.65,
  musicShuffle: false,
  musicRepeat: false,

  // Trash & notifications
  trashItems: [...DEFAULT_TRASH] as TrashItem[],
  notifications: [
    {
      id: 'welcome-notif',
      appName: 'Portfolio OS',
      appIcon: './macos-icons/finder.png',
      title: 'Selamat datang di Porto Mac',
      body: 'Semua aset & portofolio Isnaini Zulfa siap dijelajahi offline.',
      time: 'Baru saja',
      actionAppId: 'projects',
    },
    {
      id: 'cv-notif',
      appName: 'Preview',
      appIcon: './macos-icons/pdf.png',
      title: 'CV.pdf tersedia',
      body: 'Klik 2× CV.pdf di desktop untuk melihat ringkasan akademik & pengalaman.',
      time: '1m lalu',
      actionAppId: 'resume',
    },
  ] as OsNotification[],
  toast: null as OsNotification | null,
})

// Offline gentle chord synth engine (zero network calls)
let audioCtx: AudioContext | null = null
let activeOscs: OscillatorNode[] = []
let masterGain: GainNode | null = null
let playbackTimer: number | null = null

function stopAudioNodes() {
  for (const osc of activeOscs) {
    try {
      osc.stop()
      osc.disconnect()
    } catch {
      // ignore already stopped
    }
  }
  activeOscs = []
}

function startSynthChord() {
  if (typeof window === 'undefined') return
  try {
    if (!audioCtx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!Ctx) return
      audioCtx = new Ctx()
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {})
    }
    stopAudioNodes()
    const track = PORTFOLIO.playlist[osState.activeTrackIndex] ?? PORTFOLIO.playlist[0]
    masterGain = audioCtx.createGain()
    const gainValue = osState.muted ? 0 : Math.min(0.08, osState.musicVolume * 0.08)
    masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime)
    masterGain.gain.exponentialRampToValueAtTime(Math.max(0.0001, gainValue), audioCtx.currentTime + 0.6)
    const filter = audioCtx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 620
    masterGain.connect(filter)
    filter.connect(audioCtx.destination)
    for (const freq of track.chordHz) {
      const osc = audioCtx.createOscillator()
      osc.type = 'triangle'
      osc.frequency.value = freq
      osc.connect(masterGain)
      osc.start()
      activeOscs.push(osc)
    }
  } catch {
    // Web Audio unavailable in headless browser; UI playback progress still works cleanly
  }
}

function syncAudioVolume() {
  if (audioCtx && masterGain) {
    const val = osState.muted ? 0.0001 : Math.max(0.0001, osState.musicVolume * 0.08)
    masterGain.gain.setTargetAtTime(val, audioCtx.currentTime, 0.08)
  }
}

function startProgressTimer() {
  if (playbackTimer !== null) return
  playbackTimer = window.setInterval(() => {
    if (!osState.isPlaying) return
    const track = PORTFOLIO.playlist[osState.activeTrackIndex] ?? PORTFOLIO.playlist[0]
    if (osState.musicProgress + 1 >= track.durationSec) {
      if (osState.musicRepeat) {
        osState.musicProgress = 0
      } else {
        nextTrack()
      }
    } else {
      osState.musicProgress += 1
    }
  }, 1000)
}

function stopProgressTimer() {
  if (playbackTimer !== null) {
    clearInterval(playbackTimer)
    playbackTimer = null
  }
}

export const currentWallpaper = computed(() => getWallpaper(osState.wallpaperId))
export const activeAppName = computed(() => {
  if (!osState.activeAppId) return 'Finder'
  return APP_REGISTRY[osState.activeAppId]?.name ?? 'Finder'
})
export const quickMemoNote = computed(() => {
  return osState.notes.find((n) => n.id === 'quick-memo') ?? osState.notes[0]
})
export const activeTrack = computed(() => PORTFOLIO.playlist[osState.activeTrackIndex] ?? PORTFOLIO.playlist[0])

export function applyDocumentTheme() {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  if (osState.theme === 'dark') {
    root.classList.add('dark')
    root.style.colorScheme = 'dark'
  } else {
    root.classList.remove('dark')
    root.style.colorScheme = 'light'
  }
  root.setAttribute('data-font', osState.font)
}

watch(
  () => ({
    theme: osState.theme,
    font: osState.font,
    wallpaperId: osState.wallpaperId,
    animateWallpaper: osState.animateWallpaper,
    brightness: osState.brightness,
    muted: osState.muted,
    language: osState.language,
  }),
  (val) => {
    applyDocumentTheme()
    syncAudioVolume()
    try {
      localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(val))
    } catch {
      // ignore storage quota errors
    }
  },
  { deep: true }
)

watch(
  () => osState.notes,
  (val) => {
    try {
      localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(val))
    } catch {
      // ignore
    }
  },
  { deep: true }
)

export function dismissQuickStart() {
  osState.quickStartOpen = false
  try {
    localStorage.setItem(STORAGE_KEYS.tourSeen, 'true')
  } catch {
    // ignore storage quota errors
  }
}

export function closeAllMenus() {
  osState.openMenuId = null
  osState.controlCenterOpen = false
  osState.notificationCenterOpen = false
  osState.trashOpen = false
  osState.weatherMenuOpen = false
  osState.contextMenu = null
  osState.islandExpanded = false
}

export function pushNotification(n: Omit<OsNotification, 'id' | 'time'>) {
  const notif: OsNotification = {
    ...n,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    time: 'Baru saja',
  }
  osState.notifications.unshift(notif)
  if (osState.notifications.length > 10) osState.notifications.pop()
  osState.toast = notif
  window.setTimeout(() => {
    if (osState.toast?.id === notif.id) osState.toast = null
  }, 3600)
}

export function openApp(appId: AppId, opts?: { category?: string; tab?: 'kkn' | 'college'; settingsTab?: typeof osState.settingsTab }) {
  closeAllMenus()
  if (osState.quickStartOpen) dismissQuickStart()
  osState.launchpadOpen = false
  if (appId === 'projects' && opts?.category) osState.projectsCategory = opts.category
  if (appId === 'experience' && opts?.tab) osState.experienceTab = opts.tab
  if (appId === 'settings' && opts?.settingsTab) osState.settingsTab = opts.settingsTab
  if (appId === 'mail') osState.mailUnread = 0

  osState.launchingAppId = appId
  window.setTimeout(() => {
    if (osState.launchingAppId === appId) osState.launchingAppId = null
  }, 440)

  const existing = osState.windows.find((w) => w.id === appId)
  if (existing) {
    existing.isMinimized = false
    existing.zIndex = ++osState.zIndexCounter
    osState.activeAppId = appId
    return
  }

  const meta = APP_REGISTRY[appId]
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1440
  const vh = typeof window !== 'undefined' ? window.innerHeight : 900
  const desktopH = Math.max(360, vh - 32 - 84)
  const w = Math.min(meta.defaultWidth, vw - 24)
  const h = Math.min(meta.defaultHeight, desktopH - 16)
  const offset = (osState.windows.length % 6) * 26
  const x = Math.max(12, Math.min(vw - w - 12, Math.round((vw - w) / 2) + offset - 30))
  const y = Math.max(12, Math.min(desktopH - h, Math.round((desktopH - h) / 2) + offset - 10))

  osState.windows.push({
    id: appId,
    x,
    y,
    width: w,
    height: h,
    zIndex: ++osState.zIndexCounter,
    isMinimized: false,
    isMaximized: false,
  })
  osState.activeAppId = appId
}

export function focusWindow(appId: AppId) {
  const win = osState.windows.find((w) => w.id === appId)
  if (!win) return
  win.zIndex = ++osState.zIndexCounter
  osState.activeAppId = appId
}

export function closeWindow(appId: AppId) {
  osState.windows = osState.windows.filter((w) => w.id !== appId)
  if (osState.activeAppId === appId) {
    const visible = [...osState.windows].filter((w) => !w.isMinimized).sort((a, b) => b.zIndex - a.zIndex)
    osState.activeAppId = visible[0]?.id ?? null
  }
}

export function minimizeWindow(appId: AppId) {
  const win = osState.windows.find((w) => w.id === appId)
  if (!win) return
  win.isMinimized = true
  if (osState.activeAppId === appId) {
    const visible = [...osState.windows].filter((w) => !w.isMinimized).sort((a, b) => b.zIndex - a.zIndex)
    osState.activeAppId = visible[0]?.id ?? null
  }
}

export function toggleMaximizeWindow(appId: AppId) {
  const win = osState.windows.find((w) => w.id === appId)
  if (!win) return
  if (win.isMaximized && win.prevRect) {
    win.x = win.prevRect.x
    win.y = win.prevRect.y
    win.width = win.prevRect.width
    win.height = win.prevRect.height
    win.isMaximized = false
  } else {
    win.prevRect = { x: win.x, y: win.y, width: win.width, height: win.height }
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1440
    const vh = typeof window !== 'undefined' ? window.innerHeight : 900
    win.x = 8
    win.y = 8
    win.width = vw - 16
    win.height = Math.max(300, vh - 32 - 86)
    win.isMaximized = true
  }
  focusWindow(appId)
}

export function resetWidgets(viewportWidth?: number) {
  const w = viewportWidth ?? (typeof window !== 'undefined' ? window.innerWidth : 1440)
  osState.widgets = getDefaultWidgets(w)
}

export function toggleWidgetVisibility(id: WidgetId) {
  osState.widgets[id].visible = !osState.widgets[id].visible
}

export function updateQuickMemo(content: string) {
  const target = osState.notes.find((n) => n.id === 'quick-memo')
  if (target) {
    target.content = content
    target.updatedAt = 'Baru saja'
  }
}

export function addNote() {
  const id = `note-${Date.now()}`
  osState.notes.unshift({
    id,
    title: 'Catatan Baru',
    content: '',
    updatedAt: 'Baru saja',
  })
  osState.selectedNoteId = id
}

export function deleteNote(id: string) {
  if (id === 'quick-memo') return
  osState.notes = osState.notes.filter((n) => n.id !== id)
  if (osState.selectedNoteId === id) {
    osState.selectedNoteId = osState.notes[0]?.id ?? 'quick-memo'
  }
}

export function togglePlayMusic() {
  osState.isPlaying = !osState.isPlaying
  if (osState.isPlaying) {
    startSynthChord()
    startProgressTimer()
  } else {
    stopAudioNodes()
    stopProgressTimer()
  }
}

export function selectTrack(idx: number, autoPlay = true) {
  osState.activeTrackIndex = ((idx % PORTFOLIO.playlist.length) + PORTFOLIO.playlist.length) % PORTFOLIO.playlist.length
  osState.musicProgress = 0
  if (autoPlay) {
    osState.isPlaying = true
    startSynthChord()
    startProgressTimer()
  }
}

export function nextTrack() {
  if (osState.musicShuffle && PORTFOLIO.playlist.length > 1) {
    let next = osState.activeTrackIndex
    while (next === osState.activeTrackIndex) {
      next = Math.floor(Math.random() * PORTFOLIO.playlist.length)
    }
    selectTrack(next, osState.isPlaying)
  } else {
    selectTrack(osState.activeTrackIndex + 1, osState.isPlaying)
  }
}

export function prevTrack() {
  if (osState.musicProgress > 4) {
    osState.musicProgress = 0
  } else {
    selectTrack(osState.activeTrackIndex - 1, osState.isPlaying)
  }
}

export function setMusicVolume(v: number) {
  osState.musicVolume = Math.max(0, Math.min(1, v))
  syncAudioVolume()
}

export function openLightbox(payload: LightboxPayload) {
  osState.lightbox = payload
}

export function closeLightbox() {
  osState.lightbox = null
}

export function restoreAllTrash() {
  osState.trashItems = [...DEFAULT_TRASH]
}

export function emptyTrash() {
  osState.trashItems = []
}

export function removeTrashItem(id: string) {
  osState.trashItems = osState.trashItems.filter((t) => t.id !== id)
}

export function formatTime(sec: number): string {
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}
