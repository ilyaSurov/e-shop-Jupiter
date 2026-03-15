<template>
  <div>
    <h1 class="text-2xl font-bold text-jupiter-blue mb-6">Оформление заказа</h1>
    <div v-if="cartItems.length === 0" class="bg-white rounded-lg p-8 text-center text-jupiter-gray">
      Корзина пуста. <NuxtLink to="/cart" class="text-jupiter-orange hover:underline">В корзину</NuxtLink>
    </div>
    <template v-else>
      <p class="text-jupiter-gray mb-4">Позиций: {{ cartItems.length }}, на сумму {{ formatPrice(cartTotal) }}.</p>
      <div v-if="!isLoggedIn" class="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
        Чтобы оформить заказ, нужно войти. После входа корзина синхронизируется с сервером.
        <NuxtLink to="/auth/login" class="text-jupiter-orange font-medium ml-1">Войти</NuxtLink>
      </div>
      <div v-else class="space-y-4">
        <p class="text-jupiter-gray">Вы вошли как {{ user?.email }}. Заказ будет создан от вашего аккаунта.</p>
        <button
          type="button"
          class="px-6 py-3 bg-jupiter-orange text-white rounded-lg font-medium hover:bg-amber-600 disabled:opacity-50"
          :disabled="loading"
          @click="placeOrder"
        >
          {{ loading ? 'Создание заказа...' : 'Подтвердить заказ' }}
        </button>
        <p v-if="error" class="text-red-600">{{ error }}</p>
        <div v-if="createdOrder" class="bg-green-50 border border-green-200 rounded-lg p-4">
          Заказ создан. Номер: {{ createdOrder.id }}. Статус: {{ createdOrder.status }}.
          <NuxtLink to="/user/profile" class="text-jupiter-orange font-medium ml-1">Мои заказы</NuxtLink>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Оформление заказа — Юпитер' })

const { items: cartItems, totalAmount: cartTotal, syncToServer, clearCart } = useCart()
const { user, isLoggedIn } = useAuth()
const { createOrder } = useOrders()

const loading = ref(false)
const error = ref('')
const createdOrder = ref<{ id: string; status: string } | null>(null)

function formatPrice(n: number) {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(n)
}

async function placeOrder() {
  if (!user.value || cartItems.value.length === 0) return
  loading.value = true
  error.value = ''
  createdOrder.value = null
  try {
    await syncToServer()
    const orderItems = cartItems.value.map((i) => ({ productId: i.productId, quantity: i.quantity }))
    const res = await createOrder(user.value.id, orderItems, 'RUB')
    if (res.ok && res.order) {
      createdOrder.value = { id: res.order.id, status: res.order.status }
      clearCart()
    } else {
      error.value = res.error || 'Ошибка создания заказа'
    }
  } catch (e: any) {
    error.value = e?.message || 'Ошибка'
  } finally {
    loading.value = false
  }
}
</script>
