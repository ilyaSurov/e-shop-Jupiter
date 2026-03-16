<template>
  <div class="space-y-16">
    <!-- HERO / SLIDER -->
    <section
      class="hero-slider relative overflow-hidden"
      @mouseenter="pauseAuto"
      @mouseleave="resumeAuto"
    >
      <div
        class="hero-slide absolute inset-0"
        :style="{ backgroundImage: `url(${slides[currentSlide]?.img})` }"
      >
        <div class="hero-overlay absolute inset-0" />
      </div>
      <div class="relative h-full flex items-center">
        <div class="container mx-auto px-4 pl-6 md:pl-16">
          <div class="text-white space-y-5 max-w-2xl">
            <h1 class="text-3xl md:text-5xl font-bold leading-tight">
              {{ slides[currentSlide]?.title }}
            </h1>
            <p class="text-base md:text-lg text-jupiter-light">
              {{ slides[currentSlide]?.subtitle }}
            </p>
            <NuxtLink
              to="/catalog"
              class="inline-flex items-center px-6 py-3 rounded-lg bg-jupiter-orange hover:bg-amber-600 font-medium text-white shadow-lg transition-colors"
            >
              {{ slides[currentSlide]?.btnText }}
            </NuxtLink>
          </div>
        </div>
      </div>

      <button
        type="button"
        class="hero-nav hero-prev"
        aria-label="Предыдущий слайд"
        @click="prevSlide"
      >
        <svg viewBox="0 0 24 24" class="w-4 h-4" fill="none">
          <path d="M14 6 8 12l6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
      <button
        type="button"
        class="hero-nav hero-next"
        aria-label="Следующий слайд"
        @click="nextSlide"
      >
        <svg viewBox="0 0 24 24" class="w-4 h-4" fill="none">
          <path d="M10 6 16 12l-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>

      <ul class="hero-dots" aria-label="Переключение слайдов">
        <li v-for="(_, idx) in slides" :key="idx">
          <button
            type="button"
            class="hero-dot"
            :class="idx === currentSlide ? 'is-active' : ''"
            :aria-label="`Слайд ${idx + 1}`"
            @click="goToSlide(idx)"
          />
        </li>
      </ul>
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

const slides = ref([
  {
    img: '/images/banner-1.png',
    title: 'Строительные материалы оптом и в розницу',
    subtitle:
      'Доставка по Пензе и области, честные цены и проверенные бренды для вашего ремонта.',
    btnText: 'Смотреть каталог',
  },
  {
    img: '/images/banner-2.png',
    title: 'Всё для стройки — от фундамента до отделки',
    subtitle:
      'Подберём материалы под смету и поможем быстро собрать заказ по списку.',
    btnText: 'Смотреть каталог',
  },
  {
    img: '/images/banner-3.png',
    title: 'Скидки для постоянных клиентов и опта',
    subtitle:
      'Гибкие условия, консультации и поддержка на всех этапах закупки.',
    btnText: 'Смотреть каталог',
  },
])

const currentSlide = ref(0)
let timer: ReturnType<typeof setInterval> | null = null

function goToSlide(idx: number) {
  currentSlide.value = (idx + slides.value.length) % slides.value.length
}

function nextSlide() {
  goToSlide(currentSlide.value + 1)
}

function prevSlide() {
  goToSlide(currentSlide.value - 1)
}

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

function startAuto() {
  if (timer) return
  timer = setInterval(() => nextSlide(), 5000)
}

function stopAuto() {
  if (!timer) return
  clearInterval(timer)
  timer = null
}

function pauseAuto() {
  stopAuto()
}

function resumeAuto() {
  startAuto()
}

onMounted(async () => {
  startAuto()
  try {
    ;[newProducts.value, discountedProducts.value] = await Promise.all([
      getNewProducts().catch(() => []),
      getDiscountedProducts().catch(() => []),
    ])
  } finally {
    loading.value = false
  }
})

onBeforeUnmount(() => {
  stopAuto()
})
</script>

<style scoped>
.hero-slider {
  width: 100%;
  height: 600px;
}

@media (min-width: 1024px) {
  .hero-slider {
    height: 70vh;
    min-height: 600px;
    max-height: 820px;
  }
}

.hero-slide {
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
}

.hero-overlay {
  background: rgba(0, 0, 0, 0.4);
}

.hero-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.4);
  background: rgba(255, 255, 255, 0.12);
  color: white;
  font-size: 28px;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s, transform 0.2s;
}

.hero-nav:hover {
  background: rgba(255, 255, 255, 0.18);
  transform: translateY(-50%) scale(1.02);
}

.hero-prev {
  left: 16px;
}

.hero-next {
  right: 16px;
}

.hero-dots {
  position: absolute;
  left: 50%;
  bottom: 16px;
  transform: translateX(-50%);
  display: flex;
  gap: 10px;
  padding: 10px 14px;
  border-radius: 9999px;
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.25);
}

.hero-dot {
  width: 10px;
  height: 10px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.55);
  border: 0;
  cursor: pointer;
  transition: transform 0.2s, background 0.2s;
}

.hero-dot.is-active {
  background: #f59e0b;
  transform: scale(1.15);
}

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
