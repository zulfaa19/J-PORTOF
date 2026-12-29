<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import {
  HelpCircle,
  Pause,
  Play,
  Search,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Volume2,
  VolumeX,
} from 'lucide-vue-next'
import {
  activeAppName,
  activeTrack,
  closeAllMenus,
  closeWindow,
  currentWallpaper,
  dismissQuickStart,
  minimizeWindow,
  nextTrack,
  openApp,
  osState,
  prevTrack,
  pushNotification,
  resetWidgets,
  toggleMaximizeWindow,
  togglePlayMusic,
  type MenuId,
} from '@/stores/osStore'
import { PORTFOLIO } from '@/data/portfolio'

const now = ref(new Date())
let clockTimer: number | null = null

onMounted(() => {
  clockTimer = window.setInterval(() => {
    now.value = new Date()
  }, 15000)
})

onUnmounted(() => {
  if (clockTimer !== null) clearInterval(clockTimer)
})

const desktopClock = computed(() => {
  const d = now.value
  const weekday = d.toLocaleDateString('en-US', { weekday: 'short' })
  const day = d.getDate()
  const month = d.toLocaleDateString('en-US', { month: 'short' })
  const time = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
  return `${weekday} ${day} ${month} ${time}`
})

const mobileClock = computed(() => {
  return now.value.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
})

const isLightText = computed(() => !currentWallpaper.value.isLight)

let lastHoverSwitchAt = 0

function toggleMenu(id: MenuId) {
  if (osState.openMenuId === id && Date.now() - lastHoverSwitchAt < 450) {
    return
  }
  const willOpen = osState.openMenuId !== id
  closeAllMenus()
  if (willOpen) {
    dismissQuickStart()
  }
  osState.openMenuId = willOpen ? id : null
}

function hoverMenu(id: MenuId) {
  if (osState.openMenuId && osState.openMenuId !== id) {
    osState.openMenuId = id
    lastHoverSwitchAt = Date.now()
  }
}

function toggleQuickStart() {
  if (osState.quickStartOpen) {
    dismissQuickStart()
  } else {
    closeAllMenus()
    osState.quickStartStep = 0
    osState.quickStartOpen = true
  }
}

function toggleSpotlight() {
  closeAllMenus()
  osState.spotlightOpen = !osState.spotlightOpen
}

function toggleControlCenter() {
  const next = !osState.controlCenterOpen
  closeAllMenus()
  osState.controlCenterOpen = next
}

function toggleNotificationCenter() {
  const next = !osState.notificationCenterOpen
  closeAllMenus()
  osState.notificationCenterOpen = next
}

function copyPortfolioLink() {
  closeAllMenus()
  try {
    navigator.clipboard?.writeText(PORTFOLIO.socials.email.address)
  } catch {
    // ignore offline clipboard restriction
  }
  pushNotification({
    appName: 'Portfolio OS',
    appIcon: './macos-icons/finder.png',
    title: osState.language === 'id' ? 'Email disalin' : 'Email copied',
    body: PORTFOLIO.socials.email.address,
  })
}
</script>

<template>
  <header
    class="pointer-events-none absolute inset-x-0 top-0 z-30 [&>*]:pointer-events-auto"
    @click.stop
  >
    <!-- Center Dynamic Island Pill (desktop md+) -->
    <div class="pointer-events-auto absolute left-1/2 top-1 z-50 hidden -translate-x-1/2 select-none md:block">
      <div
        class="relative flex cursor-pointer flex-col overflow-hidden border border-white/20 bg-black/90 text-white shadow-[0_16px_40px_rgba(0,0,0,0.65),inset_0_0_0_1px_rgba(255,255,255,0.15)] backdrop-blur-2xl transition-all duration-200 hover:border-white/30"
        :class="
          osState.islandExpanded
            ? 'h-[66px] w-[264px] rounded-[20px] px-3.5 py-2'
            : 'h-[24px] w-[184px] items-center justify-center rounded-full px-3'
        "
        role="button"
        tabindex="0"
        aria-label="Dynamic Island status pill"
        @click="osState.islandExpanded = !osState.islandExpanded"
        @keydown.enter.prevent="osState.islandExpanded = !osState.islandExpanded"
      >
        <div class="flex w-full items-center justify-between gap-2 text-[11px] text-white/80">
          <div class="flex min-w-0 shrink items-center gap-1.5">
            <img :src="'./brand-logo.svg'" alt="" aria-hidden="true" class="h-3.5 w-3.5 shrink-0 object-contain" />
            <span class="truncate font-semibold tracking-tight">
              {{ osState.isPlaying ? activeTrack.title : 'Isnaini' }}
            </span>
          </div>
          <div v-if="osState.isPlaying" class="flex h-3 shrink-0 items-end gap-[2px]">
            <span class="eq-bar h-3 w-[2px] rounded-full bg-emerald-400" style="animation-delay: 0ms" />
            <span class="eq-bar h-3 w-[2px] rounded-full bg-emerald-400" style="animation-delay: 160ms" />
            <span class="eq-bar h-3 w-[2px] rounded-full bg-emerald-400" style="animation-delay: 320ms" />
          </div>
          <div v-else class="flex shrink-0 items-center gap-1 text-[10px] opacity-65">
            <VolumeX v-if="osState.muted" class="h-[11px] w-[11px]" />
            <Volume2 v-else class="h-[11px] w-[11px]" />
            <span>Ready</span>
          </div>
        </div>

        <div
          v-if="osState.islandExpanded"
          class="mt-2 flex w-full items-center justify-between border-t border-white/10 pt-1.5"
          @click.stop
        >
          <div class="min-w-0">
            <div class="truncate text-[10px] font-medium text-white/90">{{ activeTrack.title }}</div>
            <div class="truncate text-[9px] text-white/50">{{ activeTrack.artist }}</div>
          </div>
          <div class="flex items-center gap-1">
            <button
              type="button"
              aria-label="Previous track"
              class="rounded-full p-1 text-white/75 hover:bg-white/10 hover:text-white"
              @click="prevTrack()"
            >
              <SkipBack class="h-3 w-3" />
            </button>
            <button
              type="button"
              :aria-label="osState.isPlaying ? 'Pause' : 'Play'"
              class="flex h-6 w-6 items-center justify-center rounded-full bg-white text-black hover:bg-white/90"
              @click="togglePlayMusic()"
            >
              <Pause v-if="osState.isPlaying" class="h-3 w-3 fill-current" />
              <Play v-else class="ml-0.5 h-3 w-3 fill-current" />
            </button>
            <button
              type="button"
              aria-label="Next track"
              class="rounded-full p-1 text-white/75 hover:bg-white/10 hover:text-white"
              @click="nextTrack()"
            >
              <SkipForward class="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Top Menu Bar (32px height) -->
    <nav
      aria-label="System menu bar"
      class="relative flex h-[32px] items-center justify-between text-[13px] font-medium transition-colors"
      :class="
        isLightText
          ? 'text-white [text-shadow:0_0_8px_rgba(0,0,0,0.28)]'
          : 'text-[#14161b] [text-shadow:0_0_8px_rgba(255,255,255,0.45)]'
      "
    >
      <!-- Left Menus -->
      <div class="flex h-full items-center pl-2.5">
        <!-- Brand Logo Menu -->
        <div class="relative">
          <button
            type="button"
            aria-haspopup="menu"
            :aria-expanded="osState.openMenuId === 'brand'"
            class="flex h-6 cursor-default items-center rounded-full px-3 transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            :class="osState.openMenuId === 'brand' ? 'bg-white/20' : 'hover:bg-white/15'"
            @click="toggleMenu('brand')"
            @mouseenter="hoverMenu('brand')"
          >
            <img
              :src="'./brand-logo.svg'"
              alt="Isnaini Zulfa"
              class="h-[16px] w-[16px] object-contain drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]"
              :class="!isLightText && 'invert'"
            />
          </button>

          <div
            v-if="osState.openMenuId === 'brand'"
            role="menu"
            class="absolute left-0 top-[29px] z-50 w-[216px] rounded-[10px] border border-white/15 bg-[#1b1c22]/[0.94] p-1 text-[12.5px] font-normal text-white shadow-[0_18px_40px_rgba(0,0,0,0.5)] backdrop-blur-2xl [text-shadow:none]"
          >
            <button role="menuitem" type="button" class="menu-item" @click="openApp('settings', { settingsTab: 'about' })">
              About This Portfolio
            </button>
            <button role="menuitem" type="button" class="menu-item" @click="openApp('about')">
              About Isnaini Zulfa
            </button>
            <div class="my-1 h-px bg-white/10" />
            <button role="menuitem" type="button" class="menu-item" @click="openApp('settings', { settingsTab: 'wallpaper' })">
              System Settings…
            </button>
            <button role="menuitem" type="button" class="menu-item" @click="openApp('safari')">
              Safari (Portfolio Web)
            </button>
            <div class="my-1 h-px bg-white/10" />
            <button role="menuitem" type="button" class="menu-item" @click="closeAllMenus(); osState.powerState = 'sleeping'">
              Sleep
            </button>
            <button role="menuitem" type="button" class="menu-item" @click="closeAllMenus(); osState.powerState = 'locked'">
              Lock Screen
            </button>
          </div>
        </div>

        <!-- Active App Menu (Finder) -->
        <div class="relative">
          <button
            type="button"
            aria-haspopup="menu"
            :aria-expanded="osState.openMenuId === 'app'"
            class="flex h-6 cursor-default items-center rounded-full px-2.5 transition-colors duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            :class="osState.openMenuId === 'app' ? 'bg-white/20' : 'hover:bg-white/15'"
            @click="toggleMenu('app')"
            @mouseenter="hoverMenu('app')"
          >
            <span class="font-bold">{{ activeAppName }}</span>
          </button>

          <div
            v-if="osState.openMenuId === 'app'"
            role="menu"
            class="absolute left-0 top-[29px] z-50 w-[204px] rounded-[10px] border border-white/15 bg-[#1b1c22]/[0.94] p-1 text-[12.5px] font-normal text-white shadow-[0_18px_40px_rgba(0,0,0,0.5)] backdrop-blur-2xl [text-shadow:none]"
          >
            <button role="menuitem" type="button" class="menu-item" @click="openApp('settings', { settingsTab: 'about' })">
              About This Portfolio
            </button>
            <div class="my-1 h-px bg-white/10" />
            <button
              role="menuitem"
              type="button"
              class="menu-item disabled:opacity-40"
              :disabled="!osState.activeAppId"
              @click="osState.activeAppId && minimizeWindow(osState.activeAppId); closeAllMenus()"
            >
              Hide {{ activeAppName }}
            </button>
            <button
              role="menuitem"
              type="button"
              class="menu-item disabled:opacity-40"
              :disabled="!osState.activeAppId"
              @click="osState.activeAppId && closeWindow(osState.activeAppId); closeAllMenus()"
            >
              Quit {{ activeAppName }}
            </button>
          </div>
        </div>

        <!-- File -->
        <div class="relative hidden md:block">
          <button
            type="button"
            aria-haspopup="menu"
            :aria-expanded="osState.openMenuId === 'file'"
            class="flex h-6 cursor-default items-center rounded-full px-2.5 transition-colors hover:bg-white/15"
            :class="osState.openMenuId === 'file' && 'bg-white/20'"
            @click="toggleMenu('file')"
            @mouseenter="hoverMenu('file')"
          >
            File
          </button>
          <div v-if="osState.openMenuId === 'file'" role="menu" class="menu-panel">
            <button role="menuitem" type="button" class="menu-item" @click="openApp('projects', { category: 'all' })">Open Projects</button>
            <button role="menuitem" type="button" class="menu-item" @click="openApp('resume')">Open CV.pdf</button>
            <button role="menuitem" type="button" class="menu-item" @click="openApp('experience', { tab: 'kkn' })">Open KKN UM-BBM</button>
            <div class="my-1 h-px bg-white/10" />
            <button role="menuitem" type="button" class="menu-item" @click="openApp('notes')">New Note</button>
          </div>
        </div>

        <!-- Edit -->
        <div class="relative hidden md:block">
          <button
            type="button"
            aria-haspopup="menu"
            :aria-expanded="osState.openMenuId === 'edit'"
            class="flex h-6 cursor-default items-center rounded-full px-2.5 transition-colors hover:bg-white/15"
            :class="osState.openMenuId === 'edit' && 'bg-white/20'"
            @click="toggleMenu('edit')"
            @mouseenter="hoverMenu('edit')"
          >
            Edit
          </button>
          <div v-if="osState.openMenuId === 'edit'" role="menu" class="menu-panel">
            <button role="menuitem" type="button" class="menu-item" @click="copyPortfolioLink">Copy Contact Email</button>
            <button role="menuitem" type="button" class="menu-item" @click="closeAllMenus(); osState.spotlightOpen = true">Spotlight Search (⌘K)</button>
          </div>
        </div>

        <!-- View -->
        <div class="relative hidden md:block">
          <button
            type="button"
            aria-haspopup="menu"
            :aria-expanded="osState.openMenuId === 'view'"
            class="flex h-6 cursor-default items-center rounded-full px-2.5 transition-colors hover:bg-white/15"
            :class="osState.openMenuId === 'view' && 'bg-white/20'"
            @click="toggleMenu('view')"
            @mouseenter="hoverMenu('view')"
          >
            View
          </button>
          <div v-if="osState.openMenuId === 'view'" role="menu" class="menu-panel">
            <button role="menuitem" type="button" class="menu-item" @click="osState.theme = osState.theme === 'dark' ? 'light' : 'dark'; closeAllMenus()">
              Toggle {{ osState.theme === 'dark' ? 'Light' : 'Dark' }} Mode
            </button>
            <button role="menuitem" type="button" class="menu-item" @click="resetWidgets(); closeAllMenus()">
              Reset Widget Layout
            </button>
            <button role="menuitem" type="button" class="menu-item" @click="osState.animateWallpaper = !osState.animateWallpaper; closeAllMenus()">
              {{ osState.animateWallpaper ? 'Pause' : 'Play' }} Live Wallpaper
            </button>
          </div>
        </div>

        <!-- Go -->
        <div class="relative hidden md:block">
          <button
            type="button"
            aria-haspopup="menu"
            :aria-expanded="osState.openMenuId === 'go'"
            class="flex h-6 cursor-default items-center rounded-full px-2.5 transition-colors hover:bg-white/15"
            :class="osState.openMenuId === 'go' && 'bg-white/20'"
            @click="toggleMenu('go')"
            @mouseenter="hoverMenu('go')"
          >
            Go
          </button>
          <div v-if="osState.openMenuId === 'go'" role="menu" class="menu-panel">
            <button role="menuitem" type="button" class="menu-item" @click="openApp('about')">About Me</button>
            <button role="menuitem" type="button" class="menu-item" @click="openApp('projects')">Projects</button>
            <button role="menuitem" type="button" class="menu-item" @click="openApp('experience')">Pengalaman</button>
            <button role="menuitem" type="button" class="menu-item" @click="openApp('gallery')">Galeri Karya</button>
            <button role="menuitem" type="button" class="menu-item" @click="openApp('terminal')">Terminal</button>
            <button role="menuitem" type="button" class="menu-item" @click="openApp('mail')">Mail</button>
          </div>
        </div>

        <!-- Window -->
        <div class="relative hidden lg:block">
          <button
            type="button"
            aria-haspopup="menu"
            :aria-expanded="osState.openMenuId === 'window'"
            class="flex h-6 cursor-default items-center rounded-full px-2.5 transition-colors hover:bg-white/15"
            :class="osState.openMenuId === 'window' && 'bg-white/20'"
            @click="toggleMenu('window')"
            @mouseenter="hoverMenu('window')"
          >
            Window
          </button>
          <div v-if="osState.openMenuId === 'window'" role="menu" class="menu-panel">
            <button
              role="menuitem"
              type="button"
              class="menu-item disabled:opacity-40"
              :disabled="!osState.activeAppId"
              @click="osState.activeAppId && minimizeWindow(osState.activeAppId); closeAllMenus()"
            >
              Minimize
            </button>
            <button
              role="menuitem"
              type="button"
              class="menu-item disabled:opacity-40"
              :disabled="!osState.activeAppId"
              @click="osState.activeAppId && toggleMaximizeWindow(osState.activeAppId); closeAllMenus()"
            >
              Zoom / Maximize
            </button>
          </div>
        </div>

        <!-- Help -->
        <div class="relative hidden lg:block">
          <button
            type="button"
            aria-haspopup="menu"
            :aria-expanded="osState.openMenuId === 'help'"
            class="flex h-6 cursor-default items-center rounded-full px-2.5 transition-colors hover:bg-white/15"
            :class="osState.openMenuId === 'help' && 'bg-white/20'"
            @click="toggleMenu('help')"
            @mouseenter="hoverMenu('help')"
          >
            Help
          </button>
          <div v-if="osState.openMenuId === 'help'" role="menu" class="menu-panel">
            <button role="menuitem" type="button" class="menu-item" @click="closeAllMenus(); osState.quickStartStep = 0; osState.quickStartOpen = true">
              Quick Start Guide
            </button>
            <button role="menuitem" type="button" class="menu-item" @click="openApp('settings', { settingsTab: 'about' })">
              About Portfolio OS
            </button>
          </div>
        </div>
      </div>

      <!-- Right Controls -->
      <div class="mr-2.5 flex h-full items-center gap-0.5">
        <div class="hidden h-6 items-center px-2 sm:flex" title="Battery 100%, charged">
          <div class="relative h-[12px] w-[25px] rounded-[4px] border border-current p-[1.5px] opacity-90">
            <div class="h-full w-full rounded-[2px] bg-current" />
            <div class="absolute -right-[3px] top-1/2 h-[4px] w-[2px] -translate-y-1/2 rounded-r-sm bg-current" />
          </div>
        </div>

        <div data-tour-target="menubar-controls" class="flex items-center gap-0.5">
          <button
            type="button"
            aria-label="Quick Start Guide"
            :aria-expanded="osState.quickStartOpen"
            title="Quick Start Guide"
            class="flex h-6 cursor-default items-center rounded-full px-2 transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            :class="osState.quickStartOpen && 'bg-white/20'"
            @click="toggleQuickStart"
          >
            <HelpCircle class="h-[14px] w-[14px]" />
          </button>
          <button
            type="button"
            aria-label="Spotlight Search"
            title="Spotlight (⌘K)"
            class="flex h-6 cursor-default items-center rounded-full px-2 transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            @click="toggleSpotlight"
          >
            <Search class="h-[14px] w-[14px]" />
          </button>
          <button
            type="button"
            aria-label="Control Center"
            title="Control Center"
            class="flex h-6 cursor-default items-center rounded-full px-2 transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            :class="osState.controlCenterOpen && 'bg-white/20'"
            @click="toggleControlCenter"
          >
            <SlidersHorizontal class="h-[13.5px] w-[13.5px]" />
          </button>
        </div>

        <button
          type="button"
          aria-label="Notification Center"
          class="flex h-6 cursor-default items-center gap-1.5 rounded-full px-2.5 text-[12.5px] tabular-nums transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          :class="osState.notificationCenterOpen && 'bg-white/20'"
          @click="toggleNotificationCenter"
        >
          <span class="hidden sm:inline">{{ desktopClock }}</span>
          <span class="sm:hidden">{{ mobileClock }}</span>
          <span class="h-1.5 w-1.5 rounded-full bg-[#38bdf8] sm:hidden" aria-hidden="true" />
        </button>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.menu-panel {
  @apply absolute left-0 top-[29px] z-50 w-[200px] rounded-[10px] border border-white/15 bg-[#1b1c22]/[0.94] p-1 text-[12.5px] font-normal text-white shadow-[0_18px_40px_rgba(0,0,0,0.5)] backdrop-blur-2xl;
  text-shadow: none;
}
.menu-item {
  @apply flex w-full cursor-default items-center rounded-[6px] px-2.5 py-1.5 text-left transition-colors hover:bg-[#0a84ff] hover:text-white;
}
</style>
