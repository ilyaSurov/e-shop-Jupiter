<template>
  <div class="min-h-screen bg-jupiter-light/30 flex flex-col">
    <AppHeader />
    <main class="flex-1 flex items-center justify-center px-4 py-16">
      <div class="max-w-lg w-full text-center space-y-6">

        <!-- Big error number -->
        <div class="relative inline-block">
          <span class="error-code">{{ error?.statusCode ?? 404 }}</span>
          <div class="error-code-glow" />
        </div>

        <!-- Message -->
        <div class="space-y-3">
          <h1 class="text-2xl font-bold text-jupiter-blue">
            {{ title }}
          </h1>
          <p class="text-jupiter-gray text-sm leading-relaxed">
            {{ description }}
          </p>
        </div>

        <!-- Actions -->
        <div class="flex flex-wrap justify-center gap-3 pt-2">
          <NuxtLink
            to="/"
            class="inline-flex items-center gap-2 px-6 py-2.5 bg-jupiter-blue text-white rounded-xl text-sm font-semibold hover:bg-blue-900 transition-colors"
          >
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none">
              <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
              <path d="M9 21V12h6v9" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
            </svg>
            На главную
          </NuxtLink>
          <NuxtLink
            to="/catalog"
            class="inline-flex items-center gap-2 px-6 py-2.5 bg-jupiter-orange text-white rounded-xl text-sm font-semibold hover:bg-amber-600 transition-colors"
          >
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none">
              <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
            </svg>
            Каталог
          </NuxtLink>
          <button
            type="button"
            class="inline-flex items-center gap-2 px-6 py-2.5 border border-jupiter-light bg-white text-jupiter-gray rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors"
            @click="handleError"
          >
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none">
              <path d="M19 12H5M12 5l-7 7 7 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            Назад
          </button>
        </div>

        <!-- Hint for 404 -->
        <p v-if="(error?.statusCode ?? 404) === 404" class="text-xs text-jupiter-gray/60">
          Если вы перешли по ссылке — возможно, страница была перемещена или удалена.
        </p>
      </div>
    </main>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import AppHeader from '~/components/AppHeader.vue'
import AppFooter from '~/components/AppFooter.vue'

const props = defineProps<{
  error: { statusCode: number; statusMessage?: string; message?: string } | null
}>()

const title = computed(() => {
  switch (props.error?.statusCode) {
    case 404: return 'Страница не найдена'
    case 403: return 'Доступ запрещён'
    case 500: return 'Ошибка сервера'
    default:  return 'Что-то пошло не так'
  }
})

const description = computed(() => {
  switch (props.error?.statusCode) {
    case 404: return 'Запрошенная страница не существует. Возможно, вы ошиблись в адресе или страница была удалена.'
    case 403: return 'У вас нет прав для просмотра этой страницы.'
    case 500: return 'На сервере произошла ошибка. Мы уже знаем об этом и работаем над исправлением.'
    default:  return props.error?.statusMessage ?? 'Произошла непредвиденная ошибка.'
  }
})

function handleError() {
  clearError({ redirect: '/' })
}
</script>

<style scoped>
.error-code {
  font-size: 120px;
  font-weight: 900;
  line-height: 1;
  color: transparent;
  background: linear-gradient(135deg, #1E3A8A 0%, #3b82f6 50%, #F59E0B 100%);
  -webkit-background-clip: text;
  background-clip: text;
  display: block;
  position: relative;
  z-index: 1;
}
.error-code-glow {
  position: absolute;
  inset: 20px;
  background: radial-gradient(ellipse at center, rgba(245, 158, 11, 0.12) 0%, transparent 70%);
  border-radius: 50%;
  z-index: 0;
  filter: blur(20px);
}

@media (max-width: 640px) {
  .error-code { font-size: 80px; }
}
</style>
