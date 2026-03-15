<template>
  <header class="bg-jupiter-blue text-white shadow-md sticky top-0 z-50">
    <div class="container mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
      <NuxtLink to="/" class="text-xl font-bold hover:text-jupiter-orange transition-colors">
        Юпитер
      </NuxtLink>
      <nav class="flex flex-wrap items-center gap-4">
        <NuxtLink to="/catalog" class="hover:text-jupiter-orange transition-colors">Каталог</NuxtLink>
        <NuxtLink to="/cart" class="hover:text-jupiter-orange transition-colors">
          Корзина
          <span v-if="totalQuantity > 0" class="ml-1 rounded-full bg-jupiter-orange px-2 text-sm">
            {{ totalQuantity }}
          </span>
        </NuxtLink>
        <template v-if="isLoggedIn">
          <NuxtLink to="/user/profile" class="hover:text-jupiter-orange transition-colors">Профиль</NuxtLink>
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
const { isLoggedIn, logout } = useAuth()
const { totalQuantity } = useCart()
</script>
