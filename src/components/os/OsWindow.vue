<script setup lang="ts">
import { computed, onUnmounted } from 'vue'
import { Minus, Maximize2, X } from 'lucide-vue-next'
import {
  APP_REGISTRY,
  closeWindow,
  focusWindow,
  minimizeWindow,
  osState,
  toggleMaximizeWindow,
  type WindowInstance,
} from '@/stores/osStore'

const props = defineProps<{
  win: WindowInstance
}>()

const meta = computed(() => APP_REGISTRY[props.win.id])
const isFocused = computed(() => osState.activeAppId === props.win.id)

let cleanupDrag: (() => void) | null = null

function startDrag(e: PointerEvent) {
  if (window.innerWidth < 640 || props.win.isMaximized) return
  if ((e.target as HTMLElement).closest('button')) return
  focusWindow(props.win.id)
  const startX = e.clientX
  const startY = e.clientY
  const origX = props.win.x
  const origY = props.win.y

  const onMove = (ev: PointerEvent) => {
    const maxX = Math.max(40, window.innerWidth - 100)
    const maxY = Math.max(40, window.innerHeight - 120)
    props.win.x = Math.max(-props.win.width + 120, Math.min(maxX, origX + ev.clientX - startX))
    props.win.y = Math.max(0, Math.min(maxY, origY + ev.clientY - startY))
  }

  const onUp = () => {
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerup', onUp)
    cleanupDrag = null
  }

  window.addEventListener('pointermove', onMove)
  window.addEventListener('pointerup', onUp)
  cleanupDrag = onUp
}

function startResize(dir: string, e: PointerEvent) {
  if (window.innerWidth < 640 || props.win.isMaximized) return
  e.preventDefault()
  e.stopPropagation()
  focusWindow(props.win.id)
  const startX = e.clientX
  const startY = e.clientY
  const orig = { x: props.win.x, y: props.win.y, w: props.win.width, h: props.win.height }

  const onMove = (ev: PointerEvent) => {
    const dx = ev.clientX - startX
    const dy = ev.clientY - startY
    if (dir.includes('e')) props.win.width = Math.max(meta.value.minWidth, orig.w + dx)
    if (dir.includes('s')) props.win.height = Math.max(meta.value.minHeight, orig.h + dy)
    if (dir.includes('w')) {
      const nw = Math.max(meta.value.minWidth, orig.w - dx)
      props.win.x = orig.x + (orig.w - nw)
      props.win.width = nw
    }
    if (dir.includes('n')) {
      const nh = Math.max(meta.value.minHeight, orig.h - dy)
      props.win.y = Math.max(0, orig.y + (orig.h - nh))
      props.win.height = nh
    }
  }

  const onUp = () => {
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerup', onUp)
    cleanupDrag = null
  }

  window.addEventListener('pointermove', onMove)
  window.addEventListener('pointerup', onUp)
  cleanupDrag = onUp
}

onUnmounted(() => {
  cleanupDrag?.()
})
</script>

<template>
  <div
    v-show="!win.isMinimized"
    class="os-window group/win absolute flex flex-col overflow-hidden border border-black/10 bg-[#f6f6f8]/[0.95] text-[#1d1d1f] shadow-[0_26px_70px_-14px_rgba(0,0,0,0.48)] backdrop-blur-2xl transition-shadow dark:border-white/[0.14] dark:bg-[#1a1b20]/[0.94] dark:text-[#f5f5f7]"
    :class="[
      isFocused ? 'shadow-[0_32px_90px_-14px_rgba(0,0,0,0.62)] ring-1 ring-white/10' : 'opacity-[0.97]',
      'max-sm:!inset-x-2 max-sm:!bottom-[78px] max-sm:!top-2 max-sm:!h-auto max-sm:!w-auto max-sm:!rounded-[18px]',
      win.isMaximized ? 'rounded-[12px]' : 'rounded-[16px]',
    ]"
    :style="{
      left: `${win.x}px`,
      top: `${win.y}px`,
      width: `${win.width}px`,
      height: `${win.height}px`,
      zIndex: win.zIndex,
    }"
    @pointerdown="focusWindow(win.id)"
  >
    <!-- Traffic Light Buttons -->
    <div
      class="absolute left-3.5 top-3 z-30 flex items-center gap-[8px]"
      @pointerdown.stop
    >
      <button
        type="button"
        aria-label="Close window"
        class="flex h-[12px] w-[12px] items-center justify-center rounded-full bg-[#ff5f57] ring-1 ring-black/15 transition-transform active:scale-90"
        @click="closeWindow(win.id)"
      >
        <X class="h-2 w-2 text-black/70 opacity-0 group-hover/win:opacity-100" />
      </button>
      <button
        type="button"
        aria-label="Minimize window"
        class="flex h-[12px] w-[12px] items-center justify-center rounded-full bg-[#febc2e] ring-1 ring-black/15 transition-transform active:scale-90"
        @click="minimizeWindow(win.id)"
      >
        <Minus class="h-2 w-2 text-black/70 opacity-0 group-hover/win:opacity-100" />
      </button>
      <button
        type="button"
        aria-label="Maximize window"
        class="hidden h-[12px] w-[12px] items-center justify-center rounded-full bg-[#28c840] ring-1 ring-black/15 transition-transform active:scale-90 sm:flex"
        @click="toggleMaximizeWindow(win.id)"
      >
        <Maximize2 class="h-1.5 w-1.5 text-black/70 opacity-0 group-hover/win:opacity-100" />
      </button>
    </div>

    <!-- Draggable Titlebar -->
    <div
      class="flex h-[38px] shrink-0 cursor-default select-none items-center justify-center border-b border-black/[0.06] px-20 dark:border-white/[0.07]"
      @pointerdown="startDrag"
      @dblclick="toggleMaximizeWindow(win.id)"
    >
      <div class="flex min-w-0 items-center gap-1.5">
        <img :src="meta.icon" alt="" class="h-4 w-4 shrink-0 object-contain" />
        <span class="truncate text-[12.5px] font-semibold tracking-[-0.01em] opacity-90">{{ meta.title }}</span>
      </div>
    </div>

    <!-- Content -->
    <div class="relative min-h-0 flex-1 overflow-hidden">
      <slot />
    </div>

    <!-- Resize handles (desktop) -->
    <template v-if="!win.isMaximized">
      <div class="hidden sm:block absolute inset-y-3 right-0 z-20 w-1.5 cursor-ew-resize" @pointerdown="startResize('e', $event)" />
      <div class="hidden sm:block absolute inset-y-3 left-0 z-20 w-1.5 cursor-ew-resize" @pointerdown="startResize('w', $event)" />
      <div class="hidden sm:block absolute inset-x-3 bottom-0 z-20 h-1.5 cursor-ns-resize" @pointerdown="startResize('s', $event)" />
      <div class="hidden sm:block absolute inset-x-3 top-0 z-20 h-1.5 cursor-ns-resize" @pointerdown="startResize('n', $event)" />
      <div class="hidden sm:block absolute bottom-0 right-0 z-30 h-3.5 w-3.5 cursor-nwse-resize" @pointerdown="startResize('se', $event)" />
      <div class="hidden sm:block absolute bottom-0 left-0 z-30 h-3.5 w-3.5 cursor-nesw-resize" @pointerdown="startResize('sw', $event)" />
    </template>
  </div>
</template>
