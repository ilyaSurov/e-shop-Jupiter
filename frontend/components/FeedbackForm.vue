<template>
  <div
    v-if="showWidget"
    class="fixed bottom-4 right-4 z-40 w-72 rounded-lg shadow-xl bg-white border border-jupiter-light overflow-hidden"
  >
    <button
      type="button"
      class="w-full px-4 py-3 bg-jupiter-brown text-white text-left font-medium flex items-center justify-between"
      @click="open = !open"
    >
      Обратная связь
      <span class="text-lg">{{ open ? '−' : '+' }}</span>
    </button>
    <div v-show="open" class="p-4">
      <p class="text-sm text-jupiter-gray mb-3">Оставьте заявку — мы перезвоним.</p>
      <form @submit.prevent="submit" class="space-y-2">
        <input
          v-model="name"
          type="text"
          placeholder="Имя"
          class="w-full px-3 py-2 border border-jupiter-light rounded text-sm"
        />
        <input
          v-model="phone"
          type="tel"
          placeholder="Телефон"
          class="w-full px-3 py-2 border border-jupiter-light rounded text-sm"
        />
        <button
          type="submit"
          class="w-full py-2 bg-jupiter-orange text-white rounded font-medium text-sm hover:bg-amber-600"
        >
          Отправить
        </button>
      </form>
      <p v-if="sent" class="text-sm text-green-600 mt-2">Заявка отправлена.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
const showWidget = ref(true)
const open = ref(false)
const name = ref('')
const phone = ref('')
const sent = ref(false)

function submit() {
  // Заглушка: в будущем — отправка на API
  sent.value = true
  name.value = ''
  phone.value = ''
  setTimeout(() => { sent.value = false; open.value = false }, 2000)
}
</script>
