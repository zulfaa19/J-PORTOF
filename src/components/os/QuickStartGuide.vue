<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { ArrowRight, X } from 'lucide-vue-next'
import { dismissQuickStart, openApp, osState } from '@/stores/osStore'

interface StepDef {
  id: 'desktop' | 'dock' | 'menubar'
  titleEn: string
  titleId: string
  bodyEn: string
  bodyId: string
  actionEn?: string
  actionId?: string
}

const STEPS: StepDef[] = [
  {
    id: 'desktop',
    titleEn: 'Start with CV & Projects',
    titleId: 'Mulai dari CV & Proyek',
    bodyEn: 'Double-click CV.pdf or Projects here to jump straight into my resume and selected work.',
    bodyId: 'Klik 2× CV.pdf atau Projects di sini untuk langsung buka resume dan proyek pilihan.',
    actionEn: 'Open CV.pdf',
    actionId: 'Buka CV.pdf',
  },
  {
    id: 'dock',
    titleEn: 'All apps live in the Dock',
    titleId: 'Semua app ada di Dock',
    bodyEn: 'Switch between Finder, About, Pengalaman, Notes, Terminal, Mail, and System Settings below.',
    bodyId: 'Akses Finder, About, Pengalaman, Notes, Terminal, Mail, dan System Settings dari bawah.',
  },
  {
    id: 'menubar',
    titleEn: 'Instant search & guide',
    titleId: 'Cari cepat & panduan',
    bodyEn: 'Press ⌘K anytime to search projects and apps, or click ? to replay this tour.',
    bodyId: 'Tekan ⌘K kapan aja buat cari proyek & app, atau klik ? untuk mengulang panduan ini.',
    actionEn: 'Try Spotlight (⌘K)',
    actionId: 'Coba Spotlight (⌘K)',
  },
]

const step = computed(() => STEPS[osState.quickStartStep])
const isId = computed(() => osState.language === 'id')

const highlightRect = ref<{ left: number; top: number; width: number; height: number } | null>(null)
const vw = ref(typeof window !== 'undefined' ? window.innerWidth : 1440)
const vh = ref(typeof window !== 'undefined' ? window.innerHeight : 900)

function measureTarget() {
  vw.value = window.innerWidth
  vh.value = window.innerHeight
  const id = step.value.id
  if (id === 'desktop') {
    const els = Array.from(document.querySelectorAll('[data-tour-desktop-icon="true"]')).filter((el) => {
      const r = el.getBoundingClientRect()
      return r.width > 0 && r.height > 0
    })
    if (els.length > 0) {
      let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity
      for (const el of els) {
        const r = el.getBoundingClientRect()
        left = Math.min(left, r.left)
        top = Math.min(top, r.top)
        right = Math.max(right, r.right)
        bottom = Math.max(bottom, r.bottom)
      }
      highlightRect.value = { left: left - 6, top: top - 6, width: right - left + 12, height: bottom - top + 12 }
      return
    }
    const mob = document.querySelector('[data-tour-target="desktop-icons-mobile"]')
    if (mob) {
      const r = mob.getBoundingClientRect()
      if (r.width > 0 && r.height > 0) {
        highlightRect.value = { left: r.left - 4, top: r.top - 4, width: r.width + 8, height: r.height + 8 }
        return
      }
    }
  } else if (id === 'dock') {
    const el = document.querySelector('[data-tour-target="dock"] nav') ?? document.querySelector('[data-tour-target="dock"]')
    if (el) {
      const r = el.getBoundingClientRect()
      highlightRect.value = { left: r.left - 4, top: r.top - 4, width: r.width + 8, height: r.height + 8 }
      return
    }
  } else if (id === 'menubar') {
    const el = document.querySelector('[data-tour-target="menubar-controls"]')
    if (el) {
      const r = el.getBoundingClientRect()
      highlightRect.value = { left: r.left - 4, top: r.top - 2, width: r.width + 8, height: r.height + 4 }
      return
    }
  }
  highlightRect.value = null
}

const cardStyle = computed(() => {
  const cardW = 292
  const r = highlightRect.value
  if (vw.value < 640) {
    return {
      left: `${Math.max(12, Math.round((vw.value - cardW) / 2))}px`,
      top: r ? `${Math.max(52, Math.min(vh.value - 260, r.top - 208))}px` : '220px',
      width: `${cardW}px`,
    }
  }
  if (!r) {
    return { right: '116px', top: '48px', width: `${cardW}px` }
  }
  if (step.value.id === 'desktop') {
    return {
      left: `${Math.max(16, Math.min(vw.value - cardW - 16, r.left - cardW - 16))}px`,
      top: `${Math.max(44, Math.min(vh.value - 260, r.top + 8))}px`,
      width: `${cardW}px`,
    }
  }
  if (step.value.id === 'dock') {
    return {
      left: `${Math.max(16, Math.min(vw.value - cardW - 16, r.left + r.width / 2 - cardW / 2))}px`,
      top: `${Math.max(44, r.top - 210)}px`,
      width: `${cardW}px`,
    }
  }
  return {
    left: `${Math.max(16, Math.min(vw.value - cardW - 16, r.left + r.width - cardW))}px`,
    top: `${r.top + r.height + 14}px`,
    width: `${cardW}px`,
  }
})

function onAction() {
  if (step.value.id === 'desktop') {
    dismissQuickStart()
    openApp('resume')
  } else if (step.value.id === 'menubar') {
    dismissQuickStart()
    osState.spotlightOpen = true
  }
}

function nextStep() {
  if (osState.quickStartStep < 2) {
    osState.quickStartStep = (osState.quickStartStep + 1) as 0 | 1 | 2
  } else {
    dismissQuickStart()
  }
}

watch(
  () => [osState.quickStartOpen, osState.quickStartStep],
  async () => {
    if (osState.quickStartOpen) {
      await nextTick()
      measureTarget()
    }
  }
)

function onGuideKeydown(e: KeyboardEvent) {
  if (!osState.quickStartOpen) return
  if (e.key === 'ArrowRight') {
    e.preventDefault()
    nextStep()
  } else if (e.key === 'ArrowLeft' && osState.quickStartStep > 0) {
    e.preventDefault()
    osState.quickStartStep = (osState.quickStartStep - 1) as 0 | 1 | 2
  }
}

onMounted(() => {
  window.addEventListener('resize', measureTarget)
  window.addEventListener('keydown', onGuideKeydown)
  nextTick(() => {
    measureTarget()
    window.setTimeout(measureTarget, 120)
  })
})

onUnmounted(() => {
  window.removeEventListener('resize', measureTarget)
  window.removeEventListener('keydown', onGuideKeydown)
})
</script>

<template>
  <template v-if="osState.quickStartOpen">
    <!-- Highlight Ring -->
    <div
      v-if="highlightRect"
      aria-hidden="true"
      class="pointer-events-none fixed z-[44] rounded-[18px] border-2 border-[#0a84ff] bg-[#0a84ff]/[0.08] shadow-[0_0_0_1px_rgba(10,132,255,0.4),0_0_24px_rgba(10,132,255,0.3)] transition-opacity duration-150"
      :style="{
        left: `${highlightRect.left}px`,
        top: `${highlightRect.top}px`,
        width: `${highlightRect.width}px`,
        height: `${highlightRect.height}px`,
      }"
    />

    <!-- Coachmark Popover -->
    <aside
      role="region"
      aria-label="Quick Tour"
      class="fixed z-[45] rounded-[16px] border border-white/15 bg-[#19191d]/[0.92] p-[14px] text-white shadow-[0_24px_60px_rgba(0,0,0,0.58)] backdrop-blur-2xl transition-opacity duration-150"
      :style="cardStyle"
    >
      <div class="flex items-center justify-between gap-2">
        <div class="flex items-center gap-2 text-[11px] font-medium text-white/60 tabular-nums">
          <span>{{ osState.quickStartStep + 1 }}/3</span>
          <span class="flex items-center gap-1">
            <span
              v-for="i in 3"
              :key="i"
              class="h-1 rounded-full transition-all duration-200"
              :class="osState.quickStartStep === i - 1 ? 'w-4 bg-[#0a84ff]' : 'w-1 bg-white/30'"
            />
          </span>
        </div>

        <div class="flex items-center gap-1.5">
          <div class="inline-flex rounded-full bg-white/10 p-[2px] text-[10px] font-semibold">
            <button
              type="button"
              class="rounded-full px-1.5 py-0.5 transition-colors"
              :class="osState.language === 'en' ? 'bg-white/20 text-white' : 'text-white/55 hover:text-white'"
              @click="osState.language = 'en'"
            >
              EN
            </button>
            <button
              type="button"
              class="rounded-full px-1.5 py-0.5 transition-colors"
              :class="osState.language === 'id' ? 'bg-white/20 text-white' : 'text-white/55 hover:text-white'"
              @click="osState.language = 'id'"
            >
              ID
            </button>
          </div>
          <button
            type="button"
            aria-label="Close guide"
            class="flex h-5 w-5 items-center justify-center rounded-full text-white/60 hover:bg-white/10 hover:text-white"
            @click="dismissQuickStart()"
          >
            <X class="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <h2 class="mt-2 text-[14px] font-semibold leading-snug tracking-[-0.015em] text-white">
        {{ isId ? step.titleId : step.titleEn }}
      </h2>
      <p class="mt-1 text-[12px] leading-relaxed text-white/70">
        {{ isId ? step.bodyId : step.bodyEn }}
      </p>

      <button
        v-if="step.actionEn"
        type="button"
        class="mt-2 inline-flex items-center gap-1 text-[11.5px] font-medium text-[#38bdf8] transition-colors hover:text-[#7dd3fc]"
        @click="onAction"
      >
        <span>{{ isId ? step.actionId : step.actionEn }}</span>
        <ArrowRight class="h-3 w-3" />
      </button>

      <div class="mt-3 flex items-center justify-between pt-0.5">
        <button
          type="button"
          class="text-[11.5px] font-medium text-white/55 transition-colors hover:text-white"
          @click="dismissQuickStart()"
        >
          {{ isId ? 'Lewati' : 'Skip' }}
        </button>
        <button
          type="button"
          class="rounded-full bg-white px-4 py-1 text-[12px] font-semibold text-[#111216] transition-transform hover:bg-white/90 active:scale-[0.96]"
          @click="nextStep"
        >
          {{ osState.quickStartStep === 2 ? (isId ? 'Selesai' : 'Done') : isId ? 'Lanjut' : 'Next' }}
        </button>
      </div>
    </aside>
  </template>
</template>
