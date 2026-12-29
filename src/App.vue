<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import WallpaperLayer from '@/components/os/WallpaperLayer.vue'
import MenuBar from '@/components/os/MenuBar.vue'
import DesktopDock from '@/components/os/DesktopDock.vue'
import QuickStartGuide from '@/components/os/QuickStartGuide.vue'
import OsWindow from '@/components/os/OsWindow.vue'
import SpotlightModal from '@/components/os/SpotlightModal.vue'
import ControlCenter from '@/components/os/ControlCenter.vue'
import NotificationCenter from '@/components/os/NotificationCenter.vue'
import LaunchpadOverlay from '@/components/os/LaunchpadOverlay.vue'
import TrashPopover from '@/components/os/TrashPopover.vue'
import PowerOverlay from '@/components/os/PowerOverlay.vue'
import DesktopContextMenu from '@/components/os/DesktopContextMenu.vue'
import LightboxModal from '@/components/os/LightboxModal.vue'

import WidgetShell from '@/components/widgets/WidgetShell.vue'
import ActivityWidget from '@/components/widgets/ActivityWidget.vue'
import WeatherWidget from '@/components/widgets/WeatherWidget.vue'
import ClockWidget from '@/components/widgets/ClockWidget.vue'
import ProfileWidget from '@/components/widgets/ProfileWidget.vue'
import MusicWidget from '@/components/widgets/MusicWidget.vue'
import PinnedWorkWidget from '@/components/widgets/PinnedWorkWidget.vue'
import QuickMemoWidget from '@/components/widgets/QuickMemoWidget.vue'

import ProjectsApp from '@/components/apps/ProjectsApp.vue'
import AboutApp from '@/components/apps/AboutApp.vue'
import ResumeApp from '@/components/apps/ResumeApp.vue'
import ExperienceApp from '@/components/apps/ExperienceApp.vue'
import NotesApp from '@/components/apps/NotesApp.vue'
import TerminalApp from '@/components/apps/TerminalApp.vue'
import MailApp from '@/components/apps/MailApp.vue'
import SafariApp from '@/components/apps/SafariApp.vue'
import ToolsCodeApp from '@/components/apps/ToolsCodeApp.vue'
import SettingsApp from '@/components/apps/SettingsApp.vue'
import GalleryApp from '@/components/apps/GalleryApp.vue'

import {
  closeAllMenus,
  closeLightbox,
  dismissQuickStart,
  hasSeenQuickTour,
  openApp,
  osState,
  resetWidgets,
  type AppId,
} from '@/stores/osStore'

const desktopIcons: { id: AppId; label: string; icon: string; top: number }[] = [
  { id: 'projects', label: 'Projects', icon: './macos-icons/folder.png', top: 12 },
  { id: 'resume', label: 'CV.pdf', icon: './macos-icons/pdf.png', top: 120 },
  { id: 'about', label: 'About Me', icon: './macos-icons/contacts.png', top: 228 },
  { id: 'experience', label: 'Pengalaman', icon: './macos-icons/folder-documents.png', top: 336 },
  { id: 'gallery', label: 'Galeri', icon: './macos-icons/town.svg', top: 444 },
]

function onGlobalKeydown(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    closeAllMenus()
    osState.spotlightOpen = !osState.spotlightOpen
  } else if (e.key === 'Escape') {
    if (osState.lightbox) {
      closeLightbox()
    } else if (osState.spotlightOpen) {
      osState.spotlightOpen = false
    } else if (osState.launchpadOpen) {
      osState.launchpadOpen = false
    } else {
      if (osState.quickStartOpen) dismissQuickStart()
      closeAllMenus()
    }
  }
}

function onContextMenu(e: MouseEvent) {
  if ((e.target as HTMLElement).closest('.os-window, .group\\/widget, header, nav')) return
  e.preventDefault()
  closeAllMenus()
  osState.contextMenu = { x: e.clientX, y: e.clientY }
}

let lastWidth = typeof window !== 'undefined' ? window.innerWidth : 1440
function onResize() {
  const w = window.innerWidth
  // Repack default widgets cleanly when crossing tablet/desktop breakpoint
  if ((lastWidth >= 1200 && w < 1200) || (lastWidth < 1200 && w >= 1200)) {
    resetWidgets(w)
  }
  lastWidth = w
}

let tourTimer: number | null = null

onMounted(() => {
  window.addEventListener('keydown', onGlobalKeydown)
  window.addEventListener('resize', onResize)
  if (!hasSeenQuickTour() && osState.windows.length === 0) {
    tourTimer = window.setTimeout(() => {
      if (!hasSeenQuickTour() && osState.windows.length === 0) {
        osState.quickStartOpen = true
      }
    }, 340)
  }
})

onUnmounted(() => {
  if (tourTimer !== null) clearTimeout(tourTimer)
  window.removeEventListener('keydown', onGlobalKeydown)
  window.removeEventListener('resize', onResize)
})
</script>

<template>
  <div
    class="relative min-h-screen w-full overflow-x-clip bg-background font-sans selection:bg-white/20"
    @click="closeAllMenus()"
  >
    <main
      class="gh-os relative h-[100svh] w-screen overflow-hidden select-none text-[13px] antialiased"
      @contextmenu="onContextMenu"
    >
      <!-- Wallpaper Background -->
      <WallpaperLayer />

      <!-- Desktop Area -->
      <div class="absolute inset-x-0 bottom-0 z-0" style="top: 32px;">
        <div class="relative h-full w-full overflow-hidden" aria-label="Portfolio Desktop">
          <!-- Mobile Layout (< 640px, matches screenshot-390.png) -->
          <div class="os-scroll block h-full w-full overflow-y-auto px-3.5 pb-28 pt-3 sm:hidden">
            <div class="mx-auto flex max-w-md flex-col gap-3">
              <!-- Hero Profile Card -->
              <ProfileWidget mobile />

              <!-- 2-Col Widget Row: Weather & Activity -->
              <div class="grid grid-cols-2 gap-3">
                <div
                  class="h-[178px] overflow-hidden rounded-[22px] border border-white/20 shadow-[0_18px_38px_-10px_rgba(0,0,0,0.48)]"
                  style="backdrop-filter: blur(24px) saturate(200%);"
                >
                  <WeatherWidget />
                </div>
                <div class="h-[178px] overflow-hidden rounded-[22px] border border-white/[0.14] shadow-[0_18px_38px_-10px_rgba(0,0,0,0.5)]">
                  <ActivityWidget />
                </div>
              </div>

              <!-- Pinned Work Card -->
              <div class="h-[184px] overflow-hidden rounded-[22px] border border-black/10 shadow-[0_18px_38px_-10px_rgba(0,0,0,0.38)]">
                <PinnedWorkWidget />
              </div>

              <!-- 5 Mobile Desktop Icon Tiles -->
              <div
                data-tour-target="desktop-icons-mobile"
                class="grid grid-cols-5 gap-2"
              >
                <button
                  v-for="ic in desktopIcons"
                  :key="ic.id"
                  type="button"
                  :aria-label="`Open ${ic.label}`"
                  class="flex flex-col items-center gap-1 rounded-[16px] border border-white/15 bg-black/25 px-1 py-2 text-center backdrop-blur-md active:scale-95"
                  @click="openApp(ic.id)"
                >
                  <img :src="ic.icon" :alt="ic.label" draggable="false" class="h-11 w-11 object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)]" />
                  <span class="max-w-full truncate text-[10.5px] font-medium text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.65)]">
                    {{ ic.label }}
                  </span>
                </button>
              </div>
            </div>
          </div>

          <!-- Desktop / Tablet Widgets (sm+) -->
          <div class="hidden h-full w-full sm:block">
            <WidgetShell
              widget-id="activity"
              label="Activity"
              extra-class="border border-white/[0.14] shadow-[0_22px_48px_-10px_rgba(0,0,0,0.52),0_2px_8px_rgba(0,0,0,0.2)] hover:border-white/[0.24]"
            >
              <ActivityWidget />
            </WidgetShell>

            <WidgetShell
              widget-id="weather"
              label="Weather"
              extra-class="border border-white/20 shadow-[0_22px_48px_-10px_rgba(0,0,0,0.48)] hover:border-white/30"
              :extra-style="{ backdropFilter: 'blur(28px) saturate(200%) brightness(1.04)' }"
            >
              <WeatherWidget />
            </WidgetShell>

            <WidgetShell
              widget-id="clock"
              label="Clock"
              extra-class="border border-white/30 shadow-[0_22px_48px_-10px_rgba(0,0,0,0.42)]"
            >
              <ClockWidget />
            </WidgetShell>

            <WidgetShell
              widget-id="profile"
              label="Profile"
              extra-class="border border-white/[0.16] shadow-[0_22px_48px_-10px_rgba(0,0,0,0.52)] hover:border-white/30"
            >
              <ProfileWidget />
            </WidgetShell>

            <WidgetShell
              widget-id="music"
              label="Music"
              extra-class="border border-white/[0.16] shadow-[0_22px_48px_-10px_rgba(0,0,0,0.54)] hover:border-white/30"
            >
              <MusicWidget />
            </WidgetShell>

            <WidgetShell
              widget-id="pinned"
              label="Pinned Work"
              extra-class="border border-black/10 shadow-[0_22px_48px_-10px_rgba(0,0,0,0.36)]"
            >
              <PinnedWorkWidget />
            </WidgetShell>

            <WidgetShell
              widget-id="memo"
              label="Quick Memo"
              extra-class="border border-black/10 shadow-[0_22px_48px_-10px_rgba(0,0,0,0.34)]"
            >
              <QuickMemoWidget />
            </WidgetShell>

            <!-- Right-Edge Desktop Icons -->
            <button
              v-for="ic in desktopIcons"
              :key="ic.id"
              type="button"
              data-tour-desktop-icon="true"
              :aria-label="`Open ${ic.label}`"
              class="group absolute z-20 flex w-[88px] flex-col items-center gap-1 rounded-[8px] p-1 text-center transition-transform duration-100 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 active:scale-[0.96]"
              :style="{ right: '12px', top: `${ic.top}px` }"
              @dblclick="openApp(ic.id)"
              @click="openApp(ic.id)"
            >
              <span class="flex h-16 w-16 items-center justify-center rounded-[8px] p-1 transition-colors group-hover:bg-white/10">
                <img
                  :src="ic.icon"
                  alt=""
                  draggable="false"
                  class="h-14 w-14 object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]"
                />
              </span>
              <span class="rounded px-1 text-[12px] font-medium leading-tight text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.75)]">
                {{ ic.label }}
              </span>
            </button>
          </div>

          <!-- Open Application Windows -->
          <OsWindow v-for="win in osState.windows" :key="win.id" :win="win">
            <ProjectsApp v-if="win.id === 'projects'" />
            <AboutApp v-else-if="win.id === 'about'" />
            <ResumeApp v-else-if="win.id === 'resume'" />
            <ExperienceApp v-else-if="win.id === 'experience'" />
            <NotesApp v-else-if="win.id === 'notes'" />
            <TerminalApp v-else-if="win.id === 'terminal'" />
            <MailApp v-else-if="win.id === 'mail'" />
            <SafariApp v-else-if="win.id === 'safari'" />
            <ToolsCodeApp v-else-if="win.id === 'vscode'" />
            <SettingsApp v-else-if="win.id === 'settings'" />
            <GalleryApp v-else-if="win.id === 'gallery'" />
          </OsWindow>
        </div>
      </div>

      <!-- Bottom 3D Glass Dock -->
      <DesktopDock />

      <!-- Top Menu Bar & Dynamic Island (after widgets/dock in DOM to match original order) -->
      <MenuBar />

      <!-- Guided Tour / Quick Start Coachmark -->
      <QuickStartGuide />

      <!-- System Overlays -->
      <SpotlightModal />
      <ControlCenter />
      <NotificationCenter />
      <LaunchpadOverlay />
      <TrashPopover />
      <DesktopContextMenu />
      <LightboxModal />
      <PowerOverlay />
    </main>
  </div>
</template>
