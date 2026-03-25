<template>
  <div class="space-y-8 max-w-2xl">
    <h1 class="text-2xl font-bold text-jupiter-blue">Личный кабинет</h1>

    <!-- Profile card -->
    <div class="bg-white rounded-2xl border border-jupiter-light shadow-sm p-6 space-y-5">
      <div class="flex items-center gap-4">
        <div class="w-12 h-12 rounded-full bg-jupiter-blue/10 flex items-center justify-center flex-shrink-0">
          <svg class="w-6 h-6 text-jupiter-blue" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="1.7"/>
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
          </svg>
        </div>
        <div>
          <p class="font-semibold text-jupiter-blue">{{ user?.fullName || 'Имя не указано' }}</p>
          <p class="text-sm text-jupiter-gray">{{ user?.email }}</p>
        </div>
      </div>

      <!-- Edit form -->
      <form class="space-y-3" @submit.prevent="saveProfile">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label class="profile-field">
            <span>ФИО</span>
            <input
              v-model="form.fullName"
              type="text"
              placeholder="Иванов Иван Иванович"
              class="profile-input"
            />
          </label>
          <label class="profile-field">
            <span>Телефон</span>
            <input
              v-model="form.phone"
              type="tel"
              placeholder="+7 (900) 000-00-00"
              class="profile-input"
            />
          </label>
        </div>
        <div class="flex items-center gap-4 pt-1">
          <button
            type="submit"
            :disabled="profileSaving"
            class="px-5 py-2 bg-jupiter-blue text-white text-sm font-medium rounded-lg hover:bg-blue-900 transition-colors disabled:opacity-50"
          >
            {{ profileSaving ? 'Сохранение...' : 'Сохранить' }}
          </button>
          <span v-if="profileStatus" class="text-sm" :class="profileStatus.ok ? 'text-green-600' : 'text-red-500'">
            {{ profileStatus.message }}
          </span>
        </div>
      </form>

      <div class="border-t border-jupiter-light pt-4">
        <button
          type="button"
          class="inline-flex items-center gap-1.5 rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600 transition-colors"
          @click="handleLogout"
        >
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none">
            <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          Выйти из аккаунта
        </button>
      </div>
    </div>

    <!-- Orders -->
    <section>
      <h2 class="text-xl font-bold text-jupiter-blue mb-4">Мои заказы</h2>
      <div v-if="ordersPending" class="text-jupiter-gray text-sm">Загрузка...</div>
      <div v-else-if="orders.length === 0" class="bg-white rounded-2xl border border-jupiter-light shadow-sm p-6 text-center text-jupiter-gray text-sm">
        Заказов пока нет.
        <NuxtLink to="/catalog" class="block mt-2 text-jupiter-orange hover:underline">Перейти в каталог</NuxtLink>
      </div>
      <ul v-else class="space-y-3">
        <li
          v-for="o in orders"
          :key="o.id"
          class="bg-white rounded-xl border border-jupiter-light shadow-sm px-5 py-4 flex flex-wrap items-center justify-between gap-3"
        >
          <div>
            <NuxtLink :to="`/user/orders/${o.id}`" class="text-sm font-semibold text-jupiter-blue hover:text-jupiter-orange transition-colors">
              Заказ #{{ o.id.slice(0, 8).toUpperCase() }}
            </NuxtLink>
            <p class="text-xs text-jupiter-gray mt-0.5">{{ formatDate(o.createdAt) }}</p>
          </div>
          <div class="flex items-center gap-3">
            <span class="order-badge" :class="statusClass(o.status)">{{ statusLabel(o.status) }}</span>
            <span class="font-bold text-jupiter-orange">{{ formatPrice(o.totalAmount) }}</span>
          </div>
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useHead({ title: 'Личный кабинет — Юпитер' })

const router = useRouter()
const { user, logout, updateProfile } = useAuth()
const { getOrders } = useOrders()

const orders = ref<Awaited<ReturnType<typeof getOrders>>>([])
const ordersPending = ref(true)

const form = reactive({ fullName: '', phone: '' })
const profileSaving = ref(false)
const profileStatus = ref<{ ok: boolean; message: string } | null>(null)

onMounted(async () => {
  form.fullName = user.value?.fullName ?? ''
  form.phone = user.value?.phone ?? ''
  if (user.value) {
    orders.value = await getOrders(user.value.id)
  }
  ordersPending.value = false
})

async function saveProfile() {
  profileSaving.value = true
  profileStatus.value = null
  const res = await updateProfile({ fullName: form.fullName, phone: form.phone })
  profileStatus.value = res.ok
    ? { ok: true, message: 'Данные сохранены' }
    : { ok: false, message: res.error ?? 'Ошибка' }
  profileSaving.value = false
  if (res.ok) {
    setTimeout(() => { profileStatus.value = null }, 3000)
  }
}

function handleLogout() {
  logout()
  router.push('/')
}

function formatPrice(n: number) {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(n)
}

function formatDate(iso?: string) {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' })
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
.profile-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 13px;
  font-weight: 500;
  color: #4B5563;
}
.profile-input {
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 9px 12px;
  font-size: 14px;
  color: #1E3A8A;
  outline: none;
  transition: border-color 0.15s;
  background: #fafafa;
  width: 100%;
}
.profile-input:focus {
  border-color: #F59E0B;
  background: #fff;
}
.order-badge {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 600;
}
.badge-blue  { background: #EFF6FF; color: #1d4ed8; }
.badge-green { background: #F0FDF4; color: #16a34a; }
.badge-yellow{ background: #FFFBEB; color: #d97706; }
.badge-red   { background: #FEF2F2; color: #dc2626; }
</style>
