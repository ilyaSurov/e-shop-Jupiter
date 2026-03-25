<template>
  <div class="admin-layout">
    <!-- Sidebar -->
    <aside class="sidebar">
      <div class="sidebar-logo">
        <span class="logo-icon">J</span>
        <span class="logo-text">Jupiter Admin</span>
      </div>
      <nav class="sidebar-nav">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="nav-item"
          active-class="nav-item--active"
          exact-active-class="nav-item--exact-active"
        >
          <span class="nav-icon">{{ item.icon }}</span>
          <span>{{ item.label }}</span>
        </RouterLink>
      </nav>
    </aside>

    <!-- Main -->
    <div class="main-wrapper">
      <!-- Header -->
      <header class="admin-header">
        <div class="breadcrumbs">
          <span>Дашборд</span>
          <template v-if="currentPageLabel && currentPageLabel !== 'Дашборд'">
            <span class="bc-sep">/</span>
            <span>{{ currentPageLabel }}</span>
          </template>
        </div>
        <div class="header-user">
          <span class="user-info">
            <span class="user-email">{{ auth.user?.email }}</span>
            <span class="user-role">{{ auth.user?.role }}</span>
          </span>
          <button class="btn-logout" @click="handleLogout">Выйти</button>
        </div>
      </header>

      <!-- Page content -->
      <main class="admin-main">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const router = useRouter()
const route = useRoute()

const navItems = [
  { to: '/admin', icon: '📊', label: 'Дашборд' },
  { to: '/admin/products', icon: '📦', label: 'Товары' },
  { to: '/admin/categories', icon: '📂', label: 'Категории' },
  { to: '/admin/orders', icon: '🛒', label: 'Заказы' },
  { to: '/admin/users', icon: '👥', label: 'Пользователи' },
  { to: '/admin/feedback', icon: '💬', label: 'Обратная связь' },
  { to: '/admin/settings', icon: '⚙️', label: 'Настройки' },
]

const PAGE_LABELS: Record<string, string> = {
  '/admin': 'Дашборд',
  '/admin/products': 'Товары',
  '/admin/categories': 'Категории',
  '/admin/orders': 'Заказы',
  '/admin/users': 'Пользователи',
  '/admin/feedback': 'Обратная связь',
  '/admin/settings': 'Настройки',
}

const currentPageLabel = computed(() => PAGE_LABELS[route.path] ?? '')

async function handleLogout() {
  auth.logout()
  await router.push('/login')
}
</script>

<style scoped>
.admin-layout {
  display: flex;
  min-height: 100vh;
  background: #f8fafc;
}

/* Sidebar */
.sidebar {
  width: 220px;
  background: #1e3a8a;
  color: #fff;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  position: fixed;
  top: 0; left: 0; bottom: 0;
  z-index: 100;
}
.sidebar-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 20px 16px;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}
.logo-icon {
  width: 36px; height: 36px;
  background: rgba(255,255,255,0.15);
  border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 18px;
}
.logo-text { font-weight: 700; font-size: 15px; }

.sidebar-nav {
  display: flex;
  flex-direction: column;
  padding: 12px 8px;
  gap: 2px;
  flex: 1;
}
.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 8px;
  color: rgba(255,255,255,0.75);
  text-decoration: none;
  font-size: 14px;
  transition: background 0.15s, color 0.15s;
}
.nav-item:hover { background: rgba(255,255,255,0.1); color: #fff; }
.nav-item--active, .nav-item--exact-active {
  background: rgba(255,255,255,0.18);
  color: #fff;
  font-weight: 600;
}
.nav-icon { font-size: 16px; width: 20px; text-align: center; }

/* Main wrapper */
.main-wrapper {
  margin-left: 220px;
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

/* Header */
.admin-header {
  height: 56px;
  background: #fff;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  position: sticky; top: 0; z-index: 50;
}
.breadcrumbs {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: #1e293b;
  font-weight: 500;
}
.bc-sep { color: #94a3b8; }

.header-user { display: flex; align-items: center; gap: 14px; }
.user-info { display: flex; flex-direction: column; align-items: flex-end; }
.user-email { font-size: 13px; font-weight: 600; color: #1e293b; }
.user-role {
  font-size: 11px;
  color: #fff;
  background: #1e3a8a;
  padding: 1px 6px;
  border-radius: 10px;
  text-transform: uppercase;
}
.btn-logout {
  padding: 6px 14px;
  background: #fee2e2;
  color: #991b1b;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s;
}
.btn-logout:hover { background: #fecaca; }

/* Main */
.admin-main {
  padding: 24px;
  flex: 1;
}
</style>
