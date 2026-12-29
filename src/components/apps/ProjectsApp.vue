<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import {
  BookOpen,
  ExternalLink,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  Monitor,
  Palette,
  Search,
  Sparkles,
} from 'lucide-vue-next'
import { PORTFOLIO, ALL_CAROUSEL_COUNT, type CarouselSlide } from '@/data/portfolio'
import { openLightbox, osState } from '@/stores/osStore'

const q = ref('')
const missingSlides = reactive<Record<string, boolean>>({})

const categories = [
  { id: 'all', label: 'Semua Karya', icon: LayoutGrid, count: 6 },
  { id: 'ebooks', label: 'E-Book & E-Modul', icon: BookOpen, count: PORTFOLIO.projects.ebooks.length },
  { id: 'personal-color', label: 'Personal Color', icon: Palette, count: 3 },
  { id: 'digital', label: 'Website, LMS & Media', icon: Monitor, count: PORTFOLIO.projects.digitalProjects.length },
  { id: 'posters', label: 'Infografis & Poster', icon: ImageIcon, count: PORTFOLIO.projects.posters.length },
  { id: 'sepen', label: 'SIE PDD HMD TEP', icon: Sparkles, count: PORTFOLIO.projects.sepenPosters.length },
  { id: 'carousels', label: 'Desain Carousel', icon: Layers, count: ALL_CAROUSEL_COUNT },
]

function matches(text: string): boolean {
  const s = q.value.trim().toLowerCase()
  return !s || text.toLowerCase().includes(s)
}

const filteredEbooks = computed(() => PORTFOLIO.projects.ebooks.filter((e) => matches(`${e.title} ${e.badge}`)))
const filteredDigital = computed(() => PORTFOLIO.projects.digitalProjects.filter((d) => matches(d.label)))
const filteredPosters = computed(() => PORTFOLIO.projects.posters.filter((p) => matches(`${p.title} ${p.desc}`)))
const filteredSepen = computed(() => PORTFOLIO.projects.sepenPosters.filter((p) => matches(`${p.title} ${p.desc}`)))

function carouselBg(id: string): string {
  const palette = [
    'linear-gradient(135deg, #1e3a8a 0%, #6366f1 100%)',
    'linear-gradient(135deg, #0f766e 0%, #14b8a6 100%)',
    'linear-gradient(135deg, #7c2d12 0%, #ea580c 100%)',
    'linear-gradient(135deg, #4c1d95 0%, #a855f7 100%)',
    'linear-gradient(135deg, #1e293b 0%, #3b82f6 100%)',
    'linear-gradient(135deg, #831843 0%, #f43f5e 100%)',
  ]
  let h = 0
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % palette.length
  return palette[Math.abs(h)]
}

function openSlide(slide: CarouselSlide) {
  if (missingSlides[slide.id]) return
  openLightbox({ title: slide.title, desc: `Carousel Slide (${slide.ratio})`, image: slide.image })
}

const showSection = (id: string) => osState.projectsCategory === 'all' || osState.projectsCategory === id
</script>

<template>
  <div class="flex h-full w-full overflow-hidden">
    <!-- Sidebar -->
    <aside class="hidden w-[204px] shrink-0 flex-col border-r border-black/[0.07] bg-black/[0.03] p-2.5 dark:border-white/[0.07] dark:bg-white/[0.025] md:flex">
      <div class="px-2 pb-1.5 text-[10.5px] font-bold uppercase tracking-wider opacity-45">Kategori Proyek</div>
      <nav class="flex flex-col gap-0.5">
        <button
          v-for="cat in categories"
          :key="cat.id"
          type="button"
          class="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left text-[12.5px] transition-colors"
          :class="
            osState.projectsCategory === cat.id
              ? 'bg-[#0a84ff] font-medium text-white'
              : 'hover:bg-black/[0.05] dark:hover:bg-white/[0.06]'
          "
          @click="osState.projectsCategory = cat.id"
        >
          <span class="flex min-w-0 items-center gap-2">
            <component :is="cat.icon" class="h-3.5 w-3.5 shrink-0 opacity-85" />
            <span class="truncate">{{ cat.label }}</span>
          </span>
          <span
            class="rounded-full px-1.5 py-[1px] text-[10px] tabular-nums"
            :class="osState.projectsCategory === cat.id ? 'bg-white/25 text-white' : 'bg-black/[0.06] opacity-65 dark:bg-white/10'"
          >
            {{ cat.count }}
          </span>
        </button>
      </nav>
    </aside>

    <!-- Main Area -->
    <div class="flex min-w-0 flex-1 flex-col">
      <!-- Toolbar -->
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.06] px-4 py-2.5 dark:border-white/[0.07]">
        <div class="min-w-0">
          <h2 class="truncate text-[14px] font-bold">{{ PORTFOLIO.copywriting.projectsPageTitle }}</h2>
          <p class="truncate text-[11px] opacity-60">Isnaini Zulfa Rakhmania · 6 kategori karya</p>
        </div>
        <div class="flex items-center gap-2 rounded-lg border border-black/10 bg-black/[0.03] px-2.5 py-1 dark:border-white/10 dark:bg-white/[0.05]">
          <Search class="h-3.5 w-3.5 opacity-55" />
          <input
            v-model="q"
            type="text"
            placeholder="Cari karya..."
            class="w-[150px] bg-transparent text-[12px] outline-none sm:w-[190px]"
          />
        </div>
      </div>

      <!-- Mobile Category Pills -->
      <div class="no-scrollbar flex gap-1.5 overflow-x-auto border-b border-black/[0.06] px-3 py-2 dark:border-white/[0.07] md:hidden">
        <button
          v-for="cat in categories"
          :key="cat.id"
          type="button"
          class="shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors"
          :class="
            osState.projectsCategory === cat.id
              ? 'bg-[#0a84ff] text-white'
              : 'bg-black/[0.06] dark:bg-white/10'
          "
          @click="osState.projectsCategory = cat.id"
        >
          {{ cat.label }}
        </button>
      </div>

      <!-- Scrollable Gallery -->
      <div class="os-scroll flex-1 space-y-7 overflow-y-auto p-4 sm:p-5">
        <!-- Personal Color Training -->
        <section v-if="showSection('personal-color')" class="space-y-3">
          <div class="flex items-center justify-between gap-2">
            <div>
              <h3 class="text-[14px] font-bold">{{ PORTFOLIO.projects.personalColorTraining.title }}</h3>
              <p class="text-[11px] opacity-60">Program pelatihan berbasis teknologi, kurikulum, e-modul, dan LMS</p>
            </div>
            <a
              :href="PORTFOLIO.projects.personalColorTraining.heyzineUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0a84ff] px-3 py-1.5 text-[11.5px] font-medium text-white hover:bg-[#0071e3]"
            >
              <span>{{ PORTFOLIO.projects.personalColorTraining.buttonText }}</span>
              <ExternalLink class="h-3 w-3" />
            </a>
          </div>
          <p class="text-[12.5px] leading-relaxed opacity-80">
            {{ PORTFOLIO.projects.personalColorTraining.description }}
          </p>
          <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <button
              type="button"
              class="group overflow-hidden rounded-xl border border-black/10 bg-black/[0.03] text-left dark:border-white/10 dark:bg-white/[0.04]"
              @click="openLightbox({ title: 'Poster Pelatihan Personal Color', image: PORTFOLIO.projects.personalColorTraining.posterImage })"
            >
              <img :src="PORTFOLIO.projects.personalColorTraining.posterImage" alt="Poster Pelatihan" class="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              <div class="p-2 text-[11.5px] font-medium">Poster Pelatihan</div>
            </button>
            <button
              type="button"
              class="group overflow-hidden rounded-xl border border-black/10 bg-black/[0.03] text-left dark:border-white/10 dark:bg-white/[0.04]"
              @click="openLightbox({ title: 'Cover E-Modul Personal Color', image: PORTFOLIO.projects.personalColorTraining.ebookCoverImage, url: PORTFOLIO.projects.personalColorTraining.heyzineUrl, buttonText: 'Lihat E-Modul' })"
            >
              <img :src="PORTFOLIO.projects.personalColorTraining.ebookCoverImage" alt="Cover E-Modul" class="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              <div class="p-2 text-[11.5px] font-medium">Cover E-Modul</div>
            </button>
            <button
              type="button"
              class="group overflow-hidden rounded-xl border border-black/10 bg-black/[0.03] text-left dark:border-white/10 dark:bg-white/[0.04]"
              @click="openLightbox({ title: 'Tampilan LMS Tablet Personal Color', image: PORTFOLIO.projects.personalColorTraining.lmsTabletImage })"
            >
              <img :src="PORTFOLIO.projects.personalColorTraining.lmsTabletImage" alt="Tampilan LMS Tablet" class="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              <div class="p-2 text-[11.5px] font-medium">Tampilan LMS Tablet</div>
            </button>
          </div>
        </section>

        <!-- E-Book & E-Modul -->
        <section v-if="showSection('ebooks') && filteredEbooks.length" class="space-y-3">
          <h3 class="text-[14px] font-bold">Pengembangan E-Book / E-Modul (Heyzine)</h3>
          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div
              v-for="book in filteredEbooks"
              :key="book.id"
              class="flex flex-col overflow-hidden rounded-xl border border-black/10 bg-white dark:border-white/10 dark:bg-white/[0.04]"
            >
              <button
                type="button"
                class="relative aspect-[3/4] w-full overflow-hidden bg-black/10"
                @click="openLightbox({ title: book.title, desc: book.badge, image: book.coverImage, url: book.heyzineUrl, buttonText: book.buttonText })"
              >
                <img :src="book.coverImage" :alt="book.title" class="h-full w-full object-cover transition-transform duration-300 hover:scale-105" />
                <span class="absolute left-2 top-2 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur">
                  {{ book.badge }}
                </span>
              </button>
              <div class="flex flex-1 flex-col justify-between gap-2 p-3">
                <div class="text-[12px] font-semibold leading-snug">{{ book.title }}</div>
                <a
                  :href="book.heyzineUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center justify-center gap-1 rounded-lg bg-[#0a84ff] px-2.5 py-1.5 text-[11px] font-medium text-white hover:bg-[#0071e3]"
                >
                  <span>{{ book.buttonText }}</span>
                  <ExternalLink class="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <!-- Website, LMS & Media -->
        <section v-if="showSection('digital') && filteredDigital.length" class="space-y-3">
          <h3 class="text-[14px] font-bold">Website, LMS & Media Pembelajaran</h3>
          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              v-for="proj in filteredDigital"
              :key="proj.id"
              type="button"
              class="group overflow-hidden rounded-xl border border-black/10 bg-white text-left dark:border-white/10 dark:bg-white/[0.04]"
              @click="openLightbox({ title: proj.label, desc: `Tipe: ${proj.screenType}`, image: proj.image })"
            >
              <div class="aspect-[16/10] w-full overflow-hidden bg-black/10">
                <img :src="proj.image" :alt="proj.label" class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div class="flex items-center justify-between gap-2 p-3">
                <div class="truncate text-[12.5px] font-semibold">{{ proj.label }}</div>
                <span class="shrink-0 rounded-full bg-black/[0.06] px-2 py-0.5 text-[10px] font-medium uppercase dark:bg-white/10">
                  {{ proj.screenType }}
                </span>
              </div>
            </button>
          </div>
        </section>

        <!-- Infografis & Poster -->
        <section v-if="showSection('posters') && filteredPosters.length" class="space-y-3">
          <h3 class="text-[14px] font-bold">Infografis & Poster</h3>
          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <button
              v-for="poster in filteredPosters"
              :key="poster.id"
              type="button"
              class="group flex flex-col overflow-hidden rounded-xl border border-black/10 bg-white text-left dark:border-white/10 dark:bg-white/[0.04]"
              @click="openLightbox({ title: poster.title, desc: poster.desc, image: poster.image })"
            >
              <div class="aspect-[3/4] w-full overflow-hidden bg-black/10">
                <img :src="poster.image" :alt="poster.title" class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div class="p-2.5">
                <div class="text-[12px] font-semibold leading-snug">{{ poster.title }}</div>
                <p class="mt-1 line-clamp-2 text-[10.5px] opacity-65">{{ poster.desc }}</p>
              </div>
            </button>
          </div>
        </section>

        <!-- SIE PDD HMD TEP 2025 -->
        <section v-if="showSection('sepen') && filteredSepen.length" class="space-y-3">
          <h3 class="text-[14px] font-bold">SIE PDD — Desain Pengabdian Pendidikan HMD TEP 2025</h3>
          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <button
              v-for="item in filteredSepen"
              :key="item.id"
              type="button"
              class="group flex flex-col overflow-hidden rounded-xl border border-black/10 bg-white text-left dark:border-white/10 dark:bg-white/[0.04]"
              @click="openLightbox({ title: item.title, desc: item.desc, image: item.image })"
            >
              <div class="aspect-[4/5] w-full overflow-hidden bg-black/10">
                <img :src="item.image" :alt="item.title" class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div class="p-2.5">
                <div class="text-[12px] font-semibold leading-snug">{{ item.title }}</div>
                <p class="mt-1 line-clamp-2 text-[10.5px] opacity-65">{{ item.desc }}</p>
              </div>
            </button>
          </div>
        </section>

        <!-- Desain Carousel (all 29 slides across 4 groups + hand mockup) -->
        <section v-if="showSection('carousels')" class="space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 class="text-[14px] font-bold">Desain Carousel (29 Slide)</h3>
              <p class="text-[11px] opacity-65">Top Row 4×2 · Bottom Left 3×3 · Bottom Right 3×2 ×2 · Mockup Smartphone</p>
            </div>
            <button
              type="button"
              class="inline-flex items-center gap-2 rounded-full border border-black/10 bg-black/[0.04] px-3 py-1.5 text-[11px] font-medium hover:bg-black/10 dark:border-white/15 dark:bg-white/[0.06] dark:hover:bg-white/15"
              @click="openLightbox({ title: 'Mockup Smartphone Carousel', image: PORTFOLIO.projects.carousels.handMockup })"
            >
              <img :src="PORTFOLIO.projects.carousels.handMockup" alt="" class="h-5 w-5 rounded object-cover" />
              <span>Lihat Mockup HP</span>
            </button>
          </div>

          <div class="space-y-2">
            <h4 class="text-[12px] font-semibold opacity-80">Top Row — 4×2 (Rasio 1:1)</h4>
            <div class="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <button
                v-for="s in PORTFOLIO.projects.carousels.topRow"
                :key="s.id"
                type="button"
                class="relative aspect-square overflow-hidden rounded-xl border border-white/15 text-left transition-transform hover:scale-[1.02]"
                :style="{ background: carouselBg(s.id) }"
                @click="openSlide(s)"
              >
                <img
                  v-if="!missingSlides[s.id]"
                  :src="s.image"
                  :alt="s.title"
                  class="h-full w-full object-cover"
                  @error="missingSlides[s.id] = true"
                />
                <div v-else class="flex h-full flex-col justify-between p-3 text-white">
                  <span class="self-start rounded-full bg-white/20 px-1.5 py-0.5 text-[9px] font-semibold">1:1</span>
                  <span class="text-[11.5px] font-semibold leading-snug">{{ s.title }}</span>
                </div>
              </button>
            </div>
          </div>

          <div class="space-y-2">
            <h4 class="text-[12px] font-semibold opacity-80">Bottom Left — 3×3 (Rasio 4:5)</h4>
            <div class="grid grid-cols-3 gap-2.5">
              <button
                v-for="s in PORTFOLIO.projects.carousels.bottomLeft"
                :key="s.id"
                type="button"
                class="relative aspect-[4/5] overflow-hidden rounded-xl border border-white/15 text-left transition-transform hover:scale-[1.02]"
                :style="{ background: carouselBg(s.id) }"
                @click="openSlide(s)"
              >
                <img
                  v-if="!missingSlides[s.id]"
                  :src="s.image"
                  :alt="s.title"
                  class="h-full w-full object-cover"
                  @error="missingSlides[s.id] = true"
                />
                <div v-else class="flex h-full flex-col justify-between p-3 text-white">
                  <span class="self-start rounded-full bg-white/20 px-1.5 py-0.5 text-[9px] font-semibold">4:5</span>
                  <span class="text-[11px] font-semibold leading-snug">{{ s.title }}</span>
                </div>
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div class="space-y-2">
              <h4 class="text-[12px] font-semibold opacity-80">Bottom Right Top — 3×2 (Rasio 1:1)</h4>
              <div class="grid grid-cols-3 gap-2">
                <button
                  v-for="s in PORTFOLIO.projects.carousels.bottomRightTop"
                  :key="s.id"
                  type="button"
                  class="relative aspect-square overflow-hidden rounded-xl border border-white/15 text-left"
                  :style="{ background: carouselBg(s.id) }"
                  @click="openSlide(s)"
                >
                  <img
                    v-if="!missingSlides[s.id]"
                    :src="s.image"
                    :alt="s.title"
                    class="h-full w-full object-cover"
                    @error="missingSlides[s.id] = true"
                  />
                  <div v-else class="flex h-full flex-col justify-between p-2 text-white">
                    <span class="self-start rounded-full bg-white/20 px-1.5 py-0.5 text-[8.5px] font-semibold">1:1</span>
                    <span class="line-clamp-3 text-[10px] font-semibold leading-tight">{{ s.title }}</span>
                  </div>
                </button>
              </div>
            </div>

            <div class="space-y-2">
              <h4 class="text-[12px] font-semibold opacity-80">Bottom Right Bottom — 3×2 (Rasio 1:1)</h4>
              <div class="grid grid-cols-3 gap-2">
                <button
                  v-for="s in PORTFOLIO.projects.carousels.bottomRightBottom"
                  :key="s.id"
                  type="button"
                  class="relative aspect-square overflow-hidden rounded-xl border border-white/15 text-left"
                  :style="{ background: carouselBg(s.id) }"
                  @click="openSlide(s)"
                >
                  <img
                    v-if="!missingSlides[s.id]"
                    :src="s.image"
                    :alt="s.title"
                    class="h-full w-full object-cover"
                    @error="missingSlides[s.id] = true"
                  />
                  <div v-else class="flex h-full flex-col justify-between p-2 text-white">
                    <span class="self-start rounded-full bg-white/20 px-1.5 py-0.5 text-[8.5px] font-semibold">1:1</span>
                    <span class="line-clamp-3 text-[10px] font-semibold leading-tight">{{ s.title }}</span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>
