<template>
  <div class="dashboard">
    <div class="page-header">
      <h1>Дашборд</h1>
      <select v-model="period" class="period-select" @change="loadAll">
        <option value="day">День</option>
        <option value="week">Неделя</option>
        <option value="month">Месяц</option>
      </select>
    </div>

    <div v-if="loadingMetrics" class="loading-state">Загрузка метрик...</div>

    <!-- Metric cards -->
    <div class="metrics-grid" v-else>
      <div class="metric-card">
        <div class="metric-icon metric-icon--blue">🛒</div>
        <div class="metric-body">
          <div class="metric-value">{{ metrics.ordersCount }}</div>
          <div class="metric-label">Заказов за {{ periodLabel }}</div>
        </div>
      </div>
      <div class="metric-card">
        <div class="metric-icon metric-icon--green">💰</div>
        <div class="metric-body">
          <div class="metric-value">{{ formatMoney(metrics.revenue) }} ₽</div>
          <div class="metric-label">Выручка за {{ periodLabel }}</div>
        </div>
      </div>
      <div class="metric-card">
        <div class="metric-icon metric-icon--purple">👤</div>
        <div class="metric-body">
          <div class="metric-value">{{ metrics.newUsers }}</div>
          <div class="metric-label">Новых польз. за {{ periodLabel }}</div>
        </div>
      </div>
      <div class="metric-card">
        <div class="metric-icon metric-icon--orange">📦</div>
        <div class="metric-body">
          <div class="metric-value">{{ metrics.totalProducts }}</div>
          <div class="metric-label">Товаров в каталоге</div>
        </div>
      </div>
    </div>

    <!-- Recent orders -->
    <div class="section-card">
      <div class="section-header">
        <h2>Последние заказы</h2>
        <RouterLink to="/admin/orders" class="link-more">Все заказы →</RouterLink>
      </div>
      <div v-if="loadingOrders" class="loading-state">Загрузка...</div>
      <div v-else-if="!recentOrders.length" class="empty-state">Заказов пока нет</div>
      <table v-else class="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Пользователь</th>
            <th>Статус</th>
            <th>Сумма</th>
            <th>Дата</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="o in recentOrders" :key="o.id">
            <td class="id-cell">{{ o.id.slice(0, 8) }}…</td>
            <td>{{ o.userId.slice(0, 8) }}…</td>
            <td><StatusBadge :status="o.status" /></td>
            <td>{{ formatMoney(o.totalAmount) }} ₽</td>
            <td>{{ formatDate(o.createdAt) }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Top products (from recent orders) -->
    <div class="section-card" v-if="topProducts.length">
      <div class="section-header">
        <h2>Топ товаров по заказам</h2>
      </div>
      <ol class="top-products-list">
        <li v-for="tp in topProducts" :key="tp.productId" class="top-product-item">
          <span class="tp-rank">{{ tp.rank }}</span>
          <span class="tp-id">{{ tp.productId.slice(0, 12) }}…</span>
          <span class="tp-qty">{{ tp.count }} шт.</span>
        </li>
      </ol>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { orderApi, userApi, catalogApi } from '../api/http'
import StatusBadge from '../components/StatusBadge.vue'
import type { Order, OrderItem } from '../stores/orders'

const period = ref<'day' | 'week' | 'month'>('week')
const loadingMetrics = ref(false)
const loadingOrders = ref(false)

const metrics = ref({ ordersCount: 0, revenue: 0, newUsers: 0, totalProducts: 0 })
const recentOrders = ref<Order[]>([])
const topProducts = ref<{ productId: string; count: number; rank: number }[]>([])

const periodLabel = computed(() => ({ day: 'день', week: 'неделю', month: 'месяц' }[period.value]))

function getStartDate(p: string) {
  const now = new Date()
  if (p === 'day') return new Date(now.setHours(0, 0, 0, 0))
  if (p === 'week') { now.setDate(now.getDate() - 7); return now }
  now.setMonth(now.getMonth() - 1); return now
}

function formatMoney(n: number) {
  return n.toLocaleString('ru-RU', { maximumFractionDigits: 0 })
}

function formatDate(s: string) {
  return new Date(s).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' })
}

async function loadAll() {
  await Promise.all([loadMetrics(), loadRecentOrders()])
}

async function loadMetrics() {
  loadingMetrics.value = true
  try {
    const startDate = getStartDate(period.value).toISOString()

    const [ordersRes, usersRes, productsRes] = await Promise.allSettled([
      orderApi.get(`/api/admin/orders?limit=1000&startDate=${startDate}`),
      userApi.get(`/api/admin/users?limit=1&page=1`),
      catalogApi.get(`/api/admin/products?limit=1`),
    ])

    if (ordersRes.status === 'fulfilled') {
      const d = ordersRes.value.data as { data: Order[]; total: number }
      metrics.value.ordersCount = d.total
      metrics.value.revenue = d.data.reduce((s, o) => s + (o.totalAmount ?? 0), 0)
    }
    if (usersRes.status === 'fulfilled') {
      metrics.value.newUsers = (usersRes.value.data as { total: number }).total
    }
    if (productsRes.status === 'fulfilled') {
      metrics.value.totalProducts = (productsRes.value.data as { total: number }).total
    }
  } finally {
    loadingMetrics.value = false
  }
}

async function loadRecentOrders() {
  loadingOrders.value = true
  try {
    const res = await orderApi.get<{ data: Order[] }>('/api/admin/orders?limit=10&orderBy=createdAt&order=desc')
    recentOrders.value = res.data.data

    // Top products from all recent order items
    const countMap = new Map<string, number>()
    recentOrders.value.forEach((o) => {
      (o.items ?? []).forEach((item: OrderItem) => {
        countMap.set(item.productId, (countMap.get(item.productId) ?? 0) + item.quantity)
      })
    })
    topProducts.value = Array.from(countMap.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([productId, count], i) => ({ productId, count, rank: i + 1 }))
  } finally {
    loadingOrders.value = false
  }
}

onMounted(loadAll)
</script>

<style scoped>
.dashboard { display: flex; flex-direction: column; gap: 24px; }
.page-header {
  display: flex; align-items: center; justify-content: space-between;
}
.page-header h1 { font-size: 22px; font-weight: 700; color: #1e293b; margin: 0; }
.period-select {
  padding: 6px 12px; border: 1.5px solid #e2e8f0;
  border-radius: 8px; font-size: 14px; background: #fff; cursor: pointer;
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
}
.metric-card {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
  display: flex;
  align-items: center;
  gap: 16px;
}
.metric-icon {
  width: 48px; height: 48px;
  border-radius: 12px;
  display: flex; align-items: center; justify-content: center;
  font-size: 22px;
  flex-shrink: 0;
}
.metric-icon--blue   { background: #dbeafe; }
.metric-icon--green  { background: #dcfce7; }
.metric-icon--purple { background: #ede9fe; }
.metric-icon--orange { background: #ffedd5; }
.metric-value { font-size: 22px; font-weight: 700; color: #1e293b; }
.metric-label { font-size: 12px; color: #64748b; margin-top: 2px; }

.section-card {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
  overflow: hidden;
}
.section-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid #f1f5f9;
}
.section-header h2 { font-size: 16px; font-weight: 600; margin: 0; color: #1e293b; }
.link-more { font-size: 13px; color: #3b82f6; text-decoration: none; }
.link-more:hover { text-decoration: underline; }

.data-table { width: 100%; border-collapse: collapse; }
.data-table th {
  background: #f8fafc;
  padding: 10px 16px;
  text-align: left;
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
  text-transform: uppercase;
  border-bottom: 1px solid #e2e8f0;
}
.data-table td {
  padding: 12px 16px;
  font-size: 14px;
  color: #334155;
  border-bottom: 1px solid #f1f5f9;
}
.data-table tr:last-child td { border-bottom: none; }
.id-cell { font-family: monospace; font-size: 12px; color: #94a3b8; }

.top-products-list { list-style: none; margin: 0; padding: 12px 20px; }
.top-product-item {
  display: flex; align-items: center; gap: 12px;
  padding: 8px 0;
  border-bottom: 1px solid #f1f5f9;
  font-size: 14px;
}
.top-product-item:last-child { border-bottom: none; }
.tp-rank {
  width: 24px; height: 24px;
  background: #1e3a8a; color: #fff;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 12px; font-weight: 700;
  flex-shrink: 0;
}
.tp-id { flex: 1; font-family: monospace; color: #64748b; font-size: 12px; }
.tp-qty { font-weight: 600; color: #1e293b; }
.loading-state { padding: 20px; text-align: center; color: #94a3b8; }
.empty-state { padding: 20px; text-align: center; color: #94a3b8; font-size: 14px; }
</style>
