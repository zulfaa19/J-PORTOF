<script setup lang="ts">
import { computed, ref } from 'vue'
import { PORTFOLIO } from '@/data/portfolio'
import { openLightbox } from '@/stores/osStore'

const filter = ref<'all' | 'poster' | 'sepen' | 'ebook' | 'digital'>('all')

interface GalleryItem {
  id: string
  cat: string
  title: string
  desc: string
  image: string
  url?: string
}

const items = computed<GalleryItem[]>(() => {
  const list: GalleryItem[] = [
    ...PORTFOLIO.projects.posters.map((p) => ({ id: p.id, cat: 'poster', title: p.title, desc: p.desc, image: p.image })),
    ...PORTFOLIO.projects.sepenPosters.map((p) => ({ id: p.id, cat: 'sepen', title: p.title, desc: p.desc, image: p.image })),
    ...PORTFOLIO.projects.ebooks.map((e) => ({ id: e.id, cat: 'ebook', title: e.title, desc: e.badge, image: e.coverImage, url: e.heyzineUrl })),
    ...PORTFOLIO.projects.digitalProjects.map((d) => ({ id: d.id, cat: 'digital', title: d.label, desc: d.screenType, image: d.image })),
  ]
  if (filter.value === 'all') return list
  return list.filter((i) => i.cat === filter.value)
})
</script>

<template>
  <div class="flex h-full w-full flex-col overflow-hidden">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.06] px-4 py-2.5 dark:border-white/[0.07]">
      <h2 class="text-[14px] font-bold">Galeri Karya Visual ({{ items.length }})</h2>
      <div class="no-scrollbar flex gap-1.5 overflow-x-auto text-[11px] font-medium">
        <button v-for="c in ['all', 'poster', 'sepen', 'ebook', 'digital']" :key="c" type="button" class="shrink-0 rounded-full px-2.5 py-1 capitalize" :class="filter === c ? 'bg-[#0a84ff] text-white' : 'bg-black/[0.06] dark:bg-white/10'" @click="filter = c as typeof filter">
          {{ c }}
        </button>
      </div>
    </div>

    <div class="os-scroll flex-1 overflow-y-auto p-4">
      <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        <button
          v-for="item in items"
          :key="item.id"
          type="button"
          class="group overflow-hidden rounded-2xl border border-black/10 bg-white text-left transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-xl dark:border-white/10 dark:bg-white/[0.04]"
          @click="openLightbox({ title: item.title, desc: item.desc, image: item.image, url: item.url, buttonText: 'Lihat E-Modul' })"
        >
          <div class="aspect-[4/5] w-full overflow-hidden bg-black/10">
            <img :src="item.image" :alt="item.title" class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
          </div>
          <div class="p-2.5">
            <div class="truncate text-[11.5px] font-semibold">{{ item.title }}</div>
            <div class="truncate text-[10px] opacity-55">{{ item.desc }}</div>
          </div>
        </button>
      </div>
    </div>
  </div>
</template>
