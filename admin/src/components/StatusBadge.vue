<template>
  <span :class="['badge', colorClass]">{{ label }}</span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ status: string }>()

const COLOR_MAP: Record<string, string> = {
  CREATED: 'badge--gray',
  PAYMENT_PENDING: 'badge--yellow',
  PAID: 'badge--green',
  IN_PROGRESS: 'badge--blue',
  SHIPPED: 'badge--orange',
  DELIVERED: 'badge--teal',
  CANCELLED: 'badge--red',
}

const colorClass = computed(() => COLOR_MAP[props.status] ?? 'badge--gray')
const label = computed(() => props.status)
</script>

<style scoped>
.badge {
  display: inline-block;
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.3px;
  text-transform: uppercase;
}
.badge--gray    { background: #e2e8f0; color: #4a5568; }
.badge--yellow  { background: #fefcbf; color: #744210; }
.badge--green   { background: #c6f6d5; color: #22543d; }
.badge--blue    { background: #bee3f8; color: #2a4365; }
.badge--orange  { background: #feebc8; color: #7b341e; }
.badge--teal    { background: #b2f5ea; color: #234e52; }
.badge--red     { background: #fed7d7; color: #742a2a; }
</style>
