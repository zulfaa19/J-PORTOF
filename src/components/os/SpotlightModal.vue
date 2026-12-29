<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { ArrowRight, Search } from 'lucide-vue-next'
import { APP_REGISTRY, openApp, osState, type AppId } from '@/stores/osStore'
import { PORTFOLIO } from '@/data/portfolio'

interface SpotlightItem {
  id: string
  category: string
  title: string
  subtitle: string
  icon: string
  action: () => void
}

const query = ref('')
const activeIndex = ref(0)
const inputEl = ref<HTMLInputElement | null>(null)

const allItems = computed<SpotlightItem[]>(() => {
  const apps: SpotlightItem[] = (Object.keys(APP_REGISTRY) as AppId[]).map((id) => ({
    id: `app:${id}`,
    category: 'Applications',
    title: APP_REGISTRY[id].name,
    subtitle: APP_REGISTRY[id].title,
    icon: APP_REGISTRY[id].icon,
    action: () => openApp(id),
  }))

  const projects: SpotlightItem[] = [
    {
      id: 'proj:pc',
      category: 'Projects',
      title: PORTFOLIO.projects.personalColorTraining.title,
      subtitle: 'Pelatihan, E-Modul & LMS',
      icon: './image/pcposter.webp',
      action: () => openApp('projects', { category: 'personal-color' }),
    },
    ...PORTFOLIO.projects.digitalProjects.map((d) => ({
      id: `proj:${d.id}`,
      category: 'Projects',
      title: d.label,
      subtitle: 'Website / LMS / Media Pembelajaran',
      icon: d.image,
      action: () => openApp('projects', { category: 'digital' }),
    })),
    ...PORTFOLIO.projects.ebooks.map((e) => ({
      id: `proj:${e.id}`,
      category: 'E-Modul',
      title: e.title,
      subtitle: `${e.badge} · Heyzine Flipbook`,
      icon: e.coverImage,
      action: () => openApp('projects', { category: 'ebooks' }),
    })),
    ...PORTFOLIO.projects.posters.map((p) => ({
      id: `proj:${p.id}`,
      category: 'Poster',
      title: p.title,
      subtitle: 'Infografis & Poster',
      icon: p.image,
      action: () => openApp('projects', { category: 'posters' }),
    })),
    {
      id: 'exp:kkn',
      category: 'Experience',
      title: 'KKN UM-BBM',
      subtitle: `${PORTFOLIO.experiences.kkn.instagramHandle} · Desa Maguan`,
      icon: './image/idcard.webp',
      action: () => openApp('experience', { tab: 'kkn' }),
    },
    {
      id: 'exp:hmd',
      category: 'Experience',
      title: 'HMD TEP Universitas Negeri Malang',
      subtitle: 'Pengurus 2 periode (2024–2025)',
      icon: './image/me.webp',
      action: () => openApp('experience', { tab: 'college' }),
    },
  ]

  return [...apps, ...projects]
})

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return allItems.value.slice(0, 9)
  return allItems.value
    .filter((item) => `${item.title} ${item.subtitle} ${item.category}`.toLowerCase().includes(q))
    .slice(0, 10)
})

watch(
  () => osState.spotlightOpen,
  async (open) => {
    if (open) {
      query.value = ''
      activeIndex.value = 0
      await nextTick()
      inputEl.value?.focus()
    }
  }
)

function runItem(item?: SpotlightItem) {
  if (!item) return
  osState.spotlightOpen = false
  item.action()
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    osState.spotlightOpen = false
  } else if (e.key === 'ArrowDown') {
    e.preventDefault()
    activeIndex.value = Math.min(filtered.value.length - 1, activeIndex.value + 1)
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    activeIndex.value = Math.max(0, activeIndex.value - 1)
  } else if (e.key === 'Enter') {
    e.preventDefault()
    runItem(filtered.value[activeIndex.value])
  }
}
</script>

<template>
  <div
    v-if="osState.spotlightOpen"
    class="fixed inset-0 z-[80] flex items-start justify-center bg-black/30 px-3 pt-[12vh] backdrop-blur-[2px]"
    @click.self="osState.spotlightOpen = false"
  >
    <div
      role="dialog"
      aria-label="Spotlight Search"
      class="w-full max-w-[560px] overflow-hidden rounded-[18px] border border-white/20 bg-[#1a1b22]/[0.92] text-white shadow-[0_28px_80px_rgba(0,0,0,0.65)] backdrop-blur-2xl"
    >
      <div class="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
        <Search class="h-5 w-5 shrink-0 text-white/60" />
        <input
          ref="inputEl"
          v-model="query"
          type="text"
          placeholder="Cari aplikasi, proyek, e-modul, KKN, atau pengalaman..."
          class="w-full bg-transparent text-[16px] text-white placeholder-white/40 outline-none"
          @keydown="onKeydown"
        />
        <kbd class="hidden rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-medium text-white/60 sm:inline">ESC</kbd>
      </div>

      <div class="os-scroll max-h-[360px] overflow-y-auto p-2">
        <div v-if="filtered.length === 0" class="py-8 text-center text-[13px] text-white/50">
          Tidak ada hasil untuk "{{ query }}"
        </div>
        <button
          v-for="(item, idx) in filtered"
          :key="item.id"
          type="button"
          class="flex w-full items-center gap-3 rounded-[10px] px-3 py-2 text-left transition-colors"
          :class="idx === activeIndex ? 'bg-[#0a84ff] text-white' : 'hover:bg-white/10'"
          @mouseenter="activeIndex = idx"
          @click="runItem(item)"
        >
          <img :src="item.icon" alt="" class="h-8 w-8 shrink-0 rounded-[7px] object-cover" />
          <div class="min-w-0 flex-1">
            <div class="truncate text-[13px] font-medium">{{ item.title }}</div>
            <div class="truncate text-[11px] opacity-70">{{ item.category }} · {{ item.subtitle }}</div>
          </div>
          <ArrowRight class="h-3.5 w-3.5 shrink-0 opacity-60" />
        </button>
      </div>
    </div>
  </div>
</template>
