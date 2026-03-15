<template>
  <div class="max-w-md mx-auto bg-white rounded-lg shadow border border-jupiter-light p-6">
    <h1 class="text-2xl font-bold text-jupiter-blue mb-6">Восстановление пароля</h1>
    <p class="text-jupiter-gray mb-4">
      Функция восстановления пароля будет подключена на следующем этапе (интеграция с уведомлениями).
    </p>
    <NuxtLink to="/auth/login" class="text-jupiter-orange hover:underline">← Вернуться к входу</NuxtLink>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Восстановление пароля — Юпитер' })
</script>
