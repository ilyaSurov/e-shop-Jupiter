<template>
  <div class="max-w-md mx-auto bg-white rounded-lg shadow border border-jupiter-light p-6">
    <h1 class="text-2xl font-bold text-jupiter-blue mb-6">Вход</h1>
    <form @submit.prevent="submit" class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-jupiter-gray mb-1">Email</label>
        <input
          v-model="email"
          type="email"
          required
          class="w-full px-3 py-2 border border-jupiter-light rounded"
          placeholder="user@example.com"
        />
      </div>
      <div>
        <label class="block text-sm font-medium text-jupiter-gray mb-1">Пароль</label>
        <input
          v-model="password"
          type="password"
          required
          class="w-full px-3 py-2 border border-jupiter-light rounded"
        />
      </div>
      <p v-if="error" class="text-red-600 text-sm">{{ error }}</p>
      <button
        type="submit"
        class="w-full py-2 bg-jupiter-blue text-white rounded-lg font-medium hover:bg-blue-900 disabled:opacity-50"
        :disabled="loading"
      >
        {{ loading ? 'Вход...' : 'Войти' }}
      </button>
    </form>
    <p class="mt-4 text-sm text-jupiter-gray">
      Нет аккаунта? <NuxtLink to="/auth/register" class="text-jupiter-orange hover:underline">Регистрация</NuxtLink>
    </p>
    <p class="mt-2 text-sm text-jupiter-gray">
      <NuxtLink to="/auth/lost-password" class="text-jupiter-orange hover:underline">Забыли пароль?</NuxtLink>
    </p>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Вход — Юпитер' })

const { login } = useAuth()
const cart = useCart()
const wishlist = useWishlist()
const router = useRouter()

const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

async function submit() {
  loading.value = true
  error.value = ''
  const res = await login(email.value, password.value)
  if (res.ok) {
    await cart.syncToServer()
    await cart.loadFromServer()
    await wishlist.syncGuestToBackend()
    await router.push('/')
  } else {
    error.value = res.error || 'Ошибка входа'
  }
  loading.value = false
}
</script>
