<template>
  <div>
    <h1 class="text-2xl font-bold text-jupiter-blue mb-6">Избранные товары</h1>
    <div v-if="pending" class="text-jupiter-gray">Загрузка избранного...</div>
    <div v-else-if="!items.length" class="text-jupiter-gray">В избранном пока нет товаров.</div>
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
      <ProductCard
        v-for="w in items"
        :key="w.id"
        :product="w.product!"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import ProductCard from '~/components/ProductCard.vue'
import { useWishlist } from '~/composables/useWishlist'

definePageMeta({ middleware: 'auth' })

useHead({ title: 'Избранные товары — Юпитер' })

const { items, loadWishlist } = useWishlist()
const pending = ref(true)

onMounted(async () => {
  await loadWishlist()
  pending.value = false
})
</script>

