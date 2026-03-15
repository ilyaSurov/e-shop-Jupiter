<template>
  <div
    class="bg-white rounded-lg shadow-md border border-jupiter-light overflow-hidden hover:shadow-lg transition-shadow"
  >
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

function formatPrice(n: number) {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(n)
}

function addToCart() {
  addItem(props.product.id, 1, props.product.price)
}
</script>
