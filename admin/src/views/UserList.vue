<template>
  <div class="page">
    <div class="page-header">
      <h1>Пользователи</h1>
      <span class="total-count">Всего: {{ store.total }}</span>
    </div>

    <!-- Filters -->
    <div class="filters-bar">
      <input v-model="filters.search" placeholder="Поиск по email" class="filter-input" @input="debouncedFetch" />
      <select v-model="filters.role" class="filter-select" @change="fetchNow">
        <option value="">Все роли</option>
        <option value="user">user</option>
        <option value="admin">admin</option>
      </select>
      <select v-model="filters.isBlocked" class="filter-select" @change="fetchNow">
        <option value="">Все</option>
        <option value="false">Активные</option>
        <option value="true">Заблокированные</option>
      </select>
      <button class="btn-reset" @click="resetFilters">Сбросить</button>
    </div>

    <div class="table-card">
      <div v-if="store.loading" class="loading-state">Загрузка...</div>
      <div v-else-if="!store.items.length" class="empty-state">Пользователи не найдены</div>
      <table v-else class="data-table">
        <thead>
          <tr>
            <th>Email</th>
            <th>Роль</th>
            <th>Статус</th>
            <th>Регистрация</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="u in store.items" :key="u.id">
            <td>
              <div class="user-email">{{ u.email }}</div>
              <div class="user-id mono">{{ u.id.slice(0, 12) }}…</div>
            </td>
            <td>
              <select
                :value="u.role"
                class="role-select"
                @change="changeRole(u.id, ($event.target as HTMLSelectElement).value)"
              >
                <option value="user">user</option>
                <option value="admin">admin</option>
              </select>
            </td>
            <td>
              <label class="toggle-label">
                <input
                  type="checkbox"
                  :checked="u.isBlocked"
                  @change="toggleBlock(u.id, ($event.target as HTMLInputElement).checked)"
                  class="toggle-input"
                />
                <span :class="['toggle-badge', u.isBlocked ? 'toggle-badge--blocked' : 'toggle-badge--active']">
                  {{ u.isBlocked ? 'Заблокирован' : 'Активен' }}
                </span>
              </label>
            </td>
            <td class="date-cell">{{ formatDate(u.createdAt) }}</td>
            <td>
              <button class="btn-icon" title="История заказов" @click="showOrders(u.id)">📋</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <Paginator :page="store.page" :limit="store.limit" :total="store.total" @change="onPageChange" />

    <!-- User orders modal -->
    <Modal v-if="userOrdersId" :title="`Заказы пользователя`" width="720px" @close="userOrdersId = null">
      <div v-if="loadingUserOrders" class="loading-state">Загрузка...</div>
      <div v-else-if="!userOrders.length" class="empty-state">Заказов нет</div>
      <table v-else class="items-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Статус</th>
            <th>Сумма</th>
            <th>Дата</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="o in userOrders" :key="o.id">
            <td class="mono">{{ o.id.slice(0, 12) }}…</td>
            <td><StatusBadge :status="o.status" /></td>
            <td>{{ o.totalAmount?.toLocaleString('ru-RU') }} ₽</td>
            <td class="date-cell">{{ formatDate(o.createdAt) }}</td>
          </tr>
        </tbody>
      </table>
      <template #footer>
        <button class="btn-secondary" @click="userOrdersId = null">Закрыть</button>
      </template>
    </Modal>

    <div v-if="actionError" class="action-error">{{ actionError }}</div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useUsersStore } from '../stores/users'
import { orderApi } from '../api/http'
import type { Order } from '../stores/orders'
import Paginator from '../components/Paginator.vue'
import StatusBadge from '../components/StatusBadge.vue'
import Modal from '../components/Modal.vue'

const store = useUsersStore()
const filters = reactive({ search: '', role: '', isBlocked: '' })
const actionError = ref('')
const userOrdersId = ref<string | null>(null)
const userOrders = ref<Order[]>([])
const loadingUserOrders = ref(false)

let debounceTimer: ReturnType<typeof setTimeout>
function debouncedFetch() {
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(fetchNow, 400)
}

function fetchNow() {
  store.fetchUsers({
    page: 1, limit: 20,
    search: filters.search || undefined,
    role: filters.role || undefined,
    isBlocked: filters.isBlocked || undefined,
  })
}

function resetFilters() {
  Object.assign(filters, { search: '', role: '', isBlocked: '' })
  fetchNow()
}

function onPageChange(p: number) {
  store.fetchUsers({ page: p, limit: 20 })
}

async function changeRole(id: string, role: string) {
  actionError.value = ''
  try { await store.patchUser(id, { role }) }
  catch (e: unknown) {
    const err = e as { response?: { data?: { message?: string } }; message?: string }
    actionError.value = err.response?.data?.message ?? err.message ?? 'Ошибка'
    setTimeout(() => { actionError.value = '' }, 4000)
    fetchNow()
  }
}

async function toggleBlock(id: string, isBlocked: boolean) {
  actionError.value = ''
  try { await store.patchUser(id, { isBlocked }) }
  catch (e: unknown) {
    const err = e as { response?: { data?: { message?: string } }; message?: string }
    actionError.value = err.response?.data?.message ?? err.message ?? 'Ошибка'
    setTimeout(() => { actionError.value = '' }, 4000)
    fetchNow()
  }
}

async function showOrders(userId: string) {
  userOrdersId.value = userId
  userOrders.value = []
  loadingUserOrders.value = true
  try {
    const res = await orderApi.get<Order[]>(`/api/orders?userId=${userId}`)
    userOrders.value = Array.isArray(res.data) ? res.data : []
  } finally { loadingUserOrders.value = false }
}

function formatDate(s: string) {
  return new Date(s).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

onMounted(fetchNow)
</script>

<style scoped>
.page { display: flex; flex-direction: column; gap: 16px; }
.page-header { display: flex; align-items: center; justify-content: space-between; }
.page-header h1 { font-size: 22px; font-weight: 700; color: #1e293b; margin: 0; }
.total-count { font-size: 14px; color: #64748b; }

.filters-bar {
  display: flex; flex-wrap: wrap; gap: 8px; align-items: center;
  background: #fff; padding: 12px 16px; border-radius: 10px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
}
.filter-input {
  padding: 7px 12px; border: 1.5px solid #e2e8f0;
  border-radius: 7px; font-size: 13px; outline: none; min-width: 200px;
}
.filter-input:focus { border-color: #3b82f6; }
.filter-select { padding: 7px 10px; border: 1.5px solid #e2e8f0; border-radius: 7px; font-size: 13px; background: #fff; }
.btn-reset { padding: 7px 14px; background: #f1f5f9; border: none; border-radius: 7px; font-size: 13px; cursor: pointer; color: #475569; }

.table-card {
  background: #fff; border-radius: 12px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06); overflow: auto;
}
.data-table { width: 100%; border-collapse: collapse; }
.data-table th {
  background: #f8fafc; padding: 10px 14px;
  text-align: left; font-size: 12px; font-weight: 600;
  color: #64748b; text-transform: uppercase; border-bottom: 1px solid #e2e8f0;
}
.data-table td { padding: 12px 14px; font-size: 13px; color: #334155; border-bottom: 1px solid #f1f5f9; vertical-align: middle; }
.data-table tr:last-child td { border-bottom: none; }
.user-email { font-weight: 500; }
.user-id { font-size: 11px; color: #94a3b8; margin-top: 2px; }
.mono { font-family: monospace; font-size: 12px; }
.date-cell { white-space: nowrap; color: #64748b; font-size: 12px; }

.role-select {
  padding: 5px 8px; border: 1.5px solid #e2e8f0; border-radius: 6px;
  font-size: 13px; background: #fff; cursor: pointer;
}
.role-select:focus { border-color: #3b82f6; outline: none; }

.toggle-label { display: flex; align-items: center; gap: 8px; cursor: pointer; }
.toggle-input { cursor: pointer; }
.toggle-badge {
  display: inline-block; padding: 2px 8px; border-radius: 10px;
  font-size: 12px; font-weight: 600;
}
.toggle-badge--active  { background: #dcfce7; color: #166534; }
.toggle-badge--blocked { background: #fee2e2; color: #991b1b; }

.btn-icon { background: none; border: 1px solid #e2e8f0; border-radius: 6px; padding: 4px 7px; cursor: pointer; font-size: 14px; }
.btn-icon:hover { background: #f1f5f9; }

.action-error {
  position: fixed; bottom: 20px; right: 20px;
  background: #fee2e2; color: #991b1b;
  padding: 12px 20px; border-radius: 8px;
  font-size: 14px; box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  animation: fadeIn 0.2s;
}
@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }

.items-table { width: 100%; border-collapse: collapse; }
.items-table th { background: #f8fafc; padding: 8px 12px; text-align: left; font-size: 12px; font-weight: 600; color: #64748b; text-transform: uppercase; border-bottom: 1px solid #e2e8f0; }
.items-table td { padding: 10px 12px; font-size: 13px; border-bottom: 1px solid #f1f5f9; }

.btn-secondary { padding: 8px 18px; background: #f1f5f9; color: #475569; border: none; border-radius: 7px; font-size: 14px; font-weight: 600; cursor: pointer; }
.loading-state { padding: 24px; text-align: center; color: #94a3b8; }
.empty-state { padding: 40px; text-align: center; color: #94a3b8; font-size: 14px; }
</style>
