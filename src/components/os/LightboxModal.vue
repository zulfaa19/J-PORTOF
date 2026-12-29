<script setup lang="ts">
import { ExternalLink, X } from 'lucide-vue-next'
import { closeLightbox, osState } from '@/stores/osStore'
</script>

<template>
  <div
    v-if="osState.lightbox"
    class="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4 backdrop-blur-xl"
    @click.self="closeLightbox()"
  >
    <div class="relative flex max-h-[90vh] w-full max-w-[920px] flex-col overflow-hidden rounded-[20px] border border-white/15 bg-[#15161c] text-white shadow-2xl">
      <div class="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
        <div class="min-w-0">
          <div class="truncate text-[14px] font-semibold">{{ osState.lightbox.title }}</div>
          <div v-if="osState.lightbox.desc" class="truncate text-[11.5px] text-white/60">{{ osState.lightbox.desc }}</div>
        </div>
        <div class="flex shrink-0 items-center gap-2">
          <a
            v-if="osState.lightbox.url"
            :href="osState.lightbox.url"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 rounded-full bg-[#0a84ff] px-3 py-1.5 text-[11.5px] font-medium text-white hover:bg-[#0071e3]"
          >
            <span>{{ osState.lightbox.buttonText || 'Buka Tautan' }}</span>
            <ExternalLink class="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            aria-label="Close preview"
            class="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            @click="closeLightbox()"
          >
            <X class="h-4 w-4" />
          </button>
        </div>
      </div>
      <div class="flex flex-1 items-center justify-center overflow-auto bg-black/50 p-4">
        <img
          :src="osState.lightbox.image"
          :alt="osState.lightbox.title"
          class="max-h-[74vh] w-auto max-w-full rounded-xl object-contain"
        />
      </div>
    </div>
  </div>
</template>
