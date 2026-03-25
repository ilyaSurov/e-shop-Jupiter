<template>
  <div class="page">
    <div class="page-header">
      <h1>Настройки</h1>
    </div>

    <!-- Contacts block -->
    <div class="settings-card">
      <div class="card-header">
        <h2>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" class="card-icon">
            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" fill="currentColor"/>
          </svg>
          Контактная информация
        </h2>
        <p>Данные отображаются в подвале сайта и на странице контактов</p>
      </div>

      <div v-if="loading" class="loading-state">
        <svg class="spin" width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" stroke="#3b82f6" stroke-width="2" stroke-linecap="round"/>
        </svg>
        Загрузка настроек…
      </div>

      <form v-else class="settings-form" @submit.prevent="saveContacts">
        <div class="section-label">Основные контакты</div>
        <div class="form-grid">
          <div class="field">
            <label>Телефон <span class="req">*</span></label>
            <input v-model="contacts['contact.phone']" class="input" placeholder="+7 (495) 000-00-00" />
          </div>
          <div class="field">
            <label>Дополнительный телефон</label>
            <input v-model="contacts['contact.phone2']" class="input" placeholder="+7 (495) 000-00-01" />
          </div>
          <div class="field">
            <label>Email <span class="req">*</span></label>
            <input v-model="contacts['contact.email']" type="email" class="input" placeholder="support@jupiter.ru" />
          </div>
          <div class="field">
            <label>Режим работы</label>
            <input v-model="contacts['contact.workingHours']" class="input" placeholder="Пн–Пт: 9:00–18:00" />
          </div>
          <div class="field field--full">
            <label>Адрес</label>
            <input v-model="contacts['contact.address']" class="input" placeholder="г. Москва, ул. Примерная, д. 1" />
          </div>
        </div>

        <div class="section-label mt">Социальные сети</div>
        <div class="form-grid">
          <div class="field">
            <label>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style="color:#2CA5E0;vertical-align:middle;margin-right:4px">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
              Telegram (username или @username)
            </label>
            <input v-model="contacts['contact.telegram']" class="input" placeholder="@jupiter_store" />
          </div>
          <div class="field">
            <label>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style="color:#4680C2;vertical-align:middle;margin-right:4px">
                <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.391 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.862-.523-2.049-1.727-1.033-1.01-1.49-1.135-1.744-1.135-.356 0-.458.102-.458.593v1.575c0 .424-.135.678-1.253.678-1.846 0-3.896-1.118-5.335-3.202C4.624 10.857 4.03 8.57 4.03 8.096c0-.254.102-.491.593-.491h1.744c.44 0 .61.203.78.677.863 2.49 2.303 4.675 2.896 4.675.22 0 .322-.102.322-.66V9.721c-.068-1.186-.695-1.287-.695-1.71 0-.203.17-.407.44-.407h2.744c.373 0 .508.203.508.643v3.473c0 .372.17.508.271.508.22 0 .407-.136.813-.542 1.253-1.406 2.151-3.574 2.151-3.574.119-.254.322-.491.762-.491h1.744c.525 0 .643.27.525.643-.22 1.017-2.354 4.031-2.354 4.031-.186.305-.254.44 0 .78.186.254.796.779 1.203 1.253.745.847 1.32 1.558 1.473 2.049.17.474-.085.712-.576.712z"/>
              </svg>
              ВКонтакте (username или ссылка)
            </label>
            <input v-model="contacts['contact.vk']" class="input" placeholder="jupiter_store или https://vk.com/..." />
          </div>
          <div class="field">
            <label>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style="color:#E1306C;vertical-align:middle;margin-right:4px">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
              </svg>
              Instagram (username или ссылка)
            </label>
            <input v-model="contacts['contact.instagram']" class="input" placeholder="jupiter_store или https://instagram.com/..." />
          </div>
        </div>

        <div class="form-actions">
          <div v-if="saveStatus === 'ok'" class="status-msg status-msg--ok">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            Изменения сохранены
          </div>
          <div v-else-if="saveStatus === 'err'" class="status-msg status-msg--err">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 8v4m0 4h.01M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
            Ошибка сохранения
          </div>
          <button type="submit" class="btn-primary" :disabled="saving">
            <svg v-if="saving" class="spin" width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            {{ saving ? 'Сохранение…' : 'Сохранить настройки' }}
          </button>
        </div>
      </form>
    </div>

    <!-- System info -->
    <div class="settings-card">
      <div class="card-header">
        <h2>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" class="card-icon">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm.5 16H11v-6h1.5V18zm0-8H11V8h1.5v2z" fill="currentColor"/>
          </svg>
          Информация о системе
        </h2>
      </div>
      <div class="sys-info-grid">
        <div class="sys-item">
          <span class="sys-label">Версия</span>
          <span class="sys-value">Jupiter Admin v1.0.0</span>
        </div>
        <div class="sys-item">
          <span class="sys-label">User Service</span>
          <span class="sys-value">http://26.84.166.84:3001</span>
        </div>
        <div class="sys-item">
          <span class="sys-label">Catalog Service</span>
          <span class="sys-value">http://26.84.166.84:3002</span>
        </div>
        <div class="sys-item">
          <span class="sys-label">Order Service</span>
          <span class="sys-value">http://26.84.166.84:3003</span>
        </div>
        <div class="sys-item">
          <span class="sys-label">Текущий пользователь</span>
          <span class="sys-value">{{ auth.user?.email }} ({{ auth.user?.role }})</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import { userApi } from '../api/http'

const auth = useAuthStore()

const loading = ref(true)
const saving = ref(false)
const saveStatus = ref<'idle' | 'ok' | 'err'>('idle')

const CONTACT_KEYS = [
  'contact.phone',
  'contact.phone2',
  'contact.email',
  'contact.workingHours',
  'contact.address',
  'contact.telegram',
  'contact.vk',
  'contact.instagram',
] as const

type ContactKey = (typeof CONTACT_KEYS)[number]

const contacts = reactive<Record<ContactKey, string>>({
  'contact.phone': '',
  'contact.phone2': '',
  'contact.email': '',
  'contact.workingHours': '',
  'contact.address': '',
  'contact.telegram': '',
  'contact.vk': '',
  'contact.instagram': '',
})

async function loadSettings() {
  loading.value = true
  try {
    const { data } = await userApi.get<Record<string, string>>('/api/settings')
    for (const key of CONTACT_KEYS) {
      if (data[key] !== undefined) {
        contacts[key] = data[key]
      }
    }
  } catch {
    // keep defaults
  } finally {
    loading.value = false
  }
}

async function saveContacts() {
  saving.value = true
  saveStatus.value = 'idle'
  try {
    await userApi.patch('/api/settings', { ...contacts })
    saveStatus.value = 'ok'
    setTimeout(() => { saveStatus.value = 'idle' }, 3000)
  } catch {
    saveStatus.value = 'err'
    setTimeout(() => { saveStatus.value = 'idle' }, 4000)
  } finally {
    saving.value = false
  }
}

onMounted(loadSettings)
</script>

<style scoped>
.page { display: flex; flex-direction: column; gap: 20px; }
.page-header { display: flex; align-items: center; }
.page-header h1 { font-size: 22px; font-weight: 700; color: #1e293b; margin: 0; }

.settings-card {
  background: #fff; border-radius: 12px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
  overflow: hidden;
}
.card-header { padding: 20px 24px; border-bottom: 1px solid #f1f5f9; }
.card-header h2 {
  font-size: 16px; font-weight: 600; margin: 0 0 4px; color: #1e293b;
  display: flex; align-items: center; gap: 8px;
}
.card-icon { color: #f97316; flex-shrink: 0; }
.card-header p { margin: 0; font-size: 13px; color: #64748b; }

.loading-state {
  padding: 28px 24px; display: flex; align-items: center; gap: 10px;
  font-size: 14px; color: #64748b;
}

.settings-form { padding: 20px 24px; display: flex; flex-direction: column; gap: 14px; }

.section-label {
  font-size: 11px; font-weight: 700; letter-spacing: .05em;
  text-transform: uppercase; color: #94a3b8;
  padding-bottom: 6px; border-bottom: 1px solid #f1f5f9;
}
.section-label.mt { margin-top: 6px; }

.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.field { display: flex; flex-direction: column; gap: 5px; }
.field--full { grid-column: 1 / -1; }
.field label { font-size: 13px; font-weight: 600; color: #374151; display: flex; align-items: center; }
.req { color: #ef4444; margin-left: 2px; }
.input {
  padding: 8px 12px; border: 1.5px solid #e2e8f0;
  border-radius: 7px; font-size: 13px; outline: none; transition: border-color .15s;
}
.input:focus { border-color: #3b82f6; }

.form-actions { display: flex; align-items: center; gap: 14px; padding-top: 6px; }

.status-msg {
  display: flex; align-items: center; gap: 6px;
  padding: 7px 14px; border-radius: 7px; font-size: 13px; font-weight: 500;
}
.status-msg--ok { background: #dcfce7; color: #166534; }
.status-msg--err { background: #fee2e2; color: #991b1b; }

.btn-primary {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 8px 20px; background: #1e3a8a; color: #fff;
  border: none; border-radius: 7px; font-size: 14px; font-weight: 600;
  cursor: pointer; transition: background .15s;
}
.btn-primary:hover:not(:disabled) { background: #1d4ed8; }
.btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }

.sys-info-grid { padding: 16px 24px; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.sys-item { display: flex; flex-direction: column; gap: 3px; }
.sys-label { font-size: 11px; font-weight: 600; color: #94a3b8; text-transform: uppercase; }
.sys-value { font-size: 13px; color: #1e293b; font-family: monospace; }

@keyframes spin { to { transform: rotate(360deg); } }
.spin { animation: spin 0.8s linear infinite; }
</style>
