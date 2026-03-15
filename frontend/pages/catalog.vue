<template>
  <div>
    <h1 class="text-2xl font-bold text-jupiter-blue mb-6">Каталог</h1>
    <div class="flex flex-wrap gap-4 mb-6">
      <input
        v-model.number="filters.priceFrom"
        type="number"
        placeholder="Цена от"
        class="px-3 py-2 border border-jupiter-light rounded w-28"
      />
      <input
        v-model.number="filters.priceTo"
        type="number"
        placeholder="Цена до"
        class="px-3 py-2 border border-jupiter-light rounded w-28"
      />
      <input
        v-model="filters.brand"
        type="text"
        placeholder="Бренд"
        class="px-3 py-2 border border-jupiter-light rounded w-40"
      />
      <label class="flex items-center gap-2 text-jupiter-gray">
        <input v-model="filters.inStock" type="checkbox" />
        Только в наличии
      </label>
      <button
        type="button"
        class="px-4 py-2 bg-jupiter-blue text-white rounded hover:bg-blue-900"
        @click="load"
      >
        Применить
      </button>
    </div>
    <div v-if="pending" class="text-jupiter-gray">Загрузка...</div>
    <div v-else-if="products.length === 0" class="text-jupiter-gray">Товаров не найдено.</div>
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <ProductCard v-for="p in products" :key="p.id" :product="p" />
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Каталог — Юпитер',
  meta: [{ name: 'description', content: 'Каталог строительных материалов Юпитер.' }],
})

const { getProducts } = useCatalog()
const products = ref<Awaited<ReturnType<typeof getProducts>>>([])
const pending = ref(true)
const filters = ref({
  priceFrom: undefined as number | undefined,
  priceTo: undefined as number | undefined,
  categoryId: '',
  brand: '',
  inStock: false,
})

async function load() {
  pending.value = true
  try {
    products.value = await getProducts({
      priceFrom: filters.value.priceFrom,
      priceTo: filters.value.priceTo,
      categoryId: filters.value.categoryId || undefined,
      brand: filters.value.brand || undefined,
      inStock: filters.value.inStock || undefined,
    })
  } finally {
    pending.value = false
  }
}

onMounted(load)
</script>
