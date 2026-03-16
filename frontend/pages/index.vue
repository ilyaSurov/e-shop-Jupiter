<template>
  <div class="space-y-16">
    <!-- HERO / SLIDER -->
    <section class="relative h-[70vh] min-h-[480px] max-h-[720px] overflow-hidden">
      <div class="absolute inset-0">
        <img
          src="/images/banner-1.png"
          alt="Строительные материалы Юпитер"
          class="w-full h-full object-cover"
        />
        <div class="absolute inset-0 bg-black/40" />
      </div>
      <div class="relative h-full flex items-center">
        <div class="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div class="text-white space-y-6">
            <h1 class="text-3xl md:text-5xl font-bold leading-tight">
              Строительные материалы оптом и в розницу
            </h1>
            <p class="text-base md:text-lg text-jupiter-light max-w-xl">
              Юпитер — надёжный поставщик для частных клиентов и строителей. Доставка по городу и области,
              честные цены и проверенные бренды.
            </p>
            <div class="flex flex-wrap gap-4">
              <NuxtLink
                to="/catalog"
                class="inline-flex items-center px-6 py-3 rounded-lg bg-jupiter-orange hover:bg-amber-600 font-medium text-white shadow-lg transition-colors"
              >
                Смотреть каталог
              </NuxtLink>
              <NuxtLink
                to="/contacts"
                class="inline-flex items-center px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 font-medium text-white border border-white/40 backdrop-blur-sm transition-colors"
              >
                Контакты и адрес
              </NuxtLink>
            </div>
          </div>
          <div class="hidden md:block">
            <AppSlider />
          </div>
        </div>
      </div>
    </section>

    <!-- INFOGRAPHICS -->
    <section class="container mx-auto px-4">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 justify-items-center">
        <div class="info-circle">
          <svg class="w-8 h-8 text-jupiter-orange mb-2" viewBox="0 0 24 24" fill="none">
            <path
              d="M3 7h13l3 5v5a2 2 0 0 1-2 2H8a5 5 0 0 1-5-5V7z"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <circle cx="9" cy="18" r="1.5" stroke="currentColor" stroke-width="1.6" />
            <circle cx="17" cy="18" r="1.5" stroke="currentColor" stroke-width="1.6" />
          </svg>
          <h3>Быстрая доставка</h3>
          <p>Привезём заказ по городу в течение дня.</p>
        </div>
        <div class="info-circle">
          <svg class="w-8 h-8 text-jupiter-orange mb-2" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 3 4 7v5c0 5 3.5 8.5 8 9 4.5-.5 8-4 8-9V7l-8-4z"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="m9 12 2 2 4-4"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <h3>Гарантия качества</h3>
          <p>Работаем только с проверенными производителями.</p>
        </div>
        <div class="info-circle">
          <svg class="w-8 h-8 text-jupiter-orange mb-2" viewBox="0 0 24 24" fill="none">
            <path
              d="M4 7h16v10H4z"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linejoin="round"
            />
            <path
              d="M8 11h8M8 15h4"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
            />
          </svg>
          <h3>Выгодные цены</h3>
          <p>Оптовые условия и скидки постоянным клиентам.</p>
        </div>
        <div class="info-circle">
          <svg class="w-8 h-8 text-jupiter-orange mb-2" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 5h14v14H5z"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linejoin="round"
            />
            <path
              d="M8 10h3v6H8zM13 8h3v8h-3z"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linejoin="round"
            />
          </svg>
          <h3>Поддержка 7 дней</h3>
          <p>Консультируем по подбору и наличию материалов.</p>
        </div>
      </div>
    </section>

    <!-- PRODUCT SLIDERS -->
    <section class="bg-jupiter-light/20 py-10">
      <div class="container mx-auto px-4">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-bold text-jupiter-blue">Подборки товаров</h2>
          <div class="inline-flex rounded-lg border border-jupiter-light bg-white overflow-hidden">
            <button
              type="button"
              class="px-4 py-2 text-sm font-medium"
              :class="activeTab === 'new' ? 'bg-jupiter-orange text-white' : 'text-jupiter-gray hover:bg-jupiter-light/40'"
              @click="activeTab = 'new'"
            >
              Новые
            </button>
            <button
              type="button"
              class="px-4 py-2 text-sm font-medium border-l border-jupiter-light"
              :class="activeTab === 'discount' ? 'bg-jupiter-orange text-white' : 'text-jupiter-gray hover:bg-jupiter-light/40'"
              @click="activeTab = 'discount'"
            >
              Со скидками
            </button>
          </div>
        </div>

        <div v-if="loading" class="text-jupiter-gray">Загрузка товаров...</div>
        <div v-else-if="(activeTab === 'new' ? newProducts : discountedProducts).length === 0" class="text-jupiter-gray">
          Товары пока не добавлены. Зайдите позже.
        </div>
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <ProductCard
            v-for="p in activeTab === 'new' ? newProducts : discountedProducts"
            :key="p.id"
            :product="p"
            :show-discount-badge="activeTab === 'discount'"
          />
        </div>
      </div>
    </section>

    <!-- REVIEWS -->
    <section class="container mx-auto px-4 pb-12">
      <h2 class="text-2xl font-bold text-jupiter-blue mb-4">Отзывы клиентов</h2>
      <div class="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory">
        <article
          v-for="review in reviews"
          :key="review.id"
          class="min-w-[260px] max-w-sm bg-white rounded-lg shadow border border-jupiter-light p-4 snap-start flex flex-col justify-between"
        >
          <div class="mb-3">
            <p class="font-semibold text-jupiter-blue">{{ review.name }}</p>
            <p class="text-xs text-jupiter-gray">{{ review.date }}</p>
          </div>
          <p class="text-sm text-jupiter-gray mb-3">
            {{ review.text }}
          </p>
          <div class="flex items-center justify-between mt-auto">
            <div class="flex items-center gap-1">
              <span
                v-for="n in 5"
                :key="n"
                class="inline-block"
              >
                <svg
                  class="w-4 h-4"
                  :class="n <= review.rating ? 'text-amber-500' : 'text-jupiter-light'"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    d="M10 1.5 7.6 7H2.5l4.1 3-1.6 5.5L10 12.9l5 2.6-1.6-5.5 4.1-3h-5.1L10 1.5z"
                  />
                </svg>
              </span>
            </div>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import ProductCard from '~/components/ProductCard.vue'
import { useCatalog } from '~/composables/useCatalog'

useHead({
  title: 'Юпитер — строительные материалы',
  meta: [
    { name: 'description', content: 'Интернет-магазин строительных материалов Юпитер. Каталог, доставка, контакты.' },
  ],
})

const { getNewProducts, getDiscountedProducts } = useCatalog()

const activeTab = ref<'new' | 'discount'>('new')
const newProducts = ref<Awaited<ReturnType<typeof getNewProducts>>>([])
const discountedProducts = ref<Awaited<ReturnType<typeof getDiscountedProducts>>>([])
const loading = ref(true)

interface Review {
  id: number
  name: string
  text: string
  rating: number
  date: string
}

const reviews = ref<Review[]>([
  {
    id: 1,
    name: 'Алексей, прораб',
    text: 'Заказываем здесь отделочные материалы для объектов. Удобный каталог, понятные цены и быстрая доставка по городу.',
    rating: 5,
    date: '01.03.2026',
  },
  {
    id: 2,
    name: 'Марина',
    text: 'Брала материалы для ремонта квартиры. Помогли подобрать всё по списку, заказ привезли точно в оговорённое время.',
    rating: 4,
    date: '18.02.2026',
  },
  {
    id: 3,
    name: 'Игорь',
    text: 'Отдельный плюс за возможность заказать оптом и в розницу. Удобно, когда нужно добрать пару позиций к основному заказу.',
    rating: 5,
    date: '10.02.2026',
  },
])

onMounted(async () => {
  try {
    ;[newProducts.value, discountedProducts.value] = await Promise.all([
      getNewProducts().catch(() => []),
      getDiscountedProducts().catch(() => []),
    ])
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.info-circle {
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: #1E3A8A;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 0.75rem;
}

.info-circle h3 {
  font-size: 0.85rem;
  font-weight: 600;
  color: #fff;
}

.info-circle p {
  margin-top: 0.25rem;
  font-size: 0.75rem;
  color: #fff;
}
</style>
