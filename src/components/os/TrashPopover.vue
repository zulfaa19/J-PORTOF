<script setup lang="ts">
import { RotateCcw, Trash2, X } from 'lucide-vue-next'
import { emptyTrash, openApp, osState, removeTrashItem, restoreAllTrash } from '@/stores/osStore'
import { ref } from 'vue'

const selectedId = ref<string | null>(null)
</script>

<template>
  <div
    v-if="osState.trashOpen"
    class="fixed bottom-[86px] right-4 z-[70] w-[332px] max-w-[calc(100vw-24px)] overflow-hidden rounded-[18px] border border-white/15 bg-[#1b1c24]/[0.94] text-white shadow-[0_24px_60px_rgba(0,0,0,0.62)] backdrop-blur-2xl"
    @click.stop
  >
    <div class="flex items-center justify-between border-b border-white/10 px-3.5 py-2.5">
      <div class="flex items-center gap-2 text-[12.5px] font-semibold">
        <img :src="'./macos-icons/trash.png'" alt="" class="h-4 w-4 object-contain" />
        <span>Trash ({{ osState.trashItems.length }})</span>
      </div>
      <button type="button" class="text-white/50 hover:text-white" @click="osState.trashOpen = false">
        <X class="h-4 w-4" />
      </button>
    </div>

    <div class="os-scroll max-h-[250px] overflow-y-auto p-2.5">
      <div v-if="osState.trashItems.length === 0" class="py-8 text-center text-[12px] text-white/50">
        Trash kosong.
      </div>
      <div v-else class="flex flex-col gap-1.5">
        <div
          v-for="item in osState.trashItems"
          :key="item.id"
          class="rounded-[12px] border border-white/[0.06] bg-white/[0.04] p-2 transition-colors hover:bg-white/[0.08]"
          @click="selectedId = selectedId === item.id ? null : item.id"
        >
          <div class="flex items-center gap-2.5">
            <img :src="item.icon" alt="" class="h-7 w-7 shrink-0 object-contain" />
            <div class="min-w-0 flex-1">
              <div class="truncate text-[11.5px] font-medium">{{ item.label }}</div>
              <div class="text-[10px] text-white/45">{{ item.sizeLabel }}</div>
            </div>
            <button
              type="button"
              class="rounded-md p-1 text-white/45 hover:bg-white/10 hover:text-white"
              title="Remove"
              @click.stop="removeTrashItem(item.id)"
            >
              <X class="h-3 w-3" />
            </button>
          </div>
          <div v-if="selectedId === item.id" class="mt-2 border-t border-white/10 pt-2 text-[11px] text-white/70">
            <p>{{ osState.language === 'id' ? item.noteId : item.noteEn }}</p>
            <button
              v-if="item.actionAppId"
              type="button"
              class="mt-1.5 text-[11px] font-medium text-[#38bdf8] hover:underline"
              @click="openApp(item.actionAppId!)"
            >
              {{ osState.language === 'id' ? item.actionLabelId : item.actionLabelEn }} →
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="flex items-center justify-between gap-2 border-t border-white/10 px-3 py-2">
      <button
        type="button"
        class="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-medium hover:bg-white/20"
        @click="restoreAllTrash()"
      >
        <RotateCcw class="h-3 w-3" />
        <span>Restore All</span>
      </button>
      <button
        type="button"
        class="inline-flex items-center gap-1 rounded-lg bg-[#ff453a]/20 px-2.5 py-1 text-[11px] font-medium text-[#ff6961] hover:bg-[#ff453a]/30 disabled:opacity-40"
        :disabled="osState.trashItems.length === 0"
        @click="emptyTrash()"
      >
        <Trash2 class="h-3 w-3" />
        <span>Empty Trash</span>
      </button>
    </div>
  </div>
</template>
