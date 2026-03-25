<template>
  <div class="max-w-2xl">
    <h1 class="text-2xl font-bold text-jupiter-blue mb-4">Обратная связь</h1>
    <p class="text-jupiter-gray text-sm mb-6">
      Расскажите нам о вопросе, проблеме или предложении. Мы внимательно читаем каждое обращение и стараемся
      отвечать как можно быстрее.
    </p>
    <form class="bg-white rounded-lg shadow border border-jupiter-light p-6 space-y-4" @submit.prevent="handleSubmit">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label class="text-sm text-jupiter-gray space-y-1">
          Имя
          <input
            v-model="form.name"
            type="text"
            class="w-full rounded-md border border-jupiter-light px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-jupiter-orange"
          />
        </label>
        <label class="text-sm text-jupiter-gray space-y-1">
          Email
          <input
            v-model="form.email"
            type="email"
            required
            class="w-full rounded-md border border-jupiter-light px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-jupiter-orange"
          />
        </label>
      </div>
      <label class="text-sm text-jupiter-gray space-y-1">
        Тема обращения
        <select
          v-model="form.subject"
          class="w-full rounded-md border border-jupiter-light px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-jupiter-orange"
        >
          <option value="question">Вопрос</option>
          <option value="problem">Проблема</option>
          <option value="suggestion">Предложение</option>
          <option value="review">Отзыв</option>
        </select>
      </label>
      <label class="text-sm text-jupiter-gray space-y-1">
        Сообщение
        <textarea
          v-model="form.message"
          rows="5"
          required
          class="w-full rounded-md border border-jupiter-light px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-jupiter-orange resize-y"
        />
      </label>
      <label class="text-sm text-jupiter-gray space-y-1">
        Вложения (до 3 файлов, PDF/DOC)
        <input
          ref="fileInput"
          type="file"
          multiple
          accept=".pdf,.doc,.docx"
          class="block w-full text-xs text-jupiter-gray file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-jupiter-orange file:text-white hover:file:bg-amber-600"
        />
      </label>
      <div class="flex items-center gap-4">
        <button
          type="submit"
          :disabled="pending"
          class="inline-flex items-center px-5 py-2 rounded-lg bg-jupiter-orange hover:bg-amber-600 text-white text-sm font-medium disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {{ pending ? 'Отправка...' : 'Отправить сообщение' }}
        </button>
        <p v-if="status" class="text-sm" :class="status.ok ? 'text-emerald-600' : 'text-red-500'">
          {{ status.message }}
        </p>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Обратная связь — Юпитер' })

const config = useRuntimeConfig().public as { apiUserUrl: string }

const form = reactive({
  name: '',
  email: '',
  subject: 'question',
  message: '',
})

const fileInput = ref<HTMLInputElement | null>(null)
const pending = ref(false)
const status = ref<{ ok: boolean; message: string } | null>(null)

async function handleSubmit() {
  pending.value = true
  status.value = null
  try {
    const body = {
      name: form.name,
      email: form.email,
      subject: form.subject,
      message: form.message,
    }
    await $fetch(`${config.apiUserUrl}/feedback`, {
      method: 'POST',
      body,
    })
    status.value = { ok: true, message: 'Сообщение отправлено. Спасибо за обратную связь!' }
    form.name = ''
    form.email = ''
    form.subject = 'question'
    form.message = ''
    if (fileInput.value) fileInput.value.value = ''
  } catch (e: any) {
    const msg = e?.data?.message || e?.message || 'Не удалось отправить сообщение'
    status.value = { ok: false, message: msg }
  } finally {
    pending.value = false
  }
}
</script>

