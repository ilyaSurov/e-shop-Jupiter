<template>
  <div
    class="bg-white rounded-lg shadow-md border border-jupiter-light overflow-hidden hover:shadow-lg transition-shadow"
  >
    <button
      type="button"
      class="absolute mt-3 ml-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 border border-jupiter-light text-jupiter-gray hover:text-jupiter-orange hover:border-jupiter-orange transition-colors"
      aria-label="Добавить в избранное"
      @click.prevent="toggleWishlist"
    >
      <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <path
          d="M12.1 6.3 12 6.4l-.1-.1C10.1 4.6 7.4 4.6 5.7 6.2c-1.7 1.7-1.7 4.4 0 6.1l.1.1L12 18l6.2-5.6.1-.1c1.7-1.7 1.7-4.4 0-6.1-1.7-1.6-4.4-1.6-6.2.1Z"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>
    <NuxtLink :to="`/product/${product.id}`" class="block">
      <div
        v-if="product.mainImage"
        class="aspect-square bg-jupiter-light/50 bg-cover bg-center"
        :style="{ backgroundImage: `url(${product.mainImage})` }"
      />
      <div v-else class="aspect-square bg-jupiter-light/50 flex items-center justify-center text-jupiter-gray">
        Нет фото
      </div>
      <div class="p-4">
        <h3 class="font-semibold text-jupiter-gray line-clamp-2">{{ product.name }}</h3>
        <p class="mt-1 text-lg font-bold text-jupiter-orange">{{ formatPrice(product.price) }}</p>
        <p class="text-sm text-jupiter-gray">В наличии: {{ product.inStock }} шт.</p>
      </div>
    </NuxtLink>
    <div class="px-4 pb-4">
      <button
        type="button"
        class="w-full py-2 bg-jupiter-blue text-white rounded-lg hover:bg-blue-900 transition-colors text-sm font-medium"
        @click.prevent="addToCart"
      >
        В корзину
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/composables/useCatalog'

const props = defineProps<{ product: Product }>()

const { addItem } = useCart()
const { addToWishlist } = useWishlist()

function formatPrice(n: number) {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(n)
}

function addToCart() {
  addItem(props.product.id, 1, props.product.price)
}

async function toggleWishlist() {
  await addToWishlist(props.product)
}
</script>
