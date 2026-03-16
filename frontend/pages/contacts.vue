<template>
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
    <section class="space-y-4">
      <h1 class="text-2xl font-bold text-jupiter-blue">Контакты</h1>
      <p class="text-jupiter-gray">
        Свяжитесь с нами удобным для вас способом. Мы ответим на вопросы по наличию, стоимости и доставке материалов.
      </p>
      <div class="bg-white rounded-lg shadow border border-jupiter-light p-4 space-y-2 text-sm text-jupiter-gray">
        <p><strong>Email:</strong> shop@example.com</p>
        <p><strong>Телефон:</strong> +7 (8412) 123-45-67</p>
        <p><strong>Адрес:</strong> г. Пенза, ул. Примерная, д. 1, оф. 100</p>
        <p><strong>Режим работы:</strong> Пн–Пт 9:00–18:00, Сб–Вс 10:00–16:00</p>
      </div>
    </section>
    <section class="bg-white rounded-lg shadow border border-jupiter-light overflow-hidden">
      <iframe
        src="https://yandex.ru/map-widget/v1/?um=constructor%3A9b2c3f4b7a3e4c8d9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2&amp;source=constructor"
        width="100%"
        height="400"
        frameborder="0"
        allowfullscreen
      ></iframe>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Контакты — Юпитер' })
</script>

