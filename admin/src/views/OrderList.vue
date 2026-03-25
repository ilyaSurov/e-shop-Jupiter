<template>
  <div class="page">
    <div class="page-header">
      <h1>Заказы</h1>
      <button class="btn-secondary" @click="exportCsv">⬇ Экспорт CSV</button>
    </div>

    <!-- Filters -->
    <div class="filters-bar">
      <select v-model="filters.status" class="filter-select" @change="fetchNow">
        <option value="">Все статусы</option>
        <option v-for="s in ALL_STATUSES" :key="s" :value="s">{{ s }}</option>
      </select>
      <input v-model="filters.userId" placeholder="ID пользователя" class="filter-input" @input="debouncedFetch" />
      <label class="date-label">От:
        <input v-model="filters.startDate" type="date" class="filter-input filter-input--date" @change="fetchNow" />
      </label>
      <label class="date-label">До:
        <input v-model="filters.endDate" type="date" class="filter-input filter-input--date" @change="fetchNow" />
      </label>
      <button class="btn-reset" @click="resetFilters">Сбросить</button>
    </div>

    <div class="table-card">
      <div v-if="store.loading" class="loading-state">Загрузка...</div>
      <div v-else-if="!store.items.length" class="empty-state">Заказы не найдены</div>
      <table v-else class="data-table">
        <thead>
          <tr>
            <th @click="setSort('createdAt')" class="sortable">Дата <span class="sort-icon">{{ sortIcon('createdAt') }}</span></th>
            <th>ID</th>
            <th>Пользователь</th>
            <th>Статус</th>
            <th @click="setSort('totalAmount')" class="sortable">Сумма <span class="sort-icon">{{ sortIcon('totalAmount') }}</span></th>
            <th>Валюта</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="o in store.items" :key="o.id">
            <td class="date-cell">{{ formatDate(o.createdAt) }}</td>
            <td class="mono">{{ o.id.slice(0, 10) }}…</td>
            <td class="mono">{{ o.userId.slice(0, 10) }}…</td>
            <td><StatusBadge :status="o.status" /></td>
            <td>{{ o.totalAmount.toLocaleString('ru-RU') }} ₽</td>
            <td>{{ o.currency }}</td>
            <td>
              <div class="row-actions">
                <button class="btn-icon" title="Детали" @click="openDetails(o.id)">🔍</button>
                <button class="btn-icon" title="Изменить статус" @click="openStatusChange(o)">🔄</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <Paginator :page="store.page" :limit="store.limit" :total="store.total" @change="onPageChange" />

    <!-- Order details modal -->
    <Modal v-if="detailsOrder" :title="`Заказ #${detailsOrder.id.slice(0,8).toUpperCase()}`" width="760px" @close="closeDetails">
      <div class="order-details">

        <!-- Meta grid -->
        <div class="detail-grid">
          <div class="detail-item">
            <span class="detail-label">ID пользователя</span>
            <span class="detail-value mono">{{ detailsOrder.userId }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Статус</span>
            <StatusBadge :status="detailsOrder.status" />
          </div>
          <div class="detail-item">
            <span class="detail-label">Сумма заказа</span>
            <span class="detail-value fw-bold">{{ detailsOrder.totalAmount.toLocaleString('ru-RU') }} {{ detailsOrder.currency }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Дата создания</span>
            <span class="detail-value">{{ formatDate(detailsOrder.createdAt) }}</span>
          </div>
        </div>

        <!-- Delivery info -->
        <div v-if="detailsOrder.customerName || detailsOrder.address" class="delivery-block">
          <h4 class="section-title">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M12 13a3 3 0 100-6 3 3 0 000 6z" stroke="currentColor" stroke-width="1.8"/><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="currentColor" stroke-width="1.8"/></svg>
            Доставка
          </h4>
          <div class="delivery-grid">
            <div v-if="detailsOrder.customerName" class="delivery-item">
              <span class="detail-label">Получатель</span>
              <span class="detail-value">{{ detailsOrder.customerName }}</span>
            </div>
            <div v-if="detailsOrder.customerPhone" class="delivery-item">
              <span class="detail-label">Телефон</span>
              <span class="detail-value">{{ detailsOrder.customerPhone }}</span>
            </div>
            <div v-if="detailsOrder.address" class="delivery-item delivery-item--full">
              <span class="detail-label">Адрес доставки</span>
              <span class="detail-value">{{ detailsOrder.address }}</span>
            </div>
          </div>
        </div>

        <!-- Items -->
        <h4 class="section-title mt-section">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M3 6h18" stroke="currentColor" stroke-width="1.8"/></svg>
          Товары в заказе
        </h4>

        <div v-if="detailsLoading" class="empty-state-sm">Загрузка данных о товарах...</div>
        <div v-else-if="!detailsOrder.items?.length" class="empty-state-sm">Нет данных о товарах</div>
        <div v-else class="items-list">
          <div v-for="item in detailsOrder.items" :key="item.id" class="order-item-row">
            <!-- Thumbnail -->
            <div class="item-thumb">
              <img
                v-if="detailProducts[item.productId]?.mainImage"
                :src="imgSrc(detailProducts[item.productId]!.mainImage!)"
                :alt="detailProducts[item.productId]?.name"
              />
              <svg v-else class="thumb-placeholder" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" stroke-width="1.5"/>
                <path d="M3 15l5-5 4 4 3-3 6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>

            <!-- Name + SKU -->
            <div class="item-info">
              <p class="item-name">{{ detailProducts[item.productId]?.name ?? '...' }}</p>
              <p v-if="detailProducts[item.productId]?.sku" class="item-sku">SKU: {{ detailProducts[item.productId]?.sku }}</p>
              <p class="item-id-hint mono">ID: {{ item.productId.slice(0, 10) }}…</p>
            </div>

            <!-- Quantity -->
            <div class="item-qty">
              <span class="item-qty-num">{{ item.quantity }}</span>
              <span class="item-qty-label">шт.</span>
            </div>

            <!-- Price per unit -->
            <div class="item-price-col">
              <span class="item-price-label">За ед.</span>
              <span class="item-price-val">{{ item.price.toLocaleString('ru-RU') }} ₽</span>
            </div>

            <!-- Total -->
            <div class="item-total-col">
              <span class="item-price-label">Итого</span>
              <span class="item-total-val">{{ (item.price * item.quantity).toLocaleString('ru-RU') }} ₽</span>
            </div>
          </div>
        </div>

        <!-- Order total footer -->
        <div class="order-total-row">
          <span>Итого по заказу:</span>
          <span class="order-total-amt">{{ detailsOrder.totalAmount.toLocaleString('ru-RU') }} ₽</span>
        </div>
      </div>
      <template #footer>
        <button class="btn-secondary" @click="closeDetails">Закрыть</button>
      </template>
    </Modal>

    <!-- Status change modal -->
    <Modal v-if="statusOrder" title="Изменить статус заказа" width="400px" @close="statusOrder = null">
      <div class="status-form">
        <p class="current-status-info">
          Текущий статус: <StatusBadge :status="statusOrder.status" />
        </p>
        <div class="field">
          <label>Новый статус</label>
          <select v-model="newStatus" class="input">
            <option value="">— Выберите статус —</option>
            <option v-for="s in allowedTransitions" :key="s" :value="s">{{ s }}</option>
          </select>
          <span v-if="!allowedTransitions.length" class="field-hint">Нет доступных переходов</span>
        </div>
        <div v-if="statusError" class="form-error">{{ statusError }}</div>
      </div>
      <template #footer>
        <button class="btn-secondary" @click="statusOrder = null">Отмена</button>
        <button class="btn-primary" :disabled="!newStatus || savingStatus" @click="doStatusChange">
          {{ savingStatus ? 'Обновление...' : 'Применить' }}
        </button>
      </template>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useOrdersStore, STATUS_TRANSITIONS, type Order } from '../stores/orders'
import { catalogApi } from '../api/http'
import Paginator from '../components/Paginator.vue'
import StatusBadge from '../components/StatusBadge.vue'
import Modal from '../components/Modal.vue'

const CATALOG_BASE = 'http://26.84.166.84:3002'
function imgSrc(url: string) {
  if (!url) return ''
  return url.startsWith('http') ? url : `${CATALOG_BASE}${url}`
}

interface CatalogProduct {
  id: string
  name: string
  mainImage: string | null
  sku: string | null
  price: number
}

const store = useOrdersStore()
const ALL_STATUSES = Object.keys(STATUS_TRANSITIONS)

const filters = reactive({ status: '', userId: '', startDate: '', endDate: '' })
const sortBy = ref('createdAt')
const sortDir = ref<'asc' | 'desc'>('desc')

const detailsOrder = ref<Order | null>(null)
const detailsLoading = ref(false)
const detailProducts = ref<Record<string, CatalogProduct>>({})
const statusOrder = ref<Order | null>(null)
const newStatus = ref('')
const statusError = ref('')
const savingStatus = ref(false)

const allowedTransitions = computed(() => {
  if (!statusOrder.value) return []
  return STATUS_TRANSITIONS[statusOrder.value.status] ?? []
})

function sortIcon(field: string) {
  if (sortBy.value !== field) return '↕'
  return sortDir.value === 'asc' ? '↑' : '↓'
}

function setSort(field: string) {
  if (sortBy.value === field) sortDir.value = sortDir.value === 'asc' ? 'desc' : 'asc'
  else { sortBy.value = field; sortDir.value = 'asc' }
  fetchNow()
}

let debounceTimer: ReturnType<typeof setTimeout>
function debouncedFetch() {
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(fetchNow, 400)
}

function fetchNow() {
  store.fetchOrders({
    page: 1, limit: 20,
    status: filters.status || undefined,
    userId: filters.userId || undefined,
    startDate: filters.startDate || undefined,
    endDate: filters.endDate || undefined,
    orderBy: sortBy.value,
    order: sortDir.value,
  })
}

function resetFilters() {
  Object.assign(filters, { status: '', userId: '', startDate: '', endDate: '' })
  fetchNow()
}

function onPageChange(p: number) {
  store.fetchOrders({ page: p, limit: 20, orderBy: sortBy.value, order: sortDir.value })
}

async function openDetails(id: string) {
  detailProducts.value = {}
  detailsOrder.value = await store.fetchOrder(id)
  if (detailsOrder.value?.items?.length) {
    detailsLoading.value = true
    const ids = [...new Set(detailsOrder.value.items.map(i => i.productId))]
    await Promise.allSettled(ids.map(async (pid) => {
      try {
        const { data } = await catalogApi.get<CatalogProduct>(`/api/products/${pid}`)
        detailProducts.value[pid] = data
      } catch { /* product not found */ }
    }))
    detailsLoading.value = false
  }
}

function closeDetails() {
  detailsOrder.value = null
  detailProducts.value = {}
}

function openStatusChange(o: Order) {
  statusOrder.value = o
  newStatus.value = ''
  statusError.value = ''
}

async function doStatusChange() {
  if (!statusOrder.value || !newStatus.value) return
  savingStatus.value = true
  statusError.value = ''
  try {
    const updated = await store.updateStatus(statusOrder.value.id, newStatus.value)
    statusOrder.value = null
    // Refresh list
    fetchNow()
  } catch (e: unknown) {
    const err = e as { response?: { data?: { message?: string } }; message?: string }
    statusError.value = err.response?.data?.message ?? err.message ?? 'Ошибка'
  } finally { savingStatus.value = false }
}

function formatDate(s: string) {
  return new Date(s).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' })
}

function exportCsv() {
  const rows = [['ID', 'UserID', 'Status', 'TotalAmount', 'Currency', 'CreatedAt']]
  store.items.forEach((o) => {
    rows.push([o.id, o.userId, o.status, String(o.totalAmount), o.currency, o.createdAt])
  })
  const csv = rows.map((r) => r.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url; link.download = 'orders.csv'; link.click()
  URL.revokeObjectURL(url)
}

onMounted(fetchNow)
</script>

<style scoped>
.page { display: flex; flex-direction: column; gap: 16px; }
.page-header { display: flex; align-items: center; justify-content: space-between; }
.page-header h1 { font-size: 22px; font-weight: 700; color: #1e293b; margin: 0; }

.filters-bar {
  display: flex; flex-wrap: wrap; gap: 8px; align-items: center;
  background: #fff; padding: 12px 16px; border-radius: 10px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
}
.filter-input {
  padding: 7px 12px; border: 1.5px solid #e2e8f0;
  border-radius: 7px; font-size: 13px; outline: none;
}
.filter-input:focus { border-color: #3b82f6; }
.filter-input--date { min-width: 130px; }
.filter-select { padding: 7px 10px; border: 1.5px solid #e2e8f0; border-radius: 7px; font-size: 13px; background: #fff; }
.date-label { display: flex; align-items: center; gap: 6px; font-size: 13px; color: #64748b; }
.btn-reset { padding: 7px 14px; background: #f1f5f9; border: none; border-radius: 7px; font-size: 13px; cursor: pointer; color: #475569; }

.table-card {
  background: #fff; border-radius: 12px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06); overflow: auto;
}
.data-table { width: 100%; border-collapse: collapse; min-width: 700px; }
.data-table th {
  background: #f8fafc; padding: 10px 14px;
  text-align: left; font-size: 12px; font-weight: 600;
  color: #64748b; text-transform: uppercase; border-bottom: 1px solid #e2e8f0;
}
.data-table th.sortable { cursor: pointer; user-select: none; }
.data-table td { padding: 12px 14px; font-size: 13px; color: #334155; border-bottom: 1px solid #f1f5f9; }
.data-table tr:last-child td { border-bottom: none; }
.mono { font-family: monospace; font-size: 12px; }
.date-cell { white-space: nowrap; color: #64748b; font-size: 12px; }
.row-actions { display: flex; gap: 4px; }
.btn-icon { background: none; border: 1px solid #e2e8f0; border-radius: 6px; padding: 4px 7px; cursor: pointer; font-size: 14px; }
.btn-icon:hover { background: #f1f5f9; }

/* Order details */
.detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 20px; }
.detail-item { display: flex; flex-direction: column; gap: 4px; }
.detail-label { font-size: 11px; font-weight: 600; color: #94a3b8; text-transform: uppercase; }
.detail-value { font-size: 14px; color: #1e293b; }
.items-title { font-size: 14px; font-weight: 600; color: #1e293b; margin: 0 0 10px; }
.items-table { width: 100%; border-collapse: collapse; }
.items-table th { background: #f8fafc; padding: 8px 12px; text-align: left; font-size: 12px; font-weight: 600; color: #64748b; text-transform: uppercase; border-bottom: 1px solid #e2e8f0; }
.items-table td { padding: 10px 12px; font-size: 13px; border-bottom: 1px solid #f1f5f9; }
.empty-state-sm { color: #94a3b8; font-size: 13px; text-align: center; padding: 16px; }

/* Status form */
.status-form { display: flex; flex-direction: column; gap: 14px; }
.current-status-info { display: flex; align-items: center; gap: 8px; font-size: 14px; color: #64748b; }
.field { display: flex; flex-direction: column; gap: 5px; }
.field label { font-size: 13px; font-weight: 600; color: #374151; }
.input { padding: 8px 12px; border: 1.5px solid #e2e8f0; border-radius: 7px; font-size: 13px; outline: none; }
.input:focus { border-color: #3b82f6; }
.field-hint { font-size: 12px; color: #ef4444; }
.form-error { background: #fee2e2; padding: 8px 12px; border-radius: 6px; font-size: 13px; color: #dc2626; }

.btn-primary { padding: 8px 18px; background: #1e3a8a; color: #fff; border: none; border-radius: 7px; font-size: 14px; font-weight: 600; cursor: pointer; }
.btn-primary:hover:not(:disabled) { background: #1d4ed8; }
.btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
.btn-secondary { padding: 8px 18px; background: #f1f5f9; color: #475569; border: none; border-radius: 7px; font-size: 14px; font-weight: 600; cursor: pointer; }
.loading-state { padding: 24px; text-align: center; color: #94a3b8; }
.empty-state { padding: 40px; text-align: center; color: #94a3b8; font-size: 14px; }
.sort-icon { margin-left: 4px; }

/* Delivery block */
.delivery-block {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 14px 16px;
  margin-bottom: 16px;
}
.section-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 700;
  color: #1e293b;
  margin: 0 0 12px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.mt-section { margin-top: 16px; }
.delivery-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.delivery-item { display: flex; flex-direction: column; gap: 3px; }
.delivery-item--full { grid-column: 1 / -1; }
.fw-bold { font-weight: 700; color: #1e293b; }

/* Items list */
.items-list {
  display: flex;
  flex-direction: column;
  gap: 1px;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  overflow: hidden;
}
.order-item-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  background: #fff;
  border-bottom: 1px solid #f1f5f9;
}
.order-item-row:last-child { border-bottom: none; }
.item-thumb {
  width: 52px;
  height: 52px;
  border-radius: 8px;
  background: #f1f5f9;
  flex-shrink: 0;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #e2e8f0;
}
.item-thumb img { width: 100%; height: 100%; object-fit: contain; }
.thumb-placeholder { width: 24px; height: 24px; color: #cbd5e1; }
.item-info { flex: 1; min-width: 0; }
.item-name { font-size: 13px; font-weight: 600; color: #1e293b; line-height: 1.3; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.item-sku { font-size: 11px; color: #94a3b8; margin-top: 2px; }
.item-id-hint { font-size: 10px; color: #cbd5e1; margin-top: 1px; }
.item-qty { display: flex; flex-direction: column; align-items: center; min-width: 36px; }
.item-qty-num { font-size: 16px; font-weight: 700; color: #1e293b; }
.item-qty-label { font-size: 10px; color: #94a3b8; }
.item-price-col, .item-total-col { display: flex; flex-direction: column; align-items: flex-end; min-width: 80px; }
.item-price-label { font-size: 10px; color: #94a3b8; }
.item-price-val { font-size: 13px; color: #475569; }
.item-total-val { font-size: 14px; font-weight: 700; color: #1e3a8a; }

.order-total-row {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 16px;
  padding: 12px 0 0;
  border-top: 2px solid #e2e8f0;
  margin-top: 12px;
  font-size: 14px;
  font-weight: 600;
  color: #475569;
}
.order-total-amt { font-size: 18px; font-weight: 800; color: #1e3a8a; }
</style>
