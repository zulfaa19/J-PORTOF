<script setup lang="ts">
import { ref } from 'vue'
import { Printer, ZoomIn, ZoomOut } from 'lucide-vue-next'
import { PORTFOLIO } from '@/data/portfolio'

const zoom = ref(100)

function printCv() {
  window.print()
}
</script>

<template>
  <div class="flex h-full w-full flex-col overflow-hidden bg-[#2b2d34] text-white">
    <!-- Preview Toolbar -->
    <div class="no-print flex shrink-0 items-center justify-between gap-2 border-b border-white/10 bg-[#1e1f25] px-4 py-2">
      <span class="text-[12px] font-medium text-white/80">CV.pdf — {{ PORTFOLIO.profile.fullName }}</span>
      <div class="flex items-center gap-1.5">
        <button
          type="button"
          class="rounded-md bg-white/10 p-1.5 hover:bg-white/20"
          aria-label="Zoom out"
          @click="zoom = Math.max(70, zoom - 10)"
        >
          <ZoomOut class="h-3.5 w-3.5" />
        </button>
        <span class="w-10 text-center text-[11px] tabular-nums">{{ zoom }}%</span>
        <button
          type="button"
          class="rounded-md bg-white/10 p-1.5 hover:bg-white/20"
          aria-label="Zoom in"
          @click="zoom = Math.min(130, zoom + 10)"
        >
          <ZoomIn class="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          class="ml-2 inline-flex items-center gap-1.5 rounded-md bg-[#0a84ff] px-2.5 py-1.5 text-[11px] font-medium text-white hover:bg-[#0071e3]"
          @click="printCv"
        >
          <Printer class="h-3.5 w-3.5" />
          <span>Cetak / PDF</span>
        </button>
      </div>
    </div>

    <!-- A4 Canvas -->
    <div class="os-scroll flex-1 overflow-auto p-4 sm:p-6">
      <article
        class="mx-auto max-w-[680px] origin-top rounded-lg bg-white p-7 text-[#18181b] shadow-2xl transition-transform sm:p-9"
        :style="{ transform: `scale(${zoom / 100})` }"
      >
        <header class="flex flex-col justify-between gap-4 border-b-2 border-[#18181b] pb-4 sm:flex-row sm:items-end">
          <div>
            <h1 class="text-[22px] font-bold tracking-[-0.02em]">{{ PORTFOLIO.profile.fullName }}</h1>
            <p class="mt-0.5 text-[12.5px] font-medium text-[#3f3f46]">
              {{ PORTFOLIO.profile.program }} · {{ PORTFOLIO.profile.university }}
            </p>
            <p class="text-[11.5px] text-[#52525b]">
              Semester {{ PORTFOLIO.profile.semester }} · IPK {{ PORTFOLIO.profile.gpa }}
            </p>
          </div>
          <div class="space-y-0.5 text-[11px] text-[#3f3f46] sm:text-right">
            <div>{{ PORTFOLIO.socials.email.address }}</div>
            <div>Instagram: {{ PORTFOLIO.socials.instagram.handle }}</div>
            <div>LinkedIn: {{ PORTFOLIO.socials.linkedin.handle }}</div>
          </div>
        </header>

        <section class="mt-5">
          <h2 class="text-[12px] font-bold uppercase tracking-wider text-[#1e3a8a]">Profil Singkat</h2>
          <p v-for="(p, i) in PORTFOLIO.about" :key="i" class="mt-1.5 text-[11.5px] leading-relaxed text-[#27272a]">
            {{ p }}
          </p>
        </section>

        <section class="mt-5">
          <h2 class="text-[12px] font-bold uppercase tracking-wider text-[#1e3a8a]">Pengalaman Utama</h2>
          <div class="mt-2 space-y-2.5 text-[11.5px]">
            <div>
              <div class="flex items-center justify-between font-semibold">
                <span>Staf PDD — KKN UM-BBM (Desa Maguan)</span>
                <span class="text-[#52525b]">UM-BBM</span>
              </div>
              <p class="mt-0.5 leading-relaxed text-[#3f3f46]">
                Mengelola Instagram {{ PORTFOLIO.experiences.kkn.instagramHandle }}, scriptwriter & voice over video profil Desa Maguan, serta video editor profil Kampung KB Desa Maguan.
              </p>
            </div>
            <div>
              <div class="flex items-center justify-between font-semibold">
                <span>{{ PORTFOLIO.profile.organization }}</span>
                <span class="text-[#52525b]">2024–2025</span>
              </div>
              <p class="mt-0.5 leading-relaxed text-[#3f3f46]">
                Aktif selama 2 periode kepengurusan termasuk SIE PDD Pengabdian Pendidikan HMD TEP 2025.
              </p>
            </div>
          </div>
        </section>

        <section class="mt-5">
          <h2 class="text-[12px] font-bold uppercase tracking-wider text-[#1e3a8a]">Proyek Pilihan</h2>
          <ul class="mt-2 grid grid-cols-1 gap-1.5 text-[11.5px] text-[#27272a] sm:grid-cols-2">
            <li>• {{ PORTFOLIO.projects.personalColorTraining.title }}</li>
            <li>• Pengembangan LMS Fotosintesis</li>
            <li>• 4 E-Book / E-Modul Interaktif Heyzine</li>
            <li>• Website Marketing Produk Ube Puff</li>
            <li>• Media Pembelajaran Scratch & Delphi-7</li>
            <li>• Infografis, Poster & 29 Slide Carousel</li>
          </ul>
        </section>

        <section class="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <h2 class="text-[12px] font-bold uppercase tracking-wider text-[#1e3a8a]">Hard Skills</h2>
            <p class="mt-1.5 text-[11px] leading-relaxed text-[#3f3f46]">
              {{ PORTFOLIO.skills.hard.join(' · ') }}
            </p>
          </div>
          <div>
            <h2 class="text-[12px] font-bold uppercase tracking-wider text-[#1e3a8a]">Soft Skills</h2>
            <p class="mt-1.5 text-[11px] leading-relaxed text-[#3f3f46]">
              {{ PORTFOLIO.skills.soft.join(' · ') }}
            </p>
          </div>
        </section>
      </article>
    </div>
  </div>
</template>
