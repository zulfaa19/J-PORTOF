<script setup lang="ts">
import { onUnmounted } from 'vue'
import { Minus } from 'lucide-vue-next'
import { osState, type WidgetId } from '@/stores/osStore'

const props = defineProps<{
  widgetId: WidgetId
  label: string
  extraClass?: string
  extraStyle?: Record<string, string>
}>()

let cleanup: (() => void) | null = null

function startDrag(e: PointerEvent) {
  if (window.innerWidth < 640) return
  const target = e.target as HTMLElement
  if (target.closest('button, a, input, textarea, [data-no-drag="true"]')) return
  const rect = osState.widgets[props.widgetId]
  const startX = e.clientX
  const startY = e.clientY
  const origX = rect.x
  const origY = rect.y

  const onMove = (ev: PointerEvent) => {
    const maxX = Math.max(20, window.innerWidth - rect.w - 8)
    const maxY = Math.max(20, window.innerHeight - 32 - 90 - rect.h)
    rect.x = Math.max(8, Math.min(maxX, origX + ev.clientX - startX))
    rect.y = Math.max(8, Math.min(maxY, origY + ev.clientY - startY))
  }
  const onUp = () => {
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerup', onUp)
    cleanup = null
  }
  window.addEventListener('pointermove', onMove)
  window.addEventListener('pointerup', onUp)
  cleanup = onUp
}

function startResize(dir: string, e: PointerEvent) {
  if (window.innerWidth < 640) return
  e.preventDefault()
  e.stopPropagation()
  const rect = osState.widgets[props.widgetId]
  const startX = e.clientX
  const startY = e.clientY
  const orig = { x: rect.x, y: rect.y, w: rect.w, h: rect.h }

  const onMove = (ev: PointerEvent) => {
    const dx = ev.clientX - startX
    const dy = ev.clientY - startY
    if (dir.includes('e')) rect.w = Math.max(rect.minW, Math.min(620, orig.w + dx))
    if (dir.includes('s')) rect.h = Math.max(rect.minH, Math.min(480, orig.h + dy))
    if (dir.includes('w')) {
      const nw = Math.max(rect.minW, Math.min(620, orig.w - dx))
      rect.x = orig.x + (orig.w - nw)
      rect.w = nw
    }
    if (dir.includes('n')) {
      const nh = Math.max(rect.minH, Math.min(480, orig.h - dy))
      rect.y = Math.max(8, orig.y + (orig.h - nh))
      rect.h = nh
    }
  }
  const onUp = () => {
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerup', onUp)
    cleanup = null
  }
  window.addEventListener('pointermove', onMove)
  window.addEventListener('pointerup', onUp)
  cleanup = onUp
}

onUnmounted(() => cleanup?.())
</script>

<template>
  <div
    v-if="osState.widgets[widgetId].visible"
    class="group/widget absolute z-10 flex cursor-grab flex-col overflow-hidden rounded-[24px] p-0 select-none transition-[border-color,box-shadow] duration-200 active:cursor-grabbing"
    :class="extraClass"
    :style="{
      left: `${osState.widgets[widgetId].x}px`,
      top: `${osState.widgets[widgetId].y}px`,
      width: `${osState.widgets[widgetId].w}px`,
      height: `${osState.widgets[widgetId].h}px`,
      ...extraStyle,
    }"
    @pointerdown="startDrag"
  >
    <!-- Edge & Corner Resize Handles -->
    <div data-resize-handle="n" class="absolute inset-x-3 top-0 z-30 h-2 cursor-ns-resize touch-none select-none" @pointerdown="startResize('n', $event)" />
    <div data-resize-handle="s" class="absolute inset-x-3 bottom-0 z-30 h-2 cursor-ns-resize touch-none select-none" @pointerdown="startResize('s', $event)" />
    <div data-resize-handle="e" class="absolute inset-y-3 right-0 z-30 w-2 cursor-ew-resize touch-none select-none" @pointerdown="startResize('e', $event)" />
    <div data-resize-handle="w" class="absolute inset-y-3 left-0 z-30 w-2 cursor-ew-resize touch-none select-none" @pointerdown="startResize('w', $event)" />
    <div data-resize-handle="nw" class="absolute left-0 top-0 z-30 h-4 w-4 cursor-nwse-resize touch-none select-none" @pointerdown="startResize('nw', $event)" />
    <div data-resize-handle="ne" class="absolute right-0 top-0 z-30 h-4 w-4 cursor-nesw-resize touch-none select-none" @pointerdown="startResize('ne', $event)" />
    <div data-resize-handle="sw" class="absolute bottom-0 left-0 z-30 h-4 w-4 cursor-nesw-resize touch-none select-none" @pointerdown="startResize('sw', $event)" />
    <div data-resize-handle="se" class="absolute bottom-0 right-0 z-30 h-4 w-4 cursor-nwse-resize touch-none select-none" @pointerdown="startResize('se', $event)" />

    <!-- Subtle resize grip dots -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute bottom-1.5 right-1.5 z-20 flex flex-col items-end gap-[2px] opacity-25 transition-opacity group-hover/widget:opacity-75"
    >
      <span class="h-[2px] w-[2px] rounded-full bg-white" />
      <div class="flex gap-[2px]">
        <span class="h-[2px] w-[2px] rounded-full bg-white" />
        <span class="h-[2px] w-[2px] rounded-full bg-white" />
      </div>
      <div class="flex gap-[2px]">
        <span class="h-[2px] w-[2px] rounded-full bg-white" />
        <span class="h-[2px] w-[2px] rounded-full bg-white" />
        <span class="h-[2px] w-[2px] rounded-full bg-white" />
      </div>
    </div>

    <!-- Remove Widget Button -->
    <button
      type="button"
      :title="`Remove ${label} widget`"
      :aria-label="`Remove ${label} widget`"
      class="absolute left-2 top-2 z-30 flex h-5 w-5 items-center justify-center rounded-full bg-black/75 text-white/95 opacity-0 shadow-sm ring-1 ring-white/25 transition-[opacity,transform,background-color] duration-150 hover:bg-[#ff453a] hover:text-white focus-visible:opacity-100 group-hover/widget:opacity-100 active:scale-[0.96]"
      @click.stop="osState.widgets[widgetId].visible = false"
    >
      <Minus class="h-3 w-3" />
    </button>

    <slot />
  </div>
</template>
