<template>
  <div class="space-y-6">

    <!-- Page heading -->
    <div class="flex items-center gap-3 flex-wrap">
      <h1 class="text-2xl font-bold text-jupiter-blue">
        {{ selectedCategoryName ?? 'Каталог' }}
      </h1>
      <button
        v-if="selectedCategoryName"
        type="button"
        class="inline-flex items-center gap-1 text-sm text-jupiter-gray hover:text-jupiter-orange transition-colors"
        @click="selectCategory('')"
      >
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none">
          <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
        </svg>
        Сбросить категорию
      </button>
    </div>

    <!-- Categories -->
    <section v-if="categories.length">
      <div class="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">

        <!-- "Все" pill -->
        <button
          type="button"
          class="category-pill flex-shrink-0"
          :class="!filters.categoryId ? 'category-pill--active' : 'category-pill--idle'"
          @click="selectCategory('')"
        >
          <div class="category-pill__img category-pill__img--all">
            <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none">
              <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <span class="category-pill__name">Все</span>
        </button>

        <!-- Category cards -->
        <button
          v-for="cat in rootCategories"
          :key="cat.id"
          type="button"
          class="category-pill flex-shrink-0"
          :class="filters.categoryId === cat.id ? 'category-pill--active' : 'category-pill--idle'"
          @click="selectCategory(cat.id)"
        >
          <div class="category-pill__img">
            <img
              v-if="cat.image"
              :src="imgSrc(cat.image)"
              :alt="cat.name"
              class="w-full h-full object-cover"
            />
            <svg v-else class="w-6 h-6 text-jupiter-gray/50" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" stroke-width="1.6"/>
              <path d="M3 9h18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
            </svg>
          </div>
          <span class="category-pill__name">{{ cat.name }}</span>
        </button>
      </div>
    </section>

    <!-- Filters -->
    <div class="flex flex-wrap gap-3 items-center bg-white border border-jupiter-light rounded-xl px-4 py-3">
      <input
        v-model.number="filters.priceFrom"
        type="number"
        placeholder="Цена от"
        class="px-3 py-1.5 border border-jupiter-light rounded-lg text-sm w-24 focus:outline-none focus:border-jupiter-orange"
      />
      <input
        v-model.number="filters.priceTo"
        type="number"
        placeholder="Цена до"
        class="px-3 py-1.5 border border-jupiter-light rounded-lg text-sm w-24 focus:outline-none focus:border-jupiter-orange"
      />
      <input
        v-model="filters.brand"
        type="text"
        placeholder="Бренд"
        class="px-3 py-1.5 border border-jupiter-light rounded-lg text-sm w-36 focus:outline-none focus:border-jupiter-orange"
      />
      <label class="flex items-center gap-2 text-sm text-jupiter-gray cursor-pointer select-none">
        <input v-model="filters.inStock" type="checkbox" class="accent-jupiter-orange" />
        Только в наличии
      </label>
      <button
        type="button"
        class="ml-auto px-4 py-1.5 bg-jupiter-blue text-white text-sm font-medium rounded-lg hover:bg-blue-900 transition-colors"
        @click="load"
      >
        Применить
      </button>
      <button
        v-if="hasActiveFilters"
        type="button"
        class="px-3 py-1.5 text-sm text-jupiter-gray border border-jupiter-light rounded-lg hover:bg-gray-50 transition-colors"
        @click="resetFilters"
      >
        Сбросить
      </button>
    </div>

    <!-- Products -->
    <div v-if="pending" class="text-jupiter-gray py-8 text-center">Загрузка...</div>
    <div v-else-if="products.length === 0" class="text-jupiter-gray py-12 text-center">
      Товаров не найдено.
    </div>
    <div v-else class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      <ProductCard v-for="p in products" :key="p.id" :product="p" />
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Каталог — Юпитер',
  meta: [{ name: 'description', content: 'Каталог строительных материалов Юпитер.' }],
})

const route = useRoute()
const router = useRouter()
const { getProducts, getCategories } = useCatalog()

const runtimeConfig = useRuntimeConfig().public as { apiCatalogUrl: string }
const CATALOG_BASE = runtimeConfig.apiCatalogUrl.replace(/\/api\/?$/, '')

function imgSrc(url: string) {
  if (!url) return ''
  return url.startsWith('http') ? url : `${CATALOG_BASE}${url}`
}

const products = ref<Awaited<ReturnType<typeof getProducts>>>([])
const categories = ref<Awaited<ReturnType<typeof getCategories>>>([])
const pending = ref(true)

const filters = ref({
  priceFrom: undefined as number | undefined,
  priceTo: undefined as number | undefined,
  categoryId: '',
  brand: '',
  inStock: false,
})

const rootCategories = computed(() =>
  categories.value.filter(c => !c.parentId),
)

const selectedCategoryName = computed(() => {
  if (!filters.value.categoryId) return null
  return categories.value.find(c => c.id === filters.value.categoryId)?.name ?? null
})

const hasActiveFilters = computed(() =>
  !!filters.value.priceFrom || !!filters.value.priceTo ||
  !!filters.value.brand || filters.value.inStock,
)

function selectCategory(id: string) {
  filters.value.categoryId = id
  router.replace({
    query: {
      ...route.query,
      categoryId: id || undefined,
    },
  })
  load()
}

function resetFilters() {
  filters.value.priceFrom = undefined
  filters.value.priceTo = undefined
  filters.value.brand = ''
  filters.value.inStock = false
  load()
}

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

onMounted(async () => {
  if (route.query.categoryId) {
    filters.value.categoryId = route.query.categoryId as string
  }
  const [, cats] = await Promise.all([load(), getCategories().catch(() => [])])
  categories.value = cats
})
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar { display: none; }
.scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }

.category-pill {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  width: 84px;
  cursor: pointer;
  transition: transform 0.15s ease;
}
.category-pill:hover { transform: translateY(-2px); }

.category-pill__img {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  overflow: hidden;
  border: 2.5px solid transparent;
  background: #f1f5f9;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
  flex-shrink: 0;
}
.category-pill__img--all {
  color: #4B5563;
}
.category-pill--active .category-pill__img {
  border-color: #F59E0B;
  box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.2);
}
.category-pill--idle .category-pill__img {
  border-color: #e2e8f0;
}
.category-pill--idle:hover .category-pill__img {
  border-color: #F59E0B;
}

.category-pill__name {
  font-size: 11px;
  font-weight: 500;
  color: #4B5563;
  text-align: center;
  line-height: 1.3;
  width: 80px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: break-word;
}
.category-pill--active .category-pill__name {
  color: #F59E0B;
  font-weight: 600;
}
</style>
