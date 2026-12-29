<script setup lang="ts">
import { computed, ref } from 'vue'
import { closeAllMenus, openApp, osState, type AppId } from '@/stores/osStore'

interface DockEntry {
  key: string
  title: string
  iconSrc: string
  appId?: AppId
  isApps?: boolean
  isTrash?: boolean
  badge?: number | null
  mobileVisible?: boolean
}

const dockEntries = computed<DockEntry[]>(() => [
  { key: 'projects', title: 'Finder', iconSrc: './macos-icons/finder.png', appId: 'projects', mobileVisible: true },
  { key: 'apps', title: 'Apps', iconSrc: './macos-icons/apps.png', isApps: true, mobileVisible: true },
  { key: 'safari', title: 'Safari', iconSrc: './macos-icons/safari.png', appId: 'safari', mobileVisible: true },
  { key: 'about', title: 'About Me', iconSrc: './macos-icons/contacts.png', appId: 'about', mobileVisible: true },
  { key: 'experience', title: 'Pengalaman', iconSrc: './macos-icons/folder-documents.png', appId: 'experience' },
  { key: 'notes', title: 'Notes', iconSrc: './macos-icons/notes.png', appId: 'notes' },
  { key: 'terminal', title: 'Terminal', iconSrc: './macos-icons/terminal.png', appId: 'terminal' },
  { key: 'mail', title: 'Mail', iconSrc: './macos-icons/mail.png', appId: 'mail', badge: osState.mailUnread || null, mobileVisible: true },
  { key: 'vscode', title: 'VSCodium', iconSrc: './macos-icons/vscode.png', appId: 'vscode' },
  { key: 'settings', title: 'System Settings', iconSrc: './macos-icons/settings.png', appId: 'settings' },
])

const hoveredIndex = ref<number | null>(null)
const isWarm = ref(false)
const pointerX = ref(0)

function isRunning(appId?: AppId): boolean {
  if (!appId) return false
  return osState.windows.some((w) => w.id === appId)
}

function getScale(idx: number): number {
  if (hoveredIndex.value === null) return 1
  const dist = Math.abs(idx - hoveredIndex.value)
  if (dist === 0) return 1.24
  if (dist === 1) return 1.12
  if (dist === 2) return 1.04
  return 1
}

function onPointerMove(e: PointerEvent) {
  if (e.pointerType !== 'mouse') return
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
  pointerX.value = e.clientX - rect.left
}

function onPointerEnter() {
  isWarm.value = true
}

function onPointerLeave() {
  hoveredIndex.value = null
  isWarm.value = false
}

function handleClick(entry: DockEntry) {
  if (entry.isApps) {
    closeAllMenus()
    osState.launchpadOpen = !osState.launchpadOpen
    return
  }
  if (entry.isTrash) {
    const next = !osState.trashOpen
    closeAllMenus()
    osState.trashOpen = next
    return
  }
  if (entry.appId) {
    openApp(entry.appId)
  }
}

const trashCount = computed(() => osState.trashItems.length)
</script>

<template>
  <div
    data-tour-target="dock"
    class="pointer-events-none fixed inset-x-0 bottom-2 z-40 flex justify-center px-2 sm:bottom-2.5"
  >
    <nav
      aria-label="Dock"
      class="dock-3d-nav pointer-events-auto relative flex items-end justify-center p-0 max-sm:min-h-[68px] max-sm:w-full max-sm:max-w-[370px]"
      :data-dock-warm="isWarm ? 'true' : 'false'"
      @pointermove="onPointerMove"
      @pointerenter="onPointerEnter"
      @pointerleave="onPointerLeave"
    >
      <div class="relative flex items-end">
        <!-- 3D Glass Slab Base -->
        <div class="pointer-events-none absolute inset-x-[-6px] bottom-[-2px] h-[36px] overflow-hidden rounded-[16px] dock-3d-slab sm:inset-x-[-8px] sm:h-[30px] lg:inset-x-[-10px] lg:h-[36px]">
          <div class="dock-3d-deck absolute inset-0 rounded-[16px]" />
          <div class="dock-3d-cap-left absolute inset-y-0 left-0 w-10" />
          <div class="dock-3d-cap-right absolute inset-y-0 right-0 w-10" />
          <div class="dock-3d-lip absolute inset-x-2 top-0 h-[1.5px]" />
          <!-- Mirrored Reflection Strip (desktop) -->
          <div class="hidden h-full items-start justify-center gap-[6px] overflow-hidden px-3 opacity-[0.28] sm:flex lg:gap-[8px]">
            <div
              v-for="entry in dockEntries"
              :key="`ref-${entry.key}`"
              class="h-[42px] w-[42px] shrink-0 lg:h-[50px] lg:w-[50px]"
              style="transform-origin: center top; transform: translateY(-2px) scale(1, -0.55); filter: blur(0.6px);"
            >
              <img :src="entry.iconSrc" alt="" draggable="false" class="h-full w-full object-contain select-none" />
            </div>
            <div class="mx-0.5 h-4 w-px shrink-0 bg-white/30" />
            <div
              class="h-[42px] w-[42px] shrink-0 lg:h-[50px] lg:w-[50px]"
              style="transform-origin: center top; transform: translateY(-2px) scale(1, -0.55); filter: blur(0.6px);"
            >
              <img :src="'./macos-icons/trash.png'" alt="" draggable="false" class="h-full w-full object-contain select-none" />
            </div>
          </div>
        </div>

        <!-- Dock Icon Row -->
        <div class="relative z-10 flex items-end gap-[12px] px-2.5 pb-[6px] sm:gap-[6px] sm:px-2.5 sm:pb-[7px] lg:gap-[8px] lg:px-3 lg:pb-[8px]">
        <!-- Desktop Full Icons -->
        <div
          v-for="(entry, idx) in dockEntries"
          :key="entry.key"
          class="dock-3d-item dock-3d-slot relative flex-col items-center"
          :class="[entry.mobileVisible ? 'flex' : 'hidden sm:flex', entry.key === 'apps' && 'order-[99] sm:order-none']"
          :data-order="idx"
          @mouseenter="hoveredIndex = idx"
        >
          <span
            role="tooltip"
            class="dock-3d-tooltip pointer-events-none absolute -top-9 left-1/2 z-30 whitespace-nowrap rounded-[7px] px-2.5 py-1 text-[11.5px] font-medium leading-none"
          >
            {{ entry.title }}
            <span class="dock-3d-tooltip-arrow absolute -bottom-[4px] left-1/2 h-2 w-2 -translate-x-1/2 rotate-45" />
          </span>

          <div
            class="dock-3d-visual relative h-[52px] w-[52px] sm:h-[42px] sm:w-[42px] lg:h-[50px] lg:w-[50px]"
            :class="osState.launchingAppId === entry.appId && 'dock-3d-launching'"
            :style="{ transform: `scale(${getScale(idx)}) translateY(${hoveredIndex === idx ? -4 : 0}px)` }"
          >
            <button
              type="button"
              :data-dock-id="entry.key"
              :aria-label="entry.title"
              class="dock-3d-btn relative h-full w-full cursor-pointer rounded-[22%] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              @click="handleClick(entry)"
            >
              <img
                :src="entry.iconSrc"
                :alt="entry.title"
                draggable="false"
                class="h-full w-full object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,0.34)] select-none"
              />
              <span
                v-if="entry.badge"
                class="absolute -right-0.5 -top-0.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#ff3b30] px-1 text-[10px] font-bold leading-none text-white shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
              >
                {{ entry.badge }}
              </span>
            </button>
          </div>

          <!-- Running indicator dot -->
          <span
            class="absolute -bottom-[5px] h-[4px] w-[4px] rounded-full transition-opacity duration-150"
            :class="[
              isRunning(entry.appId) || (entry.isApps && osState.launchpadOpen) ? 'opacity-100' : 'opacity-0',
              osState.activeAppId === entry.appId ? 'dock-3d-dot-active shadow-[0_0_8px_#fff]' : 'dock-3d-dot',
            ]"
          />
        </div>

        <!-- Divider + Trash (desktop sm+) -->
        <div class="mx-1 mb-1 hidden h-8 w-px shrink-0 bg-white/30 sm:block" aria-hidden="true" />

        <div
          class="dock-3d-item dock-3d-slot relative hidden flex-col items-center sm:flex"
          @mouseenter="hoveredIndex = dockEntries.length"
        >
          <span
            role="tooltip"
            class="dock-3d-tooltip pointer-events-none absolute -top-9 left-1/2 z-30 whitespace-nowrap rounded-[7px] px-2.5 py-1 text-[11.5px] font-medium leading-none"
          >
            {{ trashCount > 0 ? `Trash (${trashCount})` : 'Trash (Empty)' }}
            <span class="dock-3d-tooltip-arrow absolute -bottom-[4px] left-1/2 h-2 w-2 -translate-x-1/2 rotate-45" />
          </span>

          <div
            class="dock-3d-visual relative h-[42px] w-[42px] lg:h-[50px] lg:w-[50px]"
            :style="{
              transform: `scale(${getScale(dockEntries.length)}) translateY(${hoveredIndex === dockEntries.length ? -4 : 0}px)`,
            }"
          >
            <button
              type="button"
              data-dock-id="trash"
              :aria-label="trashCount > 0 ? `Trash (${trashCount} items)` : 'Trash (Empty)'"
              class="dock-3d-btn relative h-full w-full cursor-pointer rounded-[22%] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              @click="handleClick({ key: 'trash', title: 'Trash', iconSrc: './macos-icons/trash.png', isTrash: true })"
            >
              <img
                :src="'./macos-icons/trash.png'"
                alt="Trash"
                draggable="false"
                class="h-full w-full object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,0.34)] select-none"
              />
            </button>
          </div>
          <span
            class="absolute -bottom-[5px] h-[4px] w-[4px] rounded-full transition-opacity duration-150 dock-3d-dot"
            :class="osState.trashOpen ? 'opacity-100' : 'opacity-0'"
          />
        </div>
      </div>
      </div>
    </nav>
  </div>
</template>
