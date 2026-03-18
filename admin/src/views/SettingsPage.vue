<template>
  <div class="page">
    <div class="page-header">
      <h1>Настройки</h1>
    </div>

    <!-- Contacts block -->
    <div class="settings-card">
      <div class="card-header">
        <h2>📞 Контактная информация</h2>
        <p>Данные отображаются в футере и на странице контактов</p>
      </div>
      <form class="settings-form" @submit.prevent="saveContacts">
        <div class="form-grid">
          <div class="field">
            <label>Email поддержки</label>
            <input v-model="contacts.email" type="email" class="input" placeholder="support@jupiter.ru" />
          </div>
          <div class="field">
            <label>Телефон</label>
            <input v-model="contacts.phone" class="input" placeholder="+7 (495) 000-00-00" />
          </div>
          <div class="field field--full">
            <label>Адрес</label>
            <input v-model="contacts.address" class="input" placeholder="г. Москва, ул. Примерная, д. 1" />
          </div>
          <div class="field">
            <label>Режим работы</label>
            <input v-model="contacts.workingHours" class="input" placeholder="Пн–Пт: 9:00–18:00" />
          </div>
        </div>
        <div v-if="contactsSaved" class="success-msg">✓ Контакты сохранены (локально)</div>
        <button type="submit" class="btn-primary">Сохранить</button>
      </form>
    </div>

    <!-- Banners block -->
    <div class="settings-card">
      <div class="card-header">
        <h2>🖼️ Баннеры главной страницы</h2>
        <p>Управление слайдами на главной</p>
      </div>
      <div class="not-implemented">
        <span class="ni-icon">🚧</span>
        <div>
          <strong>Backend API не реализован</strong>
          <p>Для управления баннерами необходимо добавить <code>GET/POST/PATCH/DELETE /api/admin/banners</code></p>
        </div>
      </div>
      <div class="banners-preview">
        <div v-for="(b, i) in demobanners" :key="i" class="banner-item">
          <div class="banner-num">{{ i + 1 }}</div>
          <div class="banner-info">
            <strong>{{ b.title }}</strong>
            <span>{{ b.img }}</span>
          </div>
          <button class="btn-icon" disabled>✏️</button>
        </div>
      </div>
    </div>

    <!-- Discounts block -->
    <div class="settings-card">
      <div class="card-header">
        <h2>🏷️ Акции и скидки</h2>
        <p>Управление скидочными правилами</p>
      </div>
      <div class="not-implemented">
        <span class="ni-icon">🚧</span>
        <div>
          <strong>Backend API не реализован</strong>
          <p>Для управления скидками необходимо добавить <code>GET/POST/PATCH/DELETE /api/admin/discounts</code></p>
        </div>
      </div>
    </div>

    <!-- System info -->
    <div class="settings-card">
      <div class="card-header">
        <h2>ℹ️ Информация о системе</h2>
      </div>
      <div class="sys-info-grid">
        <div class="sys-item">
          <span class="sys-label">Версия</span>
          <span class="sys-value">Jupiter Admin v1.0.0</span>
        </div>
        <div class="sys-item">
          <span class="sys-label">User Service</span>
          <span class="sys-value">http://localhost:3001</span>
        </div>
        <div class="sys-item">
          <span class="sys-label">Catalog Service</span>
          <span class="sys-value">http://localhost:3002</span>
        </div>
        <div class="sys-item">
          <span class="sys-label">Order Service</span>
          <span class="sys-value">http://localhost:3003</span>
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

const auth = useAuthStore()
const contactsSaved = ref(false)

const CONTACTS_KEY = 'jupiter_admin_contacts'

const contacts = reactive({
  email: 'support@jupiter.ru',
  phone: '+7 (495) 000-00-00',
  address: 'г. Москва, ул. Строительная, д. 1',
  workingHours: 'Пн–Пт: 9:00–18:00',
})

const demobanners = [
  { title: 'Строительные материалы', img: '/images/banner-1.jpg' },
  { title: 'Профессиональный инструмент', img: '/images/banner-2.jpg' },
  { title: 'Сезонные предложения', img: '/images/banner-3.jpg' },
]

function saveContacts() {
  localStorage.setItem(CONTACTS_KEY, JSON.stringify({ ...contacts }))
  contactsSaved.value = true
  setTimeout(() => { contactsSaved.value = false }, 3000)
}

onMounted(() => {
  const saved = localStorage.getItem(CONTACTS_KEY)
  if (saved) {
    try { Object.assign(contacts, JSON.parse(saved)) } catch {}
  }
})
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
.card-header h2 { font-size: 16px; font-weight: 600; margin: 0 0 4px; color: #1e293b; }
.card-header p { margin: 0; font-size: 13px; color: #64748b; }

.settings-form { padding: 20px 24px; display: flex; flex-direction: column; gap: 16px; }
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.field { display: flex; flex-direction: column; gap: 5px; }
.field--full { grid-column: 1 / -1; }
.field label { font-size: 13px; font-weight: 600; color: #374151; }
.input {
  padding: 8px 12px; border: 1.5px solid #e2e8f0;
  border-radius: 7px; font-size: 13px; outline: none;
}
.input:focus { border-color: #3b82f6; }

.success-msg {
  background: #dcfce7; color: #166534;
  padding: 8px 14px; border-radius: 7px; font-size: 13px; font-weight: 500;
}

.not-implemented {
  display: flex; align-items: flex-start; gap: 14px;
  padding: 16px 24px;
  background: #fffbeb;
  border-bottom: 1px solid #fef3c7;
}
.ni-icon { font-size: 24px; flex-shrink: 0; }
.not-implemented strong { display: block; font-size: 14px; color: #92400e; margin-bottom: 4px; }
.not-implemented p { margin: 0; font-size: 13px; color: #78350f; }
.not-implemented code { background: #fef9c3; padding: 1px 5px; border-radius: 4px; font-size: 12px; }

.banners-preview { padding: 12px 24px; display: flex; flex-direction: column; gap: 8px; }
.banner-item {
  display: flex; align-items: center; gap: 12px;
  padding: 10px 12px; background: #f8fafc; border-radius: 8px;
}
.banner-num {
  width: 24px; height: 24px; background: #1e3a8a; color: #fff;
  border-radius: 6px; display: flex; align-items: center; justify-content: center;
  font-size: 12px; font-weight: 700; flex-shrink: 0;
}
.banner-info { flex: 1; }
.banner-info strong { display: block; font-size: 13px; color: #1e293b; }
.banner-info span { font-size: 12px; color: #94a3b8; }
.btn-icon { background: none; border: 1px solid #e2e8f0; border-radius: 6px; padding: 4px 7px; cursor: pointer; font-size: 14px; opacity: 0.5; }

.sys-info-grid { padding: 16px 24px; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.sys-item { display: flex; flex-direction: column; gap: 3px; }
.sys-label { font-size: 11px; font-weight: 600; color: #94a3b8; text-transform: uppercase; }
.sys-value { font-size: 13px; color: #1e293b; font-family: monospace; }

.btn-primary { padding: 8px 20px; background: #1e3a8a; color: #fff; border: none; border-radius: 7px; font-size: 14px; font-weight: 600; cursor: pointer; width: fit-content; }
.btn-primary:hover { background: #1d4ed8; }
</style>
