<template>
  <div class="relative bg-white rounded-lg shadow-sm border border-jupiter-light overflow-hidden hover:shadow-md transition-shadow duration-200">

    <!-- Wishlist button -->
    <button
      type="button"
      class="absolute top-2 right-2 z-10 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/90 border transition-colors"
      :class="inWishlist
        ? 'border-jupiter-orange text-jupiter-orange'
        : 'border-jupiter-light text-jupiter-gray hover:text-jupiter-orange hover:border-jupiter-orange'"
      aria-label="Добавить в избранное"
      @click.prevent="toggleWishlist"
    >
      <svg class="w-3.5 h-3.5" viewBox="0 0 24 24">
        <path
          d="M12.1 6.3 12 6.4l-.1-.1C10.1 4.6 7.4 4.6 5.7 6.2c-1.7 1.7-1.7 4.4 0 6.1l.1.1L12 18l6.2-5.6.1-.1c1.7-1.7 1.7-4.4 0-6.1-1.7-1.6-4.4-1.6-6.2.1Z"
          :fill="inWishlist ? 'currentColor' : 'none'"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>

    <NuxtLink :to="`/product/${product.id}`" class="block">
      <!-- Image -->
      <div class="aspect-[4/3] bg-gray-50 flex items-center justify-center overflow-hidden">
        <img
          v-if="product.mainImage"
          :src="imgSrc(product.mainImage)"
          :alt="product.name"
          class="w-full h-full object-contain p-1"
        />
        <svg v-else class="w-10 h-10 text-jupiter-light" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" stroke-width="1.5"/>
          <circle cx="8.5" cy="8.5" r="1.5" stroke="currentColor" stroke-width="1.5"/>
          <path d="M21 15l-5-5L5 21" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>

      <div class="p-3">
        <h3 class="text-xs font-semibold text-jupiter-gray line-clamp-2 leading-snug min-h-[2.5rem]">{{ product.name }}</h3>
        <p class="mt-1 text-base font-bold text-jupiter-orange">{{ formatPrice(product.price) }}</p>
        <p class="text-xs mt-0.5" :class="product.inStock > 0 ? 'text-green-600' : 'text-red-400'">
          {{ product.inStock > 0 ? `В наличии: ${product.inStock} шт.` : 'Нет в наличии' }}
        </p>
      </div>
    </NuxtLink>

    <div class="px-3 pb-3">
      <button
        type="button"
        class="w-full py-1.5 bg-jupiter-blue text-white rounded-md hover:bg-blue-900 transition-colors text-xs font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        :disabled="product.inStock === 0"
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
const { addToWishlist, isInWishlist } = useWishlist()

const runtimeConfig = useRuntimeConfig().public as { apiCatalogUrl: string }
const CATALOG_BASE = runtimeConfig.apiCatalogUrl.replace(/\/api\/?$/, '')

function imgSrc(url: string) {
  if (!url) return ''
  return url.startsWith('http') ? url : `${CATALOG_BASE}${url}`
}

const inWishlist = computed(() => isInWishlist(props.product.id))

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
