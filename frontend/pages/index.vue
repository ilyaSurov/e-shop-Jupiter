<template>
  <div>
    <AppSlider />
    <section class="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
      <div class="bg-white rounded-lg p-6 shadow border border-jupiter-light">
        <h2 class="text-xl font-bold text-jupiter-blue mb-2">Для клиентов</h2>
        <p class="text-jupiter-gray">
          Доставка по региону, гарантия качества, консультации по подбору материалов.
        </p>
        <NuxtLink to="/catalog" class="text-jupiter-orange font-medium mt-2 inline-block hover:underline">
          Перейти в каталог →
        </NuxtLink>
      </div>
      <div class="bg-white rounded-lg p-6 shadow border border-jupiter-light">
        <h2 class="text-xl font-bold text-jupiter-blue mb-2">О нас</h2>
        <p class="text-jupiter-gray">
          «Юпитер» — интернет-магазин строительных материалов. Работаем с профессионалами и частными клиентами.
        </p>
      </div>
    </section>
    <section id="contacts" class="mt-10 bg-white rounded-lg p-6 shadow border border-jupiter-light">
      <h2 class="text-xl font-bold text-jupiter-blue mb-2">Контакты</h2>
      <p class="text-jupiter-gray">Сайт: jupiter-shop58.ru. Телефон и адрес — в футере сайта.</p>
    </section>
    <section class="mt-10 bg-white rounded-lg p-6 shadow border border-jupiter-light">
      <h2 class="text-xl font-bold text-jupiter-blue mb-2">FAQ</h2>
      <ul class="space-y-2 text-jupiter-gray text-sm">
        <li><strong>Как оформить заказ?</strong> Добавьте товары в корзину, нажмите «Оформить заказ» и заполните данные.</li>
        <li><strong>Есть ли доставка?</strong> Да, по региону. Подробности уточняйте при заказе.</li>
      </ul>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Юпитер — строительные материалы',
  meta: [
    { name: 'description', content: 'Интернет-магазин строительных материалов Юпитер. Каталог, доставка, контакты.' },
  ],
})
</script>
