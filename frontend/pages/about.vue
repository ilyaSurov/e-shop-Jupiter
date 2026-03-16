<template>
  <div class="space-y-10">
    <h1 class="text-2xl font-bold text-jupiter-blue">О компании «Юпитер»</h1>

    <section class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
      <div class="space-y-3">
        <h2 class="text-xl font-semibold text-jupiter-blue">История и команда</h2>
        <p class="text-sm text-jupiter-gray">
          Мы начали с небольшого склада строительных материалов и нескольких постоянных клиентов. Сегодня «Юпитер» —
          это интернет-магазин с продуманной логистикой, собственным складом и командой менеджеров, которые помогают
          подобрать решения как для частного ремонта, так и для крупных объектов.
        </p>
        <p class="text-sm text-jupiter-gray">
          Мы ценим честность в ценообразовании, открыто объясняем условия поставки и всегда готовы предложить
          альтернативы в случае отсутствия нужной позиции.
        </p>
      </div>
      <div>
        <img src="/images/about-1.png" alt="Склад компании Юпитер" class="w-full rounded-xl shadow-lg" />
      </div>
    </section>

    <section class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center lg:flex-row-reverse">
      <div class="space-y-3">
        <h2 class="text-xl font-semibold text-jupiter-blue">Миссия и ценности</h2>
        <p class="text-sm text-jupiter-gray">
          Наша цель — сделать закупку строительных материалов простой и предсказуемой. Мы собираем на одной площадке
          популярные бренды, поддерживаем актуальные остатки и предлагаем удобную доставку.
        </p>
        <p class="text-sm text-jupiter-gray">
          Мы развиваем сервис: внедряем личный кабинет, историю заказов, сохранение избранного, чтобы вы могли быстро
          повторять удачные комплектации и экономить время на заказ.
        </p>
      </div>
      <div>
        <img src="/images/about-2.png" alt="Команда компании Юпитер" class="w-full rounded-xl shadow-lg" />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'О компании — Юпитер' })
</script>

