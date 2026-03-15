<template>
  <footer class="bg-jupiter-gray text-white mt-auto">
    <div class="container mx-auto px-4 py-8">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 class="font-bold text-jupiter-orange mb-2">Юпитер</h3>
          <p class="text-sm text-jupiter-light">
            Строительные материалы для профессионалов и частных клиентов.
          </p>
        </div>
        <div>
          <h3 class="font-bold text-jupiter-orange mb-2">Клиенту</h3>
          <ul class="text-sm space-y-1 text-jupiter-light">
            <li><NuxtLink to="/catalog" class="hover:text-white">Каталог</NuxtLink></li>
            <li><a href="#delivery" class="hover:text-white">Доставка</a></li>
            <li><a href="#contacts" class="hover:text-white">Контакты</a></li>
          </ul>
        </div>
        <div>
          <h3 class="font-bold text-jupiter-orange mb-2">Контакты</h3>
          <p class="text-sm text-jupiter-light">
            jupiter-shop58.ru<br />
            Пример: +7 (XXX) XXX-XX-XX
          </p>
        </div>
      </div>
      <div class="border-t border-jupiter-light/30 mt-6 pt-4 text-center text-sm text-jupiter-light">
        © {{ new Date().getFullYear() }} Юпитер. Строительные материалы.
      </div>
    </div>
  </footer>
</template>
