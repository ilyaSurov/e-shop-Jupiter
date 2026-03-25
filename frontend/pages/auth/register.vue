<template>
  <div class="max-w-md mx-auto bg-white rounded-lg shadow border border-jupiter-light p-6">
    <h1 class="text-2xl font-bold text-jupiter-blue mb-6">Регистрация</h1>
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
          minlength="6"
          class="w-full px-3 py-2 border border-jupiter-light rounded"
        />
        <p class="text-xs text-jupiter-gray mt-1">Не менее 6 символов</p>
      </div>
      <p v-if="error" class="text-red-600 text-sm">{{ error }}</p>
      <button
        type="submit"
        class="w-full py-2 bg-jupiter-blue text-white rounded-lg font-medium hover:bg-blue-900 disabled:opacity-50"
        :disabled="loading"
      >
        {{ loading ? 'Регистрация...' : 'Зарегистрироваться' }}
      </button>
    </form>
    <p class="mt-4 text-sm text-jupiter-gray">
      Уже есть аккаунт? <NuxtLink to="/auth/login" class="text-jupiter-orange hover:underline">Войти</NuxtLink>
    </p>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Регистрация — Юпитер' })

const { register } = useAuth()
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
  const res = await register(email.value, password.value)
  if (res.ok) {
    await cart.syncToServer()
    await cart.loadFromServer()
    await wishlist.syncGuestToBackend()
    await router.push('/')
  } else {
    error.value = res.error || 'Ошибка регистрации'
  }
  loading.value = false
}
</script>
