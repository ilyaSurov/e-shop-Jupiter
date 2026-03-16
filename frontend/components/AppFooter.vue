<template>
  <footer class="bg-jupiter-gray text-white mt-auto">
    <div class="container mx-auto px-4 py-8 space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 class="font-bold text-jupiter-orange mb-2">Юпитер</h3>
          <p class="text-sm text-jupiter-light">
            Строительные материалы для профессионалов и частных клиентов.
          </p>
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
          </ul>
        </div>
      </div>
      <div class="border-t border-jupiter-light/30 pt-4 text-sm text-jupiter-light flex flex-col md:flex-row items-center justify-between gap-2">
        <p>© {{ new Date().getFullYear() }} Юпитер. Строительные материалы.</p>
        <p>Телефон: +7 (8412) 123-45-67 · Пенза, ул. Примерная, д. 1</p>
      </div>
    </div>
  </footer>
</template>
