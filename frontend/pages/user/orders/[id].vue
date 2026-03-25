<template>
  <div class="max-w-3xl mx-auto space-y-6">

    <!-- Back -->
    <NuxtLink
      to="/user/profile"
      class="inline-flex items-center gap-1.5 text-sm text-jupiter-gray hover:text-jupiter-orange transition-colors"
    >
      <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none">
        <path d="M19 12H5M12 5l-7 7 7 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      Мои заказы
    </NuxtLink>

    <!-- Loading -->
    <div v-if="pending" class="bg-white rounded-2xl border border-jupiter-light p-10 text-center text-jupiter-gray">
      Загрузка...
    </div>

    <!-- Not found -->
    <div v-else-if="!order" class="bg-white rounded-2xl border border-jupiter-light p-10 text-center space-y-3">
      <p class="text-jupiter-gray">Заказ не найден или недоступен.</p>
      <NuxtLink to="/user/profile" class="text-jupiter-orange hover:underline text-sm">Вернуться к списку заказов</NuxtLink>
    </div>

    <template v-else>

      <!-- Header -->
      <div class="bg-white rounded-2xl border border-jupiter-light shadow-sm p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p class="text-xs text-jupiter-gray/60 uppercase font-semibold tracking-wide mb-1">Заказ</p>
          <h1 class="text-xl font-bold text-jupiter-blue leading-none">
            #{{ order.id.slice(0, 8).toUpperCase() }}
          </h1>
          <p class="text-xs text-jupiter-gray mt-1">{{ formatDate(order.createdAt) }}</p>
        </div>
        <div class="flex items-center gap-3">
          <span class="order-badge" :class="statusClass(order.status)">{{ statusLabel(order.status) }}</span>
          <span class="text-xl font-bold text-jupiter-orange">{{ formatPrice(order.totalAmount) }}</span>
        </div>
      </div>

      <!-- Delivery info -->
      <div v-if="order.customerName || order.address" class="bg-white rounded-2xl border border-jupiter-light shadow-sm p-5">
        <h2 class="section-heading">
          <svg class="w-4 h-4 text-jupiter-orange" viewBox="0 0 24 24" fill="none">
            <path d="M12 13a3 3 0 100-6 3 3 0 000 6z" stroke="currentColor" stroke-width="1.7"/>
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="currentColor" stroke-width="1.7"/>
          </svg>
          Данные доставки
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
          <div v-if="order.customerName">
            <p class="info-label">Получатель</p>
            <p class="info-value">{{ order.customerName }}</p>
          </div>
          <div v-if="order.customerPhone">
            <p class="info-label">Телефон</p>
            <p class="info-value">{{ order.customerPhone }}</p>
          </div>
          <div v-if="order.address" class="sm:col-span-2">
            <p class="info-label">Адрес доставки</p>
            <p class="info-value">{{ order.address }}</p>
          </div>
        </div>
      </div>

      <!-- Items -->
      <div class="bg-white rounded-2xl border border-jupiter-light shadow-sm overflow-hidden">
        <div class="p-5 border-b border-jupiter-light">
          <h2 class="section-heading">
            <svg class="w-4 h-4 text-jupiter-orange" viewBox="0 0 24 24" fill="none">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
              <path d="M3 6h18" stroke="currentColor" stroke-width="1.7"/>
            </svg>
            Товары ({{ order.items?.length ?? 0 }})
          </h2>
        </div>

        <div v-if="itemsLoading" class="p-6 text-center text-jupiter-gray text-sm">
          Загрузка товаров...
        </div>
        <div v-else-if="!order.items?.length" class="p-6 text-center text-jupiter-gray text-sm">
          Нет данных о товарах
        </div>
        <div v-else>
          <div
            v-for="item in order.items"
            :key="item.id"
            class="flex items-center gap-4 px-5 py-4 border-b border-jupiter-light last:border-b-0 hover:bg-gray-50/50 transition-colors"
          >
            <!-- Image -->
            <NuxtLink :to="`/product/${item.productId}`" class="item-thumb flex-shrink-0">
              <img
                v-if="productDetails[item.productId]?.mainImage"
                :src="imgSrc(productDetails[item.productId]!.mainImage!)"
                :alt="productDetails[item.productId]?.name"
                class="w-full h-full object-contain"
              />
              <svg v-else class="w-7 h-7 text-jupiter-light" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" stroke-width="1.5"/>
                <path d="M3 15l5-5 4 4 3-3 6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              </svg>
            </NuxtLink>

            <!-- Info -->
            <div class="flex-1 min-w-0">
              <NuxtLink
                :to="`/product/${item.productId}`"
                class="text-sm font-semibold text-jupiter-blue hover:text-jupiter-orange transition-colors line-clamp-2 leading-snug block"
              >
                {{ productDetails[item.productId]?.name ?? 'Товар' }}
              </NuxtLink>
              <p v-if="productDetails[item.productId]?.sku" class="text-xs text-jupiter-gray/60 mt-0.5">
                SKU: {{ productDetails[item.productId]?.sku }}
              </p>
            </div>

            <!-- Qty × price -->
            <div class="text-right flex-shrink-0">
              <p class="text-sm text-jupiter-gray">{{ item.quantity }} × {{ formatPrice(item.price) }}</p>
              <p class="text-base font-bold text-jupiter-orange">{{ formatPrice(item.price * item.quantity) }}</p>
            </div>
          </div>

          <!-- Total -->
          <div class="flex justify-between items-center px-5 py-4 bg-gray-50 border-t-2 border-jupiter-light">
            <span class="text-sm font-medium text-jupiter-gray">Итого по заказу</span>
            <span class="text-xl font-bold text-jupiter-blue">{{ formatPrice(order.totalAmount) }}</span>
          </div>
        </div>
      </div>

    </template>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/composables/useCatalog'

definePageMeta({ middleware: 'auth' })

const route = useRoute()
const { getOrder } = useOrders()
const { getProduct } = useCatalog()

const runtimeConfig = useRuntimeConfig().public as { apiCatalogUrl: string }
const CATALOG_BASE = runtimeConfig.apiCatalogUrl.replace(/\/api\/?$/, '')
function imgSrc(url: string) {
  if (!url) return ''
  return url.startsWith('http') ? url : `${CATALOG_BASE}${url}`
}

const order = ref<Awaited<ReturnType<typeof getOrder>>>(null)
const pending = ref(true)
const itemsLoading = ref(false)
const productDetails = ref<Record<string, Product>>({})

onMounted(async () => {
  const id = route.params.id as string
  order.value = await getOrder(id)
  pending.value = false

  if (order.value?.items?.length) {
    itemsLoading.value = true
    const ids = [...new Set(order.value.items.map(i => i.productId))]
    const results = await Promise.allSettled(ids.map(id => getProduct(id)))
    results.forEach((res, idx) => {
      if (res.status === 'fulfilled' && res.value) {
        productDetails.value[ids[idx]] = res.value as Product
      }
    })
    itemsLoading.value = false
  }
})

useHead(computed(() => ({
  title: order.value
    ? `Заказ #${order.value.id.slice(0, 8).toUpperCase()} — Юпитер`
    : 'Заказ — Юпитер',
})))

function formatPrice(n: number) {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(n)
}

function formatDate(iso?: string) {
  if (!iso) return ''
  return new Date(iso).toLocaleString('ru-RU', {
    day: '2-digit', month: 'long', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

const STATUS_LABELS: Record<string, string> = {
  CREATED: 'Новый',
  PAYMENT_PENDING: 'Ожидает оплаты',
  PAID: 'Оплачен',
  IN_PROGRESS: 'В обработке',
  SHIPPED: 'Отправлен',
  DELIVERED: 'Доставлен',
  CANCELLED: 'Отменён',
}
const STATUS_CLASSES: Record<string, string> = {
  CREATED: 'badge-blue',
  PAYMENT_PENDING: 'badge-yellow',
  PAID: 'badge-green',
  IN_PROGRESS: 'badge-blue',
  SHIPPED: 'badge-blue',
  DELIVERED: 'badge-green',
  CANCELLED: 'badge-red',
}
function statusLabel(s: string) { return STATUS_LABELS[s] ?? s }
function statusClass(s: string) { return STATUS_CLASSES[s] ?? 'badge-blue' }
</script>

<style scoped>
.item-thumb {
  width: 64px;
  height: 64px;
  border-radius: 10px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}
.section-heading {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 700;
  color: #1E3A8A;
  margin: 0;
}
.info-label {
  font-size: 11px;
  font-weight: 600;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 3px;
}
.info-value {
  font-size: 14px;
  color: #334155;
  font-weight: 500;
}
.order-badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 600;
}
.badge-blue   { background: #EFF6FF; color: #1d4ed8; }
.badge-green  { background: #F0FDF4; color: #16a34a; }
.badge-yellow { background: #FFFBEB; color: #d97706; }
.badge-red    { background: #FEF2F2; color: #dc2626; }
</style>
