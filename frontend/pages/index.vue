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
      <div class="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-8 justify-items-center">
        <div class="info-circle">
          <svg class="w-10 h-10 text-jupiter-orange mb-2" viewBox="0 0 24 24" fill="none">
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
          <svg class="w-10 h-10 text-jupiter-orange mb-2" viewBox="0 0 24 24" fill="none">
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
          <svg class="w-10 h-10 text-jupiter-orange mb-2" viewBox="0 0 24 24" fill="none">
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
          <svg class="w-10 h-10 text-jupiter-orange mb-2" viewBox="0 0 24 24" fill="none">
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
        <div class="info-circle">
          <svg class="w-10 h-10 text-jupiter-orange mb-2" viewBox="0 0 24 24" fill="none">
            <path
              d="M3 9h18M9 3v18M3 3h18v18H3z"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M14 7h2M14 12h2M14 17h2"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
            />
          </svg>
          <h3>Широкий ассортимент</h3>
          <p>Более 5 000 позиций строительных материалов.</p>
        </div>
      </div>
    </section>

    <!-- CATEGORIES NAV -->
    <section v-if="homeRootCategories.length" class="container mx-auto px-4">
      <div class="flex items-center justify-between mb-5">
        <h2 class="text-2xl font-bold text-jupiter-blue">Категории</h2>
        <NuxtLink
          to="/catalog"
          class="inline-flex items-center gap-1.5 text-sm font-medium text-jupiter-orange hover:text-amber-600 transition-colors"
        >
          Все категории
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none">
            <path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </NuxtLink>
      </div>

      <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 md:gap-4">
        <NuxtLink
          v-for="cat in homeRootCategories"
          :key="cat.id"
          :to="`/catalog?categoryId=${cat.id}`"
          class="home-cat-card"
        >
          <div class="home-cat-card__img">
            <img
              v-if="cat.image"
              :src="homeCatImgSrc(cat.image)"
              :alt="cat.name"
              class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <svg v-else class="w-8 h-8 text-jupiter-gray/30" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" stroke-width="1.5"/>
              <path d="M3 9h18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              <circle cx="8" cy="15" r="1.5" fill="currentColor"/>
            </svg>
          </div>
          <div class="home-cat-card__name">{{ cat.name }}</div>
        </NuxtLink>
      </div>
    </section>

    <!-- PRODUCT SLIDERS -->
    <section class="bg-jupiter-light/20 py-10">
      <div class="container mx-auto px-4">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-bold text-jupiter-blue">Подборки товаров</h2>
          <div class="flex items-center gap-3">
            <div class="inline-flex rounded-lg border border-jupiter-light bg-white overflow-hidden">
              <button
                type="button"
                class="px-4 py-2 text-sm font-medium"
                :class="activeTab === 'new' ? 'bg-jupiter-orange text-white' : 'text-jupiter-gray hover:bg-jupiter-light/40'"
                @click="activeTab = 'new'"
              >Новые</button>
              <button
                type="button"
                class="px-4 py-2 text-sm font-medium border-l border-jupiter-light"
                :class="activeTab === 'discount' ? 'bg-jupiter-orange text-white' : 'text-jupiter-gray hover:bg-jupiter-light/40'"
                @click="activeTab = 'discount'"
              >Со скидками</button>
            </div>
            <!-- Slider nav buttons -->
            <div class="flex gap-1">
              <button type="button" class="prod-nav-btn" aria-label="Назад" @click="scrollProducts(-1)">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M14 6 8 12l6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </button>
              <button type="button" class="prod-nav-btn" aria-label="Вперёд" @click="scrollProducts(1)">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M10 6l6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </button>
            </div>
          </div>
        </div>

        <div v-if="loading" class="text-jupiter-gray py-6">Загрузка товаров...</div>
        <div v-else-if="(activeTab === 'new' ? newProducts : discountedProducts).length === 0" class="text-jupiter-gray py-6">
          Товары пока не добавлены. Зайдите позже.
        </div>
        <div v-else ref="prodSliderRef" class="prod-slider">
          <div
            v-for="p in activeTab === 'new' ? newProducts : discountedProducts"
            :key="p.id"
            class="prod-slide"
          >
            <ProductCard
              :product="p"
              :show-discount-badge="activeTab === 'discount'"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- BRANDS -->
    <section class="container mx-auto px-4">
      <h2 class="text-2xl font-bold text-jupiter-blue mb-6">Проверенные производители</h2>
      <div class="brands-track-wrapper overflow-hidden relative">
        <div
          class="brands-track flex items-center gap-8"
          :style="{ transform: `translateX(-${brandOffset}px)`, transition: brandTransition }"
        >
          <div
            v-for="(logo, idx) in brandLogos"
            :key="idx"
            class="brand-card flex-shrink-0 w-36 h-36 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center justify-center p-4 hover:shadow-md hover:border-jupiter-orange/40 transition-all duration-200"
          >
            <img
              :src="logo"
              :alt="`Производитель ${(idx % 8) + 1}`"
              class="max-w-full max-h-full object-contain select-none"
              draggable="false"
            />
          </div>
        </div>
        <div class="brands-fade-left pointer-events-none absolute inset-y-0 left-0 w-16 z-10" />
        <div class="brands-fade-right pointer-events-none absolute inset-y-0 right-0 w-16 z-10" />
      </div>
    </section>

    <!-- REVIEWS -->
    <section v-if="reviews.length" class="container mx-auto px-4 pb-12">
      <h2 class="text-2xl font-bold text-jupiter-blue mb-4">Отзывы клиентов</h2>
      <div class="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide">
        <article
          v-for="review in reviews"
          :key="review.id"
          class="min-w-[280px] max-w-sm bg-white rounded-xl shadow-sm border border-jupiter-light p-5 snap-start flex flex-col gap-3 flex-shrink-0"
        >
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-full bg-jupiter-blue/10 flex items-center justify-center flex-shrink-0">
              <span class="text-jupiter-blue font-bold text-sm">{{ (review.name || '?')[0].toUpperCase() }}</span>
            </div>
            <div>
              <p class="font-semibold text-jupiter-blue text-sm">{{ review.name || 'Клиент' }}</p>
              <p class="text-xs text-jupiter-gray/60">{{ review.date }}</p>
            </div>
          </div>
          <p class="text-sm text-jupiter-gray leading-relaxed">{{ review.text }}</p>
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

const { getNewProducts, getDiscountedProducts, getCategories } = useCatalog()

const runtimeConfig = useRuntimeConfig().public as { apiCatalogUrl: string }
const CATALOG_BASE = runtimeConfig.apiCatalogUrl.replace(/\/api\/?$/, '')
function homeCatImgSrc(url: string) {
  if (!url) return ''
  return url.startsWith('http') ? url : `${CATALOG_BASE}${url}`
}

const homeCategories = ref<Awaited<ReturnType<typeof getCategories>>>([])
const homeRootCategories = computed(() => homeCategories.value.filter((c) => !c.parentId))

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

// --- PRODUCT SLIDER ---
const prodSliderRef = ref<HTMLElement | null>(null)

function scrollProducts(dir: 1 | -1) {
  if (!prodSliderRef.value) return
  const step = prodSliderRef.value.clientWidth * 0.75
  prodSliderRef.value.scrollBy({ left: dir * step, behavior: 'smooth' })
}

// --- REVIEWS from API ---
interface Review {
  id: string
  name?: string | null
  text: string
  date: string
}

const reviews = ref<Review[]>([])

async function loadReviews() {
  try {
    const config = useRuntimeConfig().public as { apiUserUrl: string }
    const data = await $fetch<{ id: string; name?: string | null; message: string; createdAt: string }[]>(
      `${config.apiUserUrl}/feedback/reviews`,
    )
    reviews.value = (Array.isArray(data) ? data : []).map((r) => ({
      id: r.id,
      name: r.name,
      text: r.message,
      date: new Date(r.createdAt).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' }),
    }))
  } catch {
    reviews.value = []
  }
}

// --- BRANDS SLIDER ---
const BRAND_COUNT = 8
const CARD_WIDTH = 144  // w-36 = 144px
const CARD_GAP = 32     // gap-8 = 32px
const CARD_STEP = CARD_WIDTH + CARD_GAP

const brandLogos = ref([
  ...Array.from({ length: BRAND_COUNT }, (_, i) => `/images/brend-jupiter/${i + 1}.png`),
  ...Array.from({ length: BRAND_COUNT }, (_, i) => `/images/brend-jupiter/${i + 1}.png`),
  ...Array.from({ length: BRAND_COUNT }, (_, i) => `/images/brend-jupiter/${i + 1}.png`),
])

const brandOffset = ref(BRAND_COUNT * CARD_STEP)
const brandTransition = ref('transform 0.5s ease')
let brandTimer: ReturnType<typeof setInterval> | null = null

function stepBrand() {
  brandOffset.value += CARD_STEP
  if (brandOffset.value >= BRAND_COUNT * 2 * CARD_STEP) {
    setTimeout(() => {
      brandTransition.value = 'none'
      brandOffset.value = BRAND_COUNT * CARD_STEP
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          brandTransition.value = 'transform 0.5s ease'
        })
      })
    }, 510)
  }
}

function startBrandAuto() {
  if (brandTimer) return
  brandTimer = setInterval(stepBrand, 2200)
}

function stopBrandAuto() {
  if (!brandTimer) return
  clearInterval(brandTimer)
  brandTimer = null
}
// --- END BRANDS SLIDER ---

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
  startBrandAuto()
  try {
    ;[newProducts.value, discountedProducts.value, homeCategories.value] = await Promise.all([
      getNewProducts().catch(() => []),
      getDiscountedProducts().catch(() => []),
      getCategories().catch(() => []),
    ])
  } finally {
    loading.value = false
  }
  loadReviews()
})

onBeforeUnmount(() => {
  stopAuto()
  stopBrandAuto()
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

.brands-fade-left {
  background: linear-gradient(to right, white 0%, transparent 100%);
}

.brands-fade-right {
  background: linear-gradient(to left, white 0%, transparent 100%);
}

/* --- Category cards on homepage --- */
.home-cat-card {
  display: flex;
  flex-direction: column;
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  text-decoration: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
}
.home-cat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(30, 58, 138, 0.13);
}
.home-cat-card__img {
  aspect-ratio: 1;
  background: #f1f5f9;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}
.home-cat-card__name {
  padding: 8px 8px 10px;
  text-align: center;
  font-size: 12px;
  font-weight: 600;
  color: #1E3A8A;
  line-height: 1.35;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: break-word;
}

/* --- Product slider --- */
.prod-slider {
  display: flex;
  gap: 16px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  -ms-overflow-style: none;
  padding-bottom: 8px;
}
.prod-slider::-webkit-scrollbar { display: none; }

.prod-slide {
  flex: 0 0 220px;
  scroll-snap-align: start;
}

@media (min-width: 640px) { .prod-slide { flex: 0 0 200px; } }
@media (min-width: 768px) { .prod-slide { flex: 0 0 210px; } }
@media (min-width: 1024px) { .prod-slide { flex: 0 0 220px; } }

.prod-nav-btn {
  width: 34px; height: 34px;
  border-radius: 8px;
  border: 1.5px solid #e2e8f0;
  background: #fff;
  display: inline-flex; align-items: center; justify-content: center;
  cursor: pointer; color: #64748b;
  transition: border-color .15s, color .15s, background .15s;
}
.prod-nav-btn:hover {
  border-color: #f97316; color: #f97316; background: #fff7ed;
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
