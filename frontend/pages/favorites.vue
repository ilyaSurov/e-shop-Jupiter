<template>
  <div>
    <h1 class="text-2xl font-bold text-jupiter-blue mb-6">Избранные товары</h1>
    <div v-if="pending" class="text-jupiter-gray">Загрузка избранного...</div>
    <div v-else-if="!showItems.length" class="text-jupiter-gray">В избранном пока нет товаров.</div>
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
      <ProductCard
        v-for="p in showItems"
        :key="p.id"
        :product="p"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import ProductCard from '~/components/ProductCard.vue'
import { useWishlist } from '~/composables/useWishlist'
import { useCatalog } from '~/composables/useCatalog'

useHead({ title: 'Избранные товары — Юпитер' })

const { apiItems, guestItems, loadWishlist } = useWishlist()
const { getProduct } = useCatalog()
const { isLoggedIn } = useAuth()

const pending = ref(true)

const showItems = ref<Awaited<ReturnType<typeof getProduct>>[]>([])

onMounted(async () => {
  await loadWishlist()
  if (isLoggedIn.value) {
    showItems.value = (apiItems.value || []).map((x) => x.product).filter(Boolean) as any
  } else {
    const ids = (guestItems.value || []).map((x) => x.productId)
    const products = await Promise.all(ids.map((id) => getProduct(id)))
    showItems.value = products.filter(Boolean) as any
  }
  pending.value = false
})
</script>

