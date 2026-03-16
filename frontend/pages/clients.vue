<template>
  <div class="grid grid-cols-1 lg:grid-cols-[240px,minmax(0,1fr)] gap-8">
    <nav class="bg-white rounded-lg shadow border border-jupiter-light p-4 sticky top-24 self-start">
      <ul class="space-y-2 text-sm text-jupiter-gray">
        <li><a href="#payment" class="hover:text-jupiter-orange">Оплата</a></li>
        <li><a href="#delivery" class="hover:text-jupiter-orange">Доставка и разгрузка</a></li>
        <li><a href="#guarantee" class="hover:text-jupiter-orange">Гарантия и возврат</a></li>
        <li><a href="#return-restrictions" class="hover:text-jupiter-orange">Ограничения по возврату</a></li>
      </ul>
    </nav>
    <div class="space-y-10">
      <section id="payment" class="bg-white rounded-lg shadow border border-jupiter-light p-6 space-y-3">
        <div class="flex items-center gap-3">
          <svg class="w-7 h-7 text-jupiter-orange" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.6" />
            <path d="M3 10h18" stroke="currentColor" stroke-width="1.6" />
          </svg>
          <h2 class="text-xl font-bold text-jupiter-blue">Оплата</h2>
        </div>
        <p class="text-jupiter-gray text-sm">
          Мы принимаем оплату по безналичному расчёту для юридических лиц и банковские карты для физических лиц.
          После оформления заказа менеджер выставит счёт или отправит ссылку на оплату.
        </p>
        <p class="text-jupiter-gray text-sm">
          При крупных заказах возможна предоплата от 30% и постоплата по факту поставки. Условия согласуются индивидуально.
        </p>
      </section>

      <section id="delivery" class="bg-white rounded-lg shadow border border-jupiter-light p-6 space-y-3">
        <div class="flex items-center gap-3">
          <svg class="w-7 h-7 text-jupiter-orange" viewBox="0 0 24 24" fill="none">
            <path
              d="M3 7h10v10H3zM13 9h4l4 4v4h-8z"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linejoin="round"
            />
            <circle cx="7" cy="17" r="1.4" stroke="currentColor" stroke-width="1.6" />
            <circle cx="17" cy="17" r="1.4" stroke="currentColor" stroke-width="1.6" />
          </svg>
          <h2 class="text-xl font-bold text-jupiter-blue">Доставка и разгрузка</h2>
        </div>
        <p class="text-jupiter-gray text-sm">
          Доставляем заказы по Пензе и области собственным транспортом и через партнёрские службы. Стоимость зависит
          от веса, объёма и расстояния до объекта.
        </p>
        <p class="text-jupiter-gray text-sm">
          Разгрузка в цену доставки не входит, но вы можете заказать услуги грузчиков дополнительно. При самовывозе
          мы помогаем с погрузкой на складской рампе.
        </p>
      </section>

      <section id="guarantee" class="bg-white rounded-lg shadow border border-jupiter-light p-6 space-y-3">
        <div class="flex items-center gap-3">
          <svg class="w-7 h-7 text-jupiter-orange" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 3 5 6v6c0 4.2 2.9 7.1 7 8 4.1-.9 7-3.8 7-8V6l-7-3z"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linejoin="round"
            />
            <path
              d="m9.5 12 1.7 1.7L15 10"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <h2 class="text-xl font-bold text-jupiter-blue">Гарантия и возврат</h2>
        </div>
        <p class="text-jupiter-gray text-sm">
          На большинство материалов действует гарантия производителя. Сохраняйте документы на покупку и упаковку до
          окончания монтажных работ.
        </p>
        <p class="text-jupiter-gray text-sm">
          Если вы обнаружили брак, свяжитесь с нами — мы организуем замену или возврат денежных средств после проверки
          партии.
        </p>
      </section>

      <section id="return-restrictions" class="bg-white rounded-lg shadow border border-jupiter-light p-6 space-y-3">
        <div class="flex items-center gap-3">
          <svg class="w-7 h-7 text-jupiter-orange" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6" />
            <path d="M9 9l6 6M15 9l-6 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
          </svg>
          <h2 class="text-xl font-bold text-jupiter-blue">Ограничения по возврату</h2>
        </div>
        <p class="text-jupiter-gray text-sm">
          К возврату не принимаются материалы с явными следами монтажа, раскроя, загрязнения или повреждения упаковки,
          а также товары, поставленные под индивидуальный заказ.
        </p>
        <p class="text-jupiter-gray text-sm">
          Подробные условия возврата и обмена вы всегда можете уточнить у менеджера до оформления заказа.
        </p>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Клиентам — Юпитер' })
</script>

