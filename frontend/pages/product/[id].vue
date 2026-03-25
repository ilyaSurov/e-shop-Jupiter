<template>
  <div v-if="pending" class="text-jupiter-gray py-16 text-center">Загрузка...</div>
  <div v-else-if="!product" class="text-jupiter-gray py-16 text-center">Товар не найден.</div>
  <div v-else class="max-w-5xl mx-auto space-y-8">

    <NuxtLink to="/catalog" class="text-jupiter-orange hover:underline inline-flex items-center gap-1 text-sm">
      <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      Каталог
    </NuxtLink>

    <!-- Main block: gallery + info -->
    <div class="bg-white rounded-2xl shadow border border-jupiter-light overflow-hidden flex flex-col md:flex-row">

      <!-- Gallery -->
      <div class="md:w-1/2 flex flex-col gap-3 p-4 bg-gray-50">
        <div class="relative aspect-square rounded-xl overflow-hidden bg-jupiter-light/40">
          <img
            v-if="activeImage"
            :src="imgSrc(activeImage)"
            :alt="product.name"
            class="w-full h-full object-contain transition-opacity duration-200"
          />
          <div v-else class="w-full h-full flex items-center justify-center text-jupiter-gray text-sm">
            Нет фото
          </div>
        </div>

        <!-- Thumbnails -->
        <div v-if="allImages.length > 1" class="flex gap-2 flex-wrap">
          <button
            v-for="(img, i) in allImages"
            :key="i"
            type="button"
            class="w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-150 flex-shrink-0"
            :class="img === activeImage ? 'border-jupiter-orange' : 'border-transparent hover:border-jupiter-light'"
            @click="activeImage = img"
          >
            <img :src="imgSrc(img)" :alt="`Фото ${i + 1}`" class="w-full h-full object-cover" />
          </button>
        </div>
      </div>

      <!-- Info -->
      <div class="p-6 md:w-1/2 flex flex-col gap-4">
        <div>
          <p v-if="product.brand" class="text-xs font-semibold text-jupiter-orange uppercase tracking-wider mb-1">{{ product.brand }}</p>
          <h1 class="text-2xl font-bold text-jupiter-blue leading-snug">{{ product.name }}</h1>
          <p v-if="product.sku" class="text-xs text-jupiter-gray mt-1">Артикул: {{ product.sku }}</p>
        </div>

        <p class="text-3xl font-bold text-jupiter-orange">{{ formatPrice(product.price) }}</p>

        <div class="flex items-center gap-2">
          <span
            class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium"
            :class="product.inStock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'"
          >
            <span class="w-2 h-2 rounded-full" :class="product.inStock > 0 ? 'bg-green-500' : 'bg-red-400'" />
            {{ product.inStock > 0 ? `В наличии: ${product.inStock} шт.` : 'Нет в наличии' }}
          </span>
        </div>

        <div v-if="product.categoryId" class="text-sm text-jupiter-gray">
          Категория: <span class="text-jupiter-blue font-medium">{{ categoryName }}</span>
        </div>

        <button
          type="button"
          class="mt-auto w-full py-3 px-6 bg-jupiter-blue text-white rounded-xl hover:bg-blue-900 font-semibold transition-colors duration-200 flex items-center justify-center gap-2"
          :disabled="product.inStock === 0"
          :class="product.inStock === 0 ? 'opacity-50 cursor-not-allowed' : ''"
          @click="addToCart"
        >
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none"><path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          В корзину
        </button>
      </div>
    </div>

    <!-- Description + Characteristics -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

      <!-- Description -->
      <div class="bg-white rounded-2xl shadow border border-jupiter-light p-6 space-y-3">
        <h2 class="text-lg font-bold text-jupiter-blue flex items-center gap-2">
          <svg class="w-5 h-5 text-jupiter-orange" viewBox="0 0 24 24" fill="none"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          Описание
        </h2>
        <p v-if="product.description" class="text-sm text-jupiter-gray leading-relaxed whitespace-pre-wrap">{{ product.description }}</p>
        <p v-else class="text-sm text-jupiter-gray italic">Описание не указано.</p>
      </div>

      <!-- Characteristics -->
      <div class="bg-white rounded-2xl shadow border border-jupiter-light p-6 space-y-3">
        <h2 class="text-lg font-bold text-jupiter-blue flex items-center gap-2">
          <svg class="w-5 h-5 text-jupiter-orange" viewBox="0 0 24 24" fill="none"><path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          Характеристики
        </h2>
        <div v-if="charEntries.length" class="divide-y divide-gray-100">
          <div
            v-for="[key, val] in charEntries"
            :key="key"
            class="flex justify-between items-center py-2 text-sm"
          >
            <span class="text-jupiter-gray">{{ formatKey(key) }}</span>
            <span class="font-medium text-jupiter-blue text-right ml-4">{{ val }}</span>
          </div>
        </div>
        <p v-else class="text-sm text-jupiter-gray italic">Характеристики не указаны.</p>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const id = route.params.id as string
const { getProduct, getCategories } = useCatalog()
const { addItem } = useCart()

const product = ref<Awaited<ReturnType<typeof getProduct>>>(null)
const pending = ref(true)
const activeImage = ref<string | null>(null)
const categories = ref<{ id: string; name: string }[]>([])

const runtimeConfig = useRuntimeConfig().public as { apiCatalogUrl: string }
const CATALOG_BASE = runtimeConfig.apiCatalogUrl.replace(/\/api\/?$/, '')

function imgSrc(url: string) {
  if (!url) return ''
  return url.startsWith('http') ? url : `${CATALOG_BASE}${url}`
}

const allImages = computed(() => {
  if (!product.value) return []
  const list: string[] = []
  if (product.value.mainImage) list.push(product.value.mainImage)
  for (const img of product.value.images ?? []) {
    if (img && !list.includes(img)) list.push(img)
  }
  return list
})

const categoryName = computed(() => {
  if (!product.value?.categoryId) return ''
  return categories.value.find(c => c.id === product.value!.categoryId)?.name ?? ''
})

const charEntries = computed(() => {
  const chars = product.value?.characteristics
  if (!chars || typeof chars !== 'object') return []
  return Object.entries(chars).filter(([, v]) => v !== null && v !== undefined && v !== '')
})

function formatKey(key: string) {
  return key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, ' ')
}

function formatPrice(n: number) {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(n)
}

function addToCart() {
  if (product.value) addItem(product.value.id, 1, product.value.price)
}

onMounted(async () => {
  const [p, cats] = await Promise.all([
    getProduct(id),
    getCategories().catch(() => []),
  ])
  product.value = p
  categories.value = cats
  pending.value = false

  if (p) {
    activeImage.value = p.mainImage ?? (p.images?.[0] ?? null)
    useHead({
      title: `${p.name} — Юпитер`,
      meta: [{ name: 'description', content: p.description || p.name }],
    })
  }
})
</script>
