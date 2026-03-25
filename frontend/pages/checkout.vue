<template>
  <!-- Order success popup -->
  <Teleport to="body">
    <Transition name="popup">
      <div v-if="showPopup" class="order-popup-overlay" @click.self="closePopup">
        <div class="order-popup" role="dialog" aria-modal="true">
          <button type="button" class="popup-close" aria-label="Закрыть" @click="closePopup">
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          </button>
          <div class="popup-icon">
            <svg class="w-10 h-10 text-green-500" viewBox="0 0 24 24" fill="none">
              <path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <h2 class="popup-title">Заказ оформлен!</h2>
          <p class="popup-text">Вы успешно оформили заказ, в ближайшее время с вами свяжется менеджер для уточнения деталей!</p>
          <div class="popup-timer">
            <div class="popup-timer-bar" :style="{ width: `${popupProgress}%` }" />
          </div>
          <button type="button" class="popup-btn" @click="closePopup">Хорошо</button>
        </div>
      </div>
    </Transition>
  </Teleport>

  <div class="max-w-3xl mx-auto">
    <h1 class="text-2xl font-bold text-jupiter-blue mb-6">Оформление заказа</h1>

    <!-- Empty cart -->
    <div v-if="cartItems.length === 0" class="bg-white rounded-xl p-10 text-center border border-jupiter-light shadow-sm">
      <p class="text-jupiter-gray mb-3">Корзина пуста</p>
      <NuxtLink to="/cart" class="inline-block px-5 py-2 bg-jupiter-orange text-white rounded-lg text-sm font-medium hover:bg-amber-600 transition-colors">
        В корзину
      </NuxtLink>
    </div>

    <!-- Not logged in -->
    <div v-else-if="!isLoggedIn" class="bg-amber-50 border border-amber-200 rounded-xl p-6 text-sm text-amber-800">
      Для оформления заказа необходимо войти в аккаунт.
      <NuxtLink to="/auth/login" class="text-jupiter-orange font-semibold ml-1 hover:underline">Войти</NuxtLink>
    </div>

    <!-- SUCCESS -->
    <div v-else-if="orderSuccess" class="space-y-6">
      <div class="bg-white rounded-2xl border border-green-200 shadow-sm p-8 flex flex-col items-center text-center gap-4">
        <div class="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
          <svg class="w-8 h-8 text-green-500" viewBox="0 0 24 24" fill="none">
            <path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div>
          <h2 class="text-xl font-bold text-jupiter-blue">Заказ успешно оформлен!</h2>
          <p class="mt-2 text-jupiter-gray text-sm leading-relaxed">
            В ближайшее время с вами свяжется менеджер для уточнения деталей.
          </p>
        </div>
        <div class="bg-gray-50 rounded-xl w-full px-5 py-4 text-left space-y-1.5 text-sm text-jupiter-gray">
          <p><span class="font-medium text-jupiter-blue">Номер заказа:</span> {{ createdOrder?.id }}</p>
          <p><span class="font-medium text-jupiter-blue">Сумма:</span> {{ formatPrice(createdOrder?.totalAmount ?? 0) }}</p>
          <p v-if="delivery.address"><span class="font-medium text-jupiter-blue">Адрес:</span> {{ delivery.address }}</p>
        </div>
        <div class="flex gap-3 flex-wrap justify-center mt-2">
          <NuxtLink to="/catalog" class="px-5 py-2 bg-jupiter-orange text-white rounded-lg text-sm font-medium hover:bg-amber-600 transition-colors">
            Продолжить покупки
          </NuxtLink>
          <NuxtLink to="/user/profile" class="px-5 py-2 border border-jupiter-blue text-jupiter-blue rounded-lg text-sm font-medium hover:bg-blue-50 transition-colors">
            Мои заказы
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- FORM -->
    <template v-else>
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <!-- Left: form -->
        <div class="lg:col-span-2 space-y-5">

          <!-- Delivery data -->
          <div class="bg-white rounded-2xl border border-jupiter-light shadow-sm p-6 space-y-4">
            <h2 class="text-base font-bold text-jupiter-blue flex items-center gap-2">
              <svg class="w-5 h-5 text-jupiter-orange" viewBox="0 0 24 24" fill="none">
                <path d="M12 13a3 3 0 100-6 3 3 0 000 6z" stroke="currentColor" stroke-width="1.7"/>
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="currentColor" stroke-width="1.7"/>
              </svg>
              Данные получателя
            </h2>

            <div class="space-y-3">
              <label class="checkout-field">
                <span>ФИО <span class="text-red-400">*</span></span>
                <input
                  v-model="delivery.customerName"
                  type="text"
                  placeholder="Иванов Иван Иванович"
                  class="checkout-input"
                  :class="{ 'checkout-input--error': errors.customerName }"
                />
                <span v-if="errors.customerName" class="checkout-error">{{ errors.customerName }}</span>
              </label>

              <label class="checkout-field">
                <span>Телефон <span class="text-red-400">*</span></span>
                <input
                  v-model="delivery.customerPhone"
                  type="tel"
                  placeholder="+7 (900) 000-00-00"
                  class="checkout-input"
                  :class="{ 'checkout-input--error': errors.customerPhone }"
                />
                <span v-if="errors.customerPhone" class="checkout-error">{{ errors.customerPhone }}</span>
              </label>

              <label class="checkout-field">
                <span>Адрес доставки <span class="text-red-400">*</span></span>
                <textarea
                  v-model="delivery.address"
                  rows="2"
                  placeholder="г. Пенза, ул. Примерная, д. 1, кв. 1"
                  class="checkout-input resize-none"
                  :class="{ 'checkout-input--error': errors.address }"
                />
                <span v-if="errors.address" class="checkout-error">{{ errors.address }}</span>
              </label>
            </div>
          </div>

          <!-- Comment -->
          <div class="bg-white rounded-2xl border border-jupiter-light shadow-sm p-6 space-y-3">
            <h2 class="text-base font-bold text-jupiter-blue flex items-center gap-2">
              <svg class="w-5 h-5 text-jupiter-orange" viewBox="0 0 24 24" fill="none">
                <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
              </svg>
              Комментарий к заказу
            </h2>
            <textarea
              v-model="delivery.comment"
              rows="3"
              placeholder="Удобное время доставки, особые пожелания..."
              class="checkout-input resize-none"
            />
          </div>
        </div>

        <!-- Right: summary -->
        <div class="space-y-4">
          <div class="bg-white rounded-2xl border border-jupiter-light shadow-sm p-5 sticky top-4">
            <h2 class="text-base font-bold text-jupiter-blue mb-4">Ваш заказ</h2>

            <ul class="space-y-3 mb-4">
              <li
                v-for="it in cartItems"
                :key="it.productId"
                class="flex items-center gap-3 text-sm"
              >
                <div class="w-10 h-10 rounded-lg bg-gray-50 border border-jupiter-light flex-shrink-0 flex items-center justify-center overflow-hidden">
                  <img
                    v-if="productDetails[it.productId]?.mainImage"
                    :src="imgSrc(productDetails[it.productId]!.mainImage!)"
                    class="w-full h-full object-contain"
                  />
                  <svg v-else class="w-5 h-5 text-jupiter-light" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" stroke-width="1.5"/>
                  </svg>
                </div>
                <div class="min-w-0 flex-1">
                  <p class="font-medium text-jupiter-blue line-clamp-1 leading-tight">
                    {{ productDetails[it.productId]?.name ?? 'Товар' }}
                  </p>
                  <p class="text-jupiter-gray/70 text-xs mt-0.5">{{ it.quantity }} × {{ formatPrice(it.price) }}</p>
                </div>
                <span class="font-semibold text-jupiter-orange flex-shrink-0">{{ formatPrice(it.price * it.quantity) }}</span>
              </li>
            </ul>

            <div class="border-t border-jupiter-light pt-4 space-y-1.5 text-sm">
              <div class="flex justify-between text-jupiter-gray">
                <span>Товары ({{ totalQuantity }} шт.)</span>
                <span>{{ formatPrice(cartTotal) }}</span>
              </div>
              <div class="flex justify-between text-jupiter-gray">
                <span>Доставка</span>
                <span class="text-green-600 font-medium">Бесплатно</span>
              </div>
              <div class="flex justify-between text-base font-bold text-jupiter-blue pt-1 border-t border-jupiter-light">
                <span>Итого</span>
                <span>{{ formatPrice(cartTotal) }}</span>
              </div>
            </div>

            <button
              type="button"
              class="mt-5 w-full py-3 bg-jupiter-orange text-white rounded-xl font-semibold text-sm hover:bg-amber-600 transition-colors shadow disabled:opacity-50 disabled:cursor-not-allowed"
              :disabled="loading"
              @click="placeOrder"
            >
              <span v-if="loading" class="inline-flex items-center gap-2">
                <svg class="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
                </svg>
                Оформление...
              </span>
              <span v-else>Подтвердить заказ</span>
            </button>

            <p v-if="error" class="mt-3 text-xs text-red-500 text-center">{{ error }}</p>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/composables/useCatalog'

useHead({ title: 'Оформление заказа — Юпитер' })

const { items: cartItems, totalQuantity, totalAmount: cartTotal, clearCart } = useCart()
const { user, isLoggedIn } = useAuth()
const { createOrder } = useOrders()
const { getProduct } = useCatalog()

const runtimeConfig = useRuntimeConfig().public as { apiCatalogUrl: string }
const CATALOG_BASE = runtimeConfig.apiCatalogUrl.replace(/\/api\/?$/, '')
function imgSrc(url: string) {
  if (!url) return ''
  return url.startsWith('http') ? url : `${CATALOG_BASE}${url}`
}

const productDetails = ref<Record<string, Product>>({})

onMounted(async () => {
  const ids = cartItems.value.map(i => i.productId)
  const results = await Promise.allSettled(ids.map(id => getProduct(id)))
  results.forEach((res, idx) => {
    if (res.status === 'fulfilled' && res.value) {
      productDetails.value[ids[idx]] = res.value as Product
    }
  })
  // Пред-заполняем из профиля если есть
  if (user.value?.fullName) delivery.customerName = user.value.fullName
  if (user.value?.phone) delivery.customerPhone = user.value.phone
})

const delivery = reactive({
  customerName: '',
  customerPhone: '',
  address: '',
  comment: '',
})

const errors = reactive({
  customerName: '',
  customerPhone: '',
  address: '',
})

const loading = ref(false)
const error = ref('')
const orderSuccess = ref(false)
const createdOrder = ref<{ id: string; status: string; totalAmount: number } | null>(null)

// --- Popup ---
const showPopup = ref(false)
const popupProgress = ref(100)
let popupTimer: ReturnType<typeof setInterval> | null = null
let popupTimeout: ReturnType<typeof setTimeout> | null = null

function openPopup() {
  showPopup.value = true
  popupProgress.value = 100
  const duration = 5000
  const step = 50
  const decrement = (step / duration) * 100
  popupTimer = setInterval(() => {
    popupProgress.value = Math.max(0, popupProgress.value - decrement)
  }, step)
  popupTimeout = setTimeout(() => closePopup(), duration)
}

function closePopup() {
  showPopup.value = false
  if (popupTimer) { clearInterval(popupTimer); popupTimer = null }
  if (popupTimeout) { clearTimeout(popupTimeout); popupTimeout = null }
}

onBeforeUnmount(() => closePopup())

function formatPrice(n: number) {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(n)
}

function validate(): boolean {
  errors.customerName = ''
  errors.customerPhone = ''
  errors.address = ''
  let ok = true
  if (!delivery.customerName.trim()) {
    errors.customerName = 'Введите ФИО'
    ok = false
  }
  if (!delivery.customerPhone.trim()) {
    errors.customerPhone = 'Введите телефон'
    ok = false
  }
  if (!delivery.address.trim()) {
    errors.address = 'Введите адрес доставки'
    ok = false
  }
  return ok
}

async function placeOrder() {
  if (!user.value || cartItems.value.length === 0) return
  if (!validate()) return

  loading.value = true
  error.value = ''

  try {
    const orderItems = cartItems.value.map(i => ({ productId: i.productId, quantity: i.quantity }))
    const res = await createOrder(user.value.id, orderItems, 'RUB', {
      address: delivery.address,
      customerName: delivery.customerName,
      customerPhone: delivery.customerPhone,
    })
    if (res.ok && res.order) {
      createdOrder.value = { id: res.order.id, status: res.order.status, totalAmount: res.order.totalAmount }
      clearCart()
      orderSuccess.value = true
      openPopup()
    } else {
      error.value = res.error || 'Не удалось создать заказ'
    }
  } catch (e: any) {
    error.value = e?.message || 'Ошибка'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
/* --- Popup --- */
.order-popup-overlay {
  position: fixed; inset: 0; z-index: 9999;
  background: rgba(0,0,0,0.45);
  display: flex; align-items: center; justify-content: center;
  padding: 16px;
}
.order-popup {
  position: relative;
  background: #fff;
  border-radius: 20px;
  padding: 36px 32px 28px;
  max-width: 420px; width: 100%;
  display: flex; flex-direction: column; align-items: center; gap: 12px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.2);
}
.popup-close {
  position: absolute; top: 14px; right: 14px;
  width: 28px; height: 28px; border-radius: 50%;
  border: none; background: #f1f5f9; cursor: pointer;
  display: flex; align-items: center; justify-content: center; color: #64748b;
  transition: background .15s;
}
.popup-close:hover { background: #e2e8f0; }
.popup-icon {
  width: 72px; height: 72px; border-radius: 50%;
  background: #dcfce7;
  display: flex; align-items: center; justify-content: center;
}
.popup-title {
  font-size: 20px; font-weight: 700; color: #1e3a8a; margin: 0;
}
.popup-text {
  font-size: 14px; color: #4b5563; text-align: center; line-height: 1.6;
  margin: 0;
}
.popup-timer {
  width: 100%; height: 3px; background: #e2e8f0; border-radius: 9px; overflow: hidden;
}
.popup-timer-bar {
  height: 100%; background: #22c55e; border-radius: 9px;
  transition: width 0.05s linear;
}
.popup-btn {
  margin-top: 6px;
  padding: 10px 32px; border-radius: 10px;
  background: #f97316; color: #fff; border: none;
  font-size: 14px; font-weight: 600; cursor: pointer; transition: background .15s;
}
.popup-btn:hover { background: #ea580c; }

/* Transition */
.popup-enter-active, .popup-leave-active { transition: opacity .2s ease, transform .2s ease; }
.popup-enter-from, .popup-leave-to { opacity: 0; transform: scale(0.94); }

.checkout-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 13px;
  font-weight: 500;
  color: #4B5563;
}
.checkout-input {
  width: 100%;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 9px 12px;
  font-size: 14px;
  color: #1E3A8A;
  outline: none;
  transition: border-color 0.15s;
  background: #fafafa;
}
.checkout-input:focus {
  border-color: #F59E0B;
  background: #fff;
}
.checkout-input--error {
  border-color: #f87171;
}
.checkout-error {
  font-size: 12px;
  color: #ef4444;
}
</style>
