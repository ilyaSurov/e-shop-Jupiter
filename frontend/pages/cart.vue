<template>
  <div>
    <h1 class="text-2xl font-bold text-jupiter-blue mb-6">Корзина</h1>

    <div v-if="items.length === 0" class="bg-white rounded-xl p-10 text-center border border-jupiter-light shadow-sm">
      <svg class="w-14 h-14 text-jupiter-light mx-auto mb-4" viewBox="0 0 24 24" fill="none">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M3 6h18M16 10a4 4 0 01-8 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <p class="text-jupiter-gray mb-3">Корзина пуста</p>
      <NuxtLink to="/catalog" class="inline-block px-5 py-2 bg-jupiter-orange text-white rounded-lg text-sm font-medium hover:bg-amber-600 transition-colors">
        Перейти в каталог
      </NuxtLink>
    </div>

    <template v-else>
      <div class="space-y-3 mb-6">
        <div
          v-for="it in items"
          :key="it.productId"
          class="cart-row bg-white rounded-xl border border-jupiter-light shadow-sm overflow-hidden"
        >
          <!-- Clickable product info area -->
          <NuxtLink
            :to="`/product/${it.productId}`"
            class="cart-row__info flex items-center gap-4 p-4 min-w-0 hover:bg-gray-50/60 transition-colors"
          >
            <!-- Thumbnail -->
            <div class="cart-thumb flex-shrink-0">
              <img
                v-if="productDetails[it.productId]?.mainImage"
                :src="imgSrc(productDetails[it.productId]!.mainImage!)"
                :alt="productDetails[it.productId]?.name"
                class="w-full h-full object-contain"
              />
              <svg v-else class="w-8 h-8 text-jupiter-light" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" stroke-width="1.5"/>
                <path d="M3 15l5-5 4 4 3-3 6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>

            <!-- Name + price row -->
            <div class="min-w-0 flex-1">
              <p v-if="productDetails[it.productId]" class="text-sm font-semibold text-jupiter-blue line-clamp-2 leading-snug">
                {{ productDetails[it.productId]?.name }}
              </p>
              <p v-else class="text-xs text-jupiter-gray/60 italic">Загрузка...</p>
              <p class="mt-1 text-base font-bold text-jupiter-orange leading-none">
                {{ formatPrice(it.price) }}
              </p>
            </div>
          </NuxtLink>

          <!-- Controls -->
          <div class="cart-row__controls flex items-center gap-3 px-4 pb-4 pt-0 flex-wrap">
            <div class="flex items-center rounded-lg border border-jupiter-light overflow-hidden">
              <button
                type="button"
                class="w-8 h-8 flex items-center justify-center text-lg text-jupiter-gray hover:bg-gray-100 transition-colors disabled:opacity-40"
                :disabled="it.quantity <= 1"
                @click="setQty(it.productId, it.quantity - 1)"
              >−</button>
              <span class="w-9 text-center text-sm font-semibold text-jupiter-blue">{{ it.quantity }}</span>
              <button
                type="button"
                class="w-8 h-8 flex items-center justify-center text-lg text-jupiter-gray hover:bg-gray-100 transition-colors"
                @click="setQty(it.productId, it.quantity + 1)"
              >+</button>
            </div>
            <span class="text-sm font-medium text-jupiter-gray">
              = {{ formatPrice(it.price * it.quantity) }}
            </span>
            <button
              type="button"
              class="ml-auto inline-flex items-center gap-1 text-xs text-red-400 hover:text-red-600 transition-colors"
              @click="removeItem(it.productId)"
            >
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none">
                <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              Удалить
            </button>
          </div>
        </div>
      </div>

      <!-- Summary -->
      <div class="bg-white rounded-xl border border-jupiter-light shadow-sm p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p class="text-sm text-jupiter-gray">Итого <span class="font-medium">({{ totalQuantity }} {{ declQty(totalQuantity) }})</span>:</p>
          <p class="text-2xl font-bold text-jupiter-blue mt-0.5">{{ formatPrice(totalAmount) }}</p>
        </div>
        <NuxtLink
          to="/checkout"
          class="inline-flex items-center gap-2 px-7 py-3 bg-jupiter-orange text-white rounded-xl font-semibold text-sm hover:bg-amber-600 transition-colors shadow"
        >
          Оформить заказ
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </NuxtLink>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/composables/useCatalog'

useHead({ title: 'Корзина — Юпитер' })

const { items, totalQuantity, totalAmount, setQuantity, removeItem } = useCart()
const { getProduct } = useCatalog()

const runtimeConfig = useRuntimeConfig().public as { apiCatalogUrl: string }
const CATALOG_BASE = runtimeConfig.apiCatalogUrl.replace(/\/api\/?$/, '')

function imgSrc(url: string) {
  if (!url) return ''
  return url.startsWith('http') ? url : `${CATALOG_BASE}${url}`
}

const productDetails = ref<Record<string, Product>>({})

async function loadProductDetails() {
  const ids = items.value.map(i => i.productId)
  const results = await Promise.allSettled(ids.map(id => getProduct(id)))
  results.forEach((res, idx) => {
    if (res.status === 'fulfilled' && res.value) {
      productDetails.value[ids[idx]] = res.value as Product
    }
  })
}

onMounted(() => {
  loadProductDetails()
})

// Reload details if cart changes (items added from another page)
watch(() => items.value.map(i => i.productId).join(','), () => {
  loadProductDetails()
})

function formatPrice(n: number) {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(n)
}

function declQty(n: number) {
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod100 >= 11 && mod100 <= 14) return 'товаров'
  if (mod10 === 1) return 'товар'
  if (mod10 >= 2 && mod10 <= 4) return 'товара'
  return 'товаров'
}

function setQty(productId: string, q: number) {
  setQuantity(productId, Math.max(0, q))
}
</script>

<style scoped>
.cart-thumb {
  width: 72px;
  height: 72px;
  border-radius: 10px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}
.cart-row__info {
  text-decoration: none;
}
</style>
