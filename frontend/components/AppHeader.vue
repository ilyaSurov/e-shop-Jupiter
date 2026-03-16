<template>
  <header class="bg-jupiter-blue text-white shadow-md sticky top-0 z-50">
    <div class="container mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
      <NuxtLink to="/" class="flex items-center gap-2 text-xl font-bold hover:text-jupiter-orange transition-colors">
        <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 border border-white/30">
          Ю
        </span>
        <span>Юпитер</span>
      </NuxtLink>
      <nav class="flex flex-wrap items-center gap-4">
        <NuxtLink to="/catalog" class="hover:text-jupiter-orange transition-colors">Каталог</NuxtLink>
        <NuxtLink to="/clients" class="hover:text-jupiter-orange transition-colors">Клиентам</NuxtLink>
        <NuxtLink to="/about" class="hover:text-jupiter-orange transition-colors">О компании</NuxtLink>
        <NuxtLink to="/contacts" class="hover:text-jupiter-orange transition-colors">Контакты</NuxtLink>
        <NuxtLink to="/favorites" class="relative hover:text-jupiter-orange transition-colors">
          <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none">
            <path
              d="M12.1 6.3 12 6.4l-.1-.1C10.1 4.6 7.4 4.6 5.7 6.2c-1.7 1.7-1.7 4.4 0 6.1l.1.1L12 18l6.2-5.6.1-.1c1.7-1.7 1.7-4.4 0-6.1-1.7-1.6-4.4-1.6-6.2.1Z"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span
            v-if="wishlistCount > 0"
            class="absolute -right-2 -top-2 rounded-full bg-jupiter-orange px-1.5 text-xs font-semibold"
          >
            {{ wishlistCount }}
          </span>
        </NuxtLink>
        <NuxtLink to="/cart" class="relative hover:text-jupiter-orange transition-colors">
          <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none">
            <path
              d="M4 5h2l1 11h10l1.5-8H7"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <circle cx="10" cy="19" r="1.3" fill="currentColor" />
            <circle cx="17" cy="19" r="1.3" fill="currentColor" />
          </svg>
          <span
            v-if="totalQuantity > 0"
            class="absolute -right-2 -top-2 rounded-full bg-jupiter-orange px-1.5 text-xs font-semibold"
          >
            {{ totalQuantity }}
          </span>
        </NuxtLink>
        <template v-if="isLoggedIn">
          <NuxtLink to="/user/profile" class="hover:text-jupiter-orange transition-colors">
            <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none">
              <circle
                cx="12"
                cy="8"
                r="3"
                stroke="currentColor"
                stroke-width="1.6"
              />
              <path
                d="M6 18c1.2-2 3.1-3 6-3s4.8 1 6 3"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
              />
            </svg>
          </NuxtLink>
        </template>
        <template v-else>
          <NuxtLink to="/auth/login" class="hover:text-jupiter-orange transition-colors">Вход</NuxtLink>
          <NuxtLink to="/auth/register" class="hover:text-jupiter-orange transition-colors">Регистрация</NuxtLink>
        </template>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
const { isLoggedIn } = useAuth()
const { totalQuantity } = useCart()
const { count: wishlistCount, loadWishlist, initGuestFromStorage } = useWishlist()

onMounted(async () => {
  initGuestFromStorage()
  await loadWishlist()
})
</script>
