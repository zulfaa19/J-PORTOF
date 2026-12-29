<script setup lang="ts">
import { computed } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import { openApp, osState, quickMemoNote, updateQuickMemo } from '@/stores/osStore'

const memoText = computed({
  get: () => quickMemoNote.value?.content ?? '',
  set: (v: string) => updateQuickMemo(v),
})

function openNotes() {
  osState.selectedNoteId = 'quick-memo'
  openApp('notes')
}
</script>

<template>
  <div class="flex h-full w-full flex-col overflow-hidden bg-[#fffdf4] text-[#1d1d1f] select-none">
    <!-- Yellow Notes Header -->
    <div class="flex shrink-0 items-center justify-between bg-[#f5c518] px-3.5 py-2">
      <span class="text-[12px] font-semibold tracking-[-0.01em] text-[#3b2f00]">Quick Memo</span>
      <button
        type="button"
        class="inline-flex items-center gap-0.5 rounded-full bg-black/10 px-2 py-0.5 text-[10.5px] font-medium text-[#3b2f00] transition-colors hover:bg-black/20"
        @click="openNotes"
      >
        <span>Notes</span>
        <ArrowUpRight class="h-2.5 w-2.5" />
      </button>
    </div>

    <!-- Lined Cream Body -->
    <textarea
      v-model="memoText"
      aria-label="Quick Memo"
      placeholder="Tulis catatan singkat..."
      class="memo-lined min-h-0 flex-1 resize-none bg-transparent px-3.5 py-2 text-[12px] leading-[24px] text-[#1d1d1f] placeholder-[#a8a29e] outline-none select-text"
    />

    <!-- Footer Sync Status -->
    <div class="flex shrink-0 items-center justify-between px-3.5 pb-2 pt-0.5 text-[9.5px] font-medium text-[#8a806b] tabular-nums">
      <span class="inline-flex items-center gap-1.5">
        <span class="h-1.5 w-1.5 rounded-full bg-[#30a14e]" />
        <span>Synced with Notes</span>
      </span>
      <span>{{ memoText.length }} chars</span>
    </div>
  </div>
</template>
