<template>
  <div v-if="pending" class="text-jupiter-gray">Загрузка...</div>
  <div v-else-if="!product" class="text-jupiter-gray">Товар не найден.</div>
  <div v-else class="max-w-4xl mx-auto">
    <NuxtLink to="/catalog" class="text-jupiter-orange hover:underline mb-4 inline-block">← Каталог</NuxtLink>
    <div class="bg-white rounded-lg shadow border border-jupiter-light overflow-hidden flex flex-col md:flex-row">
      <div
        v-if="product.mainImage"
        class="md:w-1/2 aspect-square bg-cover bg-center"
        :style="{ backgroundImage: `url(${product.mainImage})` }"
      />
      <div v-else class="md:w-1/2 aspect-square bg-jupiter-light/50 flex items-center justify-center text-jupiter-gray">
        Нет фото
      </div>
      <div class="p-6 md:w-1/2 flex flex-col">
        <h1 class="text-2xl font-bold text-jupiter-blue">{{ product.name }}</h1>
        <p class="mt-2 text-2xl font-bold text-jupiter-orange">{{ formatPrice(product.price) }}</p>
        <p class="text-jupiter-gray mt-2">В наличии: {{ product.inStock }} шт.</p>
        <p v-if="product.description" class="mt-4 text-jupiter-gray">{{ product.description }}</p>
        <button
          type="button"
          class="mt-6 py-3 px-6 bg-jupiter-blue text-white rounded-lg hover:bg-blue-900 font-medium"
          @click="addToCart"
        >
          В корзину
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const id = route.params.id as string
const { getProduct } = useCatalog()
const { addItem } = useCart()

const product = ref<Awaited<ReturnType<typeof getProduct>>>(null)
const pending = ref(true)

function formatPrice(n: number) {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(n)
}

function addToCart() {
  if (product.value) addItem(product.value.id, 1, product.value.price)
}

onMounted(async () => {
  product.value = await getProduct(id)
  pending.value = false
  if (product.value) {
    useHead({
      title: `${product.value.name} — Юпитер`,
      meta: [{ name: 'description', content: product.value.description || product.value.name }],
    })
  }
})
</script>
