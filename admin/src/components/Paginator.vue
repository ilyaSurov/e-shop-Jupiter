<template>
  <div class="paginator" v-if="totalPages > 1">
    <button class="pag-btn" :disabled="page <= 1" @click="emit('change', page - 1)">‹</button>
    <button
      v-for="p in visiblePages"
      :key="p"
      class="pag-btn"
      :class="{ active: p === page }"
      @click="emit('change', p)"
    >{{ p }}</button>
    <button class="pag-btn" :disabled="page >= totalPages" @click="emit('change', page + 1)">›</button>
    <span class="pag-info">{{ page }} / {{ totalPages }} ({{ total }} записей)</span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ page: number; limit: number; total: number }>()
const emit = defineEmits<{ (e: 'change', page: number): void }>()

const totalPages = computed(() => Math.ceil(props.total / props.limit))

const visiblePages = computed(() => {
  const pages: number[] = []
  const tp = totalPages.value
  const cur = props.page
  const start = Math.max(1, cur - 2)
  const end = Math.min(tp, cur + 2)
  for (let i = start; i <= end; i++) pages.push(i)
  return pages
})
</script>

<style scoped>
.paginator {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 16px;
}
.pag-btn {
  min-width: 32px;
  height: 32px;
  padding: 0 8px;
  border: 1px solid #e2e8f0;
  background: #fff;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.15s;
}
.pag-btn:hover:not(:disabled) { background: #eef2ff; }
.pag-btn:disabled { opacity: 0.4; cursor: not-allowed; }
.pag-btn.active { background: #1e3a8a; color: #fff; border-color: #1e3a8a; }
.pag-info { margin-left: 8px; font-size: 13px; color: #64748b; }
</style>
