<template>
  <div class="page">
    <div class="page-header">
      <h1>Обратная связь</h1>
      <div class="header-actions">
        <div class="filters">
          <select v-model="filterStatus" class="filter-select" @change="load">
            <option value="">Все статусы</option>
            <option value="pending">Новые</option>
            <option value="approved">Одобренные</option>
            <option value="rejected">Отклонённые</option>
          </select>
          <select v-model="filterSubject" class="filter-select" @change="load">
            <option value="">Все темы</option>
            <option value="question">Вопрос</option>
            <option value="problem">Проблема</option>
            <option value="suggestion">Предложение</option>
            <option value="review">Отзыв</option>
          </select>
        </div>
        <span class="total-badge">{{ total }} обращений</span>
      </div>
    </div>

    <div v-if="loading" class="loading-state">
      <svg class="spin" width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" stroke="#3b82f6" stroke-width="2" stroke-linecap="round"/>
      </svg>
      Загрузка...
    </div>

    <div v-else-if="!items.length" class="empty-state">
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="#cbd5e1" stroke-width="1.5" stroke-linejoin="round"/>
      </svg>
      <p>Обращений пока нет</p>
    </div>

    <div v-else class="cards-list">
      <div v-for="item in items" :key="item.id" class="feedback-card" :class="`status-${item.status}`">
        <div class="card-top">
          <div class="card-meta">
            <span class="subject-badge" :class="`subject-${item.subject}`">{{ subjectLabel(item.subject) }}</span>
            <span class="status-pill" :class="`pill-${item.status}`">{{ statusLabel(item.status) }}</span>
          </div>
          <span class="card-date">{{ formatDate(item.createdAt) }}</span>
        </div>

        <div class="card-sender">
          <svg class="sender-icon" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="1.5"/>
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          <div>
            <span class="sender-name">{{ item.name || 'Аноним' }}</span>
            <a :href="`mailto:${item.email}`" class="sender-email">{{ item.email }}</a>
          </div>
        </div>

        <p class="card-message">{{ item.message }}</p>

        <div class="card-actions">
          <template v-if="item.status === 'pending'">
            <button class="btn-approve" @click="setStatus(item.id, 'approved')">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
              Одобрить
            </button>
            <button class="btn-reject" @click="setStatus(item.id, 'rejected')">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>
              Отклонить
            </button>
          </template>
          <template v-else-if="item.status === 'approved'">
            <button class="btn-reject" @click="setStatus(item.id, 'rejected')">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>
              Отклонить
            </button>
          </template>
          <template v-else>
            <button class="btn-approve" @click="setStatus(item.id, 'approved')">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
              Одобрить
            </button>
          </template>
          <button class="btn-delete" @click="deleteItem(item.id)">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
            Удалить
          </button>
        </div>
      </div>
    </div>

    <!-- Pagination -->
    <div v-if="totalPages > 1" class="pagination">
      <button class="page-btn" :disabled="page === 1" @click="goPage(page - 1)">‹</button>
      <button
        v-for="p in totalPages"
        :key="p"
        class="page-btn"
        :class="{ active: p === page }"
        @click="goPage(p)"
      >{{ p }}</button>
      <button class="page-btn" :disabled="page === totalPages" @click="goPage(page + 1)">›</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { userApi } from '../api/http'

interface FeedbackItem {
  id: string
  name?: string | null
  email: string
  subject: string
  message: string
  status: string
  createdAt: string
}

const items = ref<FeedbackItem[]>([])
const total = ref(0)
const page = ref(1)
const limit = 15
const loading = ref(false)
const filterStatus = ref('')
const filterSubject = ref('')

const totalPages = computed(() => Math.max(1, Math.ceil(total.value / limit)))

async function load() {
  loading.value = true
  try {
    const params: Record<string, string | number> = { page: page.value, limit }
    if (filterStatus.value) params.status = filterStatus.value
    if (filterSubject.value) params.subject = filterSubject.value
    const { data } = await userApi.get<{ data: FeedbackItem[]; total: number }>('/api/feedback', { params })
    items.value = data.data
    total.value = data.total
  } finally {
    loading.value = false
  }
}

async function setStatus(id: string, status: string) {
  await userApi.patch(`/api/feedback/${id}/status`, { status })
  await load()
}

async function deleteItem(id: string) {
  if (!confirm('Удалить это обращение?')) return
  await userApi.delete(`/api/feedback/${id}`)
  await load()
}

function goPage(p: number) {
  page.value = p
  load()
}

function subjectLabel(s: string) {
  const map: Record<string, string> = {
    question: 'Вопрос',
    problem: 'Проблема',
    suggestion: 'Предложение',
    review: 'Отзыв',
  }
  return map[s] ?? s
}

function statusLabel(s: string) {
  const map: Record<string, string> = {
    pending: 'Новое',
    approved: 'Одобрено',
    rejected: 'Отклонено',
  }
  return map[s] ?? s
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

onMounted(load)
</script>

<style scoped>
.page { display: flex; flex-direction: column; gap: 20px; }
.page-header { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; }
.page-header h1 { font-size: 22px; font-weight: 700; color: #1e293b; margin: 0; }
.header-actions { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.filters { display: flex; gap: 8px; }
.filter-select { padding: 6px 10px; border: 1.5px solid #e2e8f0; border-radius: 7px; font-size: 13px; outline: none; cursor: pointer; }
.filter-select:focus { border-color: #3b82f6; }
.total-badge { background: #1e3a8a; color: #fff; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; }

.loading-state { display: flex; align-items: center; gap: 10px; color: #64748b; font-size: 14px; padding: 32px 0; }
.empty-state { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 60px 0; color: #94a3b8; font-size: 14px; }

.cards-list { display: flex; flex-direction: column; gap: 12px; }

.feedback-card {
  background: #fff;
  border-radius: 12px;
  border: 1.5px solid #e2e8f0;
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  transition: border-color 0.15s;
}
.feedback-card.status-pending { border-left: 4px solid #f59e0b; }
.feedback-card.status-approved { border-left: 4px solid #22c55e; }
.feedback-card.status-rejected { border-left: 4px solid #ef4444; opacity: 0.8; }

.card-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
.card-meta { display: flex; align-items: center; gap: 8px; }

.subject-badge {
  font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 20px; text-transform: uppercase; letter-spacing: .03em;
}
.subject-question { background: #dbeafe; color: #1d4ed8; }
.subject-problem { background: #fee2e2; color: #b91c1c; }
.subject-suggestion { background: #dcfce7; color: #166534; }
.subject-review { background: #fef9c3; color: #854d0e; }

.status-pill {
  font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 20px;
}
.pill-pending { background: #fef3c7; color: #92400e; }
.pill-approved { background: #dcfce7; color: #166534; }
.pill-rejected { background: #fee2e2; color: #b91c1c; }

.card-date { font-size: 12px; color: #94a3b8; }

.card-sender { display: flex; align-items: center; gap: 10px; }
.sender-icon { width: 32px; height: 32px; background: #f1f5f9; border-radius: 50%; padding: 6px; color: #64748b; flex-shrink: 0; }
.sender-name { display: block; font-size: 13px; font-weight: 600; color: #1e293b; }
.sender-email { font-size: 12px; color: #64748b; text-decoration: none; }
.sender-email:hover { color: #3b82f6; text-decoration: underline; }

.card-message {
  font-size: 13px; color: #374151; line-height: 1.6;
  background: #f8fafc; border-radius: 8px; padding: 10px 12px;
  white-space: pre-wrap; word-break: break-word;
}

.card-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.btn-approve, .btn-reject, .btn-delete {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 5px 12px; border-radius: 6px; font-size: 12px; font-weight: 600; border: none; cursor: pointer; transition: background .15s;
}
.btn-approve { background: #dcfce7; color: #166534; }
.btn-approve:hover { background: #bbf7d0; }
.btn-reject { background: #fee2e2; color: #b91c1c; }
.btn-reject:hover { background: #fecaca; }
.btn-delete { background: #f1f5f9; color: #64748b; margin-left: auto; }
.btn-delete:hover { background: #e2e8f0; color: #374151; }

.pagination { display: flex; align-items: center; gap: 6px; justify-content: center; }
.page-btn {
  min-width: 32px; height: 32px; padding: 0 6px;
  border: 1.5px solid #e2e8f0; border-radius: 7px; background: #fff;
  font-size: 13px; cursor: pointer; transition: all .15s;
}
.page-btn:hover:not(:disabled) { border-color: #3b82f6; color: #3b82f6; }
.page-btn.active { background: #1e3a8a; color: #fff; border-color: #1e3a8a; font-weight: 700; }
.page-btn:disabled { opacity: 0.4; cursor: not-allowed; }

@keyframes spin { to { transform: rotate(360deg); } }
.spin { animation: spin .8s linear infinite; }
</style>
