<template>
  <div>
    <h1 class="text-2xl font-bold text-jupiter-blue mb-6">Личный кабинет</h1>
    <div class="bg-white rounded-lg shadow border border-jupiter-light p-6 max-w-lg space-y-3">
      <p class="text-jupiter-gray"><strong>Email:</strong> {{ user?.email }}</p>
      <p class="text-jupiter-gray"><strong>Роль:</strong> {{ user?.role }}</p>
      <button
        type="button"
        class="inline-flex items-center rounded-md bg-red-500 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-600 transition-colors mt-2"
        @click="handleLogout"
      >
        Выйти из аккаунта
      </button>
    </div>
    <section class="mt-8">
      <h2 class="text-xl font-bold text-jupiter-blue mb-4">Мои заказы</h2>
      <div v-if="ordersPending" class="text-jupiter-gray">Загрузка...</div>
      <div v-else-if="orders.length === 0" class="text-jupiter-gray">Заказов пока нет.</div>
      <ul v-else class="space-y-4">
        <li
          v-for="o in orders"
          :key="o.id"
          class="bg-white rounded-lg p-4 border border-jupiter-light"
        >
          <NuxtLink :to="`/user/orders/${o.id}`" class="text-jupiter-orange hover:underline font-medium">
            Заказ {{ o.id.slice(0, 8) }}…
          </NuxtLink>
          <span class="ml-2 text-jupiter-gray">— {{ o.status }}, {{ formatPrice(o.totalAmount) }}</span>
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

useHead({ title: 'Личный кабинет — Юпитер' })

const router = useRouter()
const { user, logout } = useAuth()
const { getOrders } = useOrders()

const orders = ref<Awaited<ReturnType<typeof getOrders>>>([])
const ordersPending = ref(true)

function formatPrice(n: number) {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(n)
}

onMounted(async () => {
  if (user.value) {
    orders.value = await getOrders(user.value.id)
  }
  ordersPending.value = false
})

function handleLogout() {
  logout()
  router.push('/')
}
</script>
