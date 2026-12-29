<script setup lang="ts">
import { computed } from 'vue'
import { Plus, Trash2 } from 'lucide-vue-next'
import { addNote, deleteNote, osState } from '@/stores/osStore'

const activeNote = computed(
  () => osState.notes.find((n) => n.id === osState.selectedNoteId) ?? osState.notes[0]
)
</script>

<template>
  <div class="flex h-full w-full overflow-hidden">
    <!-- Sidebar -->
    <aside class="flex w-[160px] shrink-0 flex-col border-r border-black/[0.07] bg-black/[0.03] dark:border-white/[0.07] dark:bg-white/[0.025] sm:w-[220px]">
      <div class="flex items-center justify-between border-b border-black/[0.06] px-3 py-2 dark:border-white/[0.06]">
        <span class="text-[11.5px] font-semibold opacity-70">Catatan ({{ osState.notes.length }})</span>
        <button
          type="button"
          title="Catatan Baru"
          class="flex h-6 w-6 items-center justify-center rounded-md hover:bg-black/10 dark:hover:bg-white/10"
          @click="addNote()"
        >
          <Plus class="h-3.5 w-3.5" />
        </button>
      </div>
      <div class="os-scroll flex-1 overflow-y-auto p-1.5">
        <button
          v-for="n in osState.notes"
          :key="n.id"
          type="button"
          class="mb-0.5 flex w-full flex-col rounded-lg px-2.5 py-2 text-left transition-colors"
          :class="
            activeNote?.id === n.id
              ? 'bg-[#f5c518]/25 text-inherit ring-1 ring-[#f5c518]/40'
              : 'hover:bg-black/[0.05] dark:hover:bg-white/[0.05]'
          "
          @click="osState.selectedNoteId = n.id"
        >
          <span class="truncate text-[12px] font-semibold">{{ n.title || 'Tanpa Judul' }}</span>
          <span class="truncate text-[10px] opacity-55">{{ n.content || 'Kosong' }}</span>
        </button>
      </div>
    </aside>

    <!-- Editor -->
    <div v-if="activeNote" class="flex min-w-0 flex-1 flex-col bg-[#fffdf4] text-[#1d1d1f] dark:bg-[#1e1f24] dark:text-[#f4f4f5]">
      <div class="flex items-center justify-between gap-2 border-b border-black/[0.06] px-4 py-2 dark:border-white/[0.07]">
        <input
          v-model="activeNote.title"
          type="text"
          placeholder="Judul catatan..."
          class="min-w-0 flex-1 bg-transparent text-[14px] font-bold outline-none"
        />
        <button
          v-if="activeNote.id !== 'quick-memo'"
          type="button"
          class="rounded-md p-1.5 text-rose-500 hover:bg-rose-500/10"
          title="Hapus catatan"
          @click="deleteNote(activeNote.id)"
        >
          <Trash2 class="h-3.5 w-3.5" />
        </button>
      </div>
      <textarea
        v-model="activeNote.content"
        placeholder="Mulai menulis..."
        class="os-scroll flex-1 resize-none bg-transparent p-4 text-[13px] leading-relaxed outline-none"
      />
      <div class="flex items-center justify-between border-t border-black/[0.06] px-4 py-1.5 text-[10.5px] opacity-60 tabular-nums dark:border-white/[0.07]">
        <span>{{ activeNote.id === 'quick-memo' ? '● Synced with Quick Memo widget' : activeNote.updatedAt }}</span>
        <span>{{ activeNote.content.length }} chars</span>
      </div>
    </div>
  </div>
</template>
