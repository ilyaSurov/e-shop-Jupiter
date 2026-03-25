<template>
  <footer class="bg-jupiter-gray text-white mt-auto">
    <div class="container mx-auto px-4 py-8 space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 class="font-bold text-jupiter-orange mb-2">Юпитер</h3>
          <p class="text-sm text-jupiter-light">
            Строительные материалы для профессионалов и частных клиентов.
          </p>
          <!-- Social links -->
          <div v-if="hasSocials" class="flex gap-3 mt-3">
            <a
              v-if="contacts.telegram"
              :href="`https://t.me/${contacts.telegram.replace('@', '')}`"
              target="_blank"
              rel="noopener"
              class="text-jupiter-light hover:text-white transition-colors"
              aria-label="Telegram"
            >
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
            </a>
            <a
              v-if="contacts.vk"
              :href="contacts.vk.startsWith('http') ? contacts.vk : `https://vk.com/${contacts.vk}`"
              target="_blank"
              rel="noopener"
              class="text-jupiter-light hover:text-white transition-colors"
              aria-label="ВКонтакте"
            >
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.391 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.862-.523-2.049-1.727-1.033-1.01-1.49-1.135-1.744-1.135-.356 0-.458.102-.458.593v1.575c0 .424-.135.678-1.253.678-1.846 0-3.896-1.118-5.335-3.202C4.624 10.857 4.03 8.57 4.03 8.096c0-.254.102-.491.593-.491h1.744c.44 0 .61.203.78.677.863 2.49 2.303 4.675 2.896 4.675.22 0 .322-.102.322-.66V9.721c-.068-1.186-.695-1.287-.695-1.71 0-.203.17-.407.44-.407h2.744c.373 0 .508.203.508.643v3.473c0 .372.17.508.271.508.22 0 .407-.136.813-.542 1.253-1.406 2.151-3.574 2.151-3.574.119-.254.322-.491.762-.491h1.744c.525 0 .643.27.525.643-.22 1.017-2.354 4.031-2.354 4.031-.186.305-.254.44 0 .78.186.254.796.779 1.203 1.253.745.847 1.32 1.558 1.473 2.049.17.474-.085.712-.576.712z"/>
              </svg>
            </a>
            <a
              v-if="contacts.instagram"
              :href="contacts.instagram.startsWith('http') ? contacts.instagram : `https://instagram.com/${contacts.instagram}`"
              target="_blank"
              rel="noopener"
              class="text-jupiter-light hover:text-white transition-colors"
              aria-label="Instagram"
            >
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
              </svg>
            </a>
          </div>
        </div>
        <div>
          <h3 class="font-bold text-jupiter-orange mb-2">Сервисы</h3>
          <ul class="text-sm space-y-1 text-jupiter-light">
            <li><NuxtLink to="/catalog" class="hover:text-white">Каталог</NuxtLink></li>
            <li><NuxtLink to="/contacts" class="hover:text-white">Контакты</NuxtLink></li>
            <li><NuxtLink to="/clients" class="hover:text-white">Клиентам</NuxtLink></li>
            <li><NuxtLink to="/about" class="hover:text-white">О компании</NuxtLink></li>
          </ul>
        </div>
        <div>
          <h3 class="font-bold text-jupiter-orange mb-2">Юридическое</h3>
          <ul class="text-sm space-y-1 text-jupiter-light">
            <li><NuxtLink to="/privacy-policy" class="hover:text-white">Политика конфиденциальности</NuxtLink></li>
            <li><NuxtLink to="/offerta" class="hover:text-white">Публичная оферта</NuxtLink></li>
            <li><NuxtLink to="/feedback" class="hover:text-white">Обратная связь</NuxtLink></li>
            <li><NuxtLink to="/faq" class="hover:text-white">Часто задаваемые вопросы</NuxtLink></li>
          </ul>
        </div>
        <div>
          <h3 class="font-bold text-jupiter-orange mb-2">Контакты</h3>
          <ul class="text-sm space-y-2 text-jupiter-light">
            <li v-if="contacts.phone" class="flex items-start gap-2">
              <svg class="w-4 h-4 mt-0.5 flex-shrink-0 text-jupiter-orange" viewBox="0 0 24 24" fill="none">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" fill="currentColor"/>
              </svg>
              <span>{{ contacts.phone }}</span>
            </li>
            <li v-if="contacts.phone2" class="flex items-start gap-2">
              <svg class="w-4 h-4 mt-0.5 flex-shrink-0 text-jupiter-orange" viewBox="0 0 24 24" fill="none">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" fill="currentColor"/>
              </svg>
              <span>{{ contacts.phone2 }}</span>
            </li>
            <li v-if="contacts.email" class="flex items-start gap-2">
              <svg class="w-4 h-4 mt-0.5 flex-shrink-0 text-jupiter-orange" viewBox="0 0 24 24" fill="none">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="currentColor"/>
              </svg>
              <span>{{ contacts.email }}</span>
            </li>
            <li v-if="contacts.address" class="flex items-start gap-2">
              <svg class="w-4 h-4 mt-0.5 flex-shrink-0 text-jupiter-orange" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor"/>
              </svg>
              <span>{{ contacts.address }}</span>
            </li>
            <li v-if="contacts.workingHours" class="flex items-start gap-2">
              <svg class="w-4 h-4 mt-0.5 flex-shrink-0 text-jupiter-orange" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm.5 5v5.25l4.5 2.67-.75 1.23L11 13V7h1.5z" fill="currentColor"/>
              </svg>
              <span>{{ contacts.workingHours }}</span>
            </li>
          </ul>
        </div>
      </div>
      <div class="border-t border-jupiter-light/30 pt-4 text-sm text-jupiter-light flex flex-col md:flex-row items-center justify-between gap-2">
        <p>© {{ new Date().getFullYear() }} Юпитер. Строительные материалы.</p>
        <p v-if="contacts.phone || contacts.address">
          <span v-if="contacts.phone">Телефон: {{ contacts.phone }}</span>
          <span v-if="contacts.phone && contacts.address"> · </span>
          <span v-if="contacts.address">{{ contacts.address }}</span>
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const { contacts, loadContacts } = useSettings()

const hasSocials = computed(() =>
  !!(contacts.value.telegram || contacts.value.vk || contacts.value.instagram),
)

onMounted(() => {
  loadContacts()
})
</script>
