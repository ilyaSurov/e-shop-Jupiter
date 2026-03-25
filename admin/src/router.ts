import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import { useAuthStore } from './stores/auth'
import AdminLayout from './views/AdminLayout.vue'
import AdminDashboard from './views/AdminDashboard.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'login',
    component: () => import('./views/LoginPage.vue'),
  },
  {
    path: '/admin',
    component: AdminLayout,
    meta: { requiresAdmin: true },
    children: [
      {
        path: '',
        name: 'admin-dashboard',
        component: AdminDashboard,
      },
      {
        path: 'products',
        name: 'admin-products',
        component: () => import('./views/ProductList.vue'),
      },
      {
        path: 'categories',
        name: 'admin-categories',
        component: () => import('./views/CategoryList.vue'),
      },
      {
        path: 'orders',
        name: 'admin-orders',
        component: () => import('./views/OrderList.vue'),
      },
      {
        path: 'users',
        name: 'admin-users',
        component: () => import('./views/UserList.vue'),
      },
      {
        path: 'feedback',
        name: 'admin-feedback',
        component: () => import('./views/FeedbackList.vue'),
      },
      {
        path: 'settings',
        name: 'admin-settings',
        component: () => import('./views/SettingsPage.vue'),
      },
    ],
  },
  {
    path: '/',
    redirect: '/login'
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach(async (to) => {
  const auth = useAuthStore()
  if (!auth.initialized) {
    await auth.restore()
  }
  if (to.meta.requiresAdmin && !auth.isAdmin) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
})

export default router

