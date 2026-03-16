<template>
  <div class="grid grid-cols-1 lg:grid-cols-[240px,minmax(0,1fr)] gap-8">
    <nav class="bg-white rounded-lg shadow border border-jupiter-light p-4 sticky top-24 self-start">
      <ul class="space-y-2 text-sm text-jupiter-gray">
        <li>
          <a
            href="#payment"
            class="hover:text-jupiter-orange"
            :class="activeSection === 'payment' ? 'text-jupiter-orange font-semibold' : ''"
            @click.prevent="navigateTo('payment')"
          >
            Оплата
          </a>
        </li>
        <li>
          <a
            href="#delivery"
            class="hover:text-jupiter-orange"
            :class="activeSection === 'delivery' ? 'text-jupiter-orange font-semibold' : ''"
            @click.prevent="navigateTo('delivery')"
          >
            Доставка и разгрузка
          </a>
        </li>
        <li>
          <a
            href="#guarantee"
            class="hover:text-jupiter-orange"
            :class="activeSection === 'guarantee' ? 'text-jupiter-orange font-semibold' : ''"
            @click.prevent="navigateTo('guarantee')"
          >
            Гарантия и возврат
          </a>
        </li>
        <li>
          <a
            href="#return-restrictions"
            class="hover:text-jupiter-orange"
            :class="activeSection === 'return-restrictions' ? 'text-jupiter-orange font-semibold' : ''"
            @click.prevent="navigateTo('return-restrictions')"
          >
            Ограничения по возврату
          </a>
        </li>
      </ul>
    </nav>
    <main class="space-y-10">
      <section
        id="payment"
        v-show="activeSection === 'payment'"
        class="bg-white rounded-lg shadow border border-jupiter-light p-6 space-y-3"
      >
        <div class="flex items-center gap-3">
          <svg class="w-7 h-7 text-jupiter-orange" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.6" />
            <path d="M3 10h18" stroke="currentColor" stroke-width="1.6" />
          </svg>
          <h2 class="text-xl font-bold text-jupiter-blue">Оплата</h2>
        </div>
        <p class="text">
          Мы принимаем оплату по безналичному расчёту для юридических лиц и оплату банковскими картами для физических лиц.
          При оформлении заказа менеджер подтвердит итоговую стоимость и наличие.
        </p>
        <p class="text">
          Для организаций доступна оплата по счёту с закрывающими документами. Реквизиты и контактное лицо можно указать в комментарии к заказу.
        </p>
        <p class="text">
          Если вы оплачиваете картой, используйте только защищённые каналы связи и проверяйте адрес сайта перед вводом данных.
          Мы не запрашиваем коды из SMS и не просим «перевести на карту».
        </p>
        <p class="text">
          Срок оплаты по счёту обычно составляет 1–3 рабочих дня. Если товар нужен срочно, сообщите менеджеру — мы подберём оптимальный вариант.
        </p>
        <p class="text">
          При крупном заказе возможны условия с предоплатой от 30% и постоплатой по факту поставки. Порядок фиксируется в согласовании.
        </p>
        <p class="text">
          Цена на сайте может отличаться от итоговой из-за изменения поставки и остатков. Мы всегда согласуем замену или пересчёт до оплаты.
        </p>
        <p class="text">
          При самовывозе вы можете оплатить заранее и забрать заказ в удобное время в рамках графика работы склада.
        </p>
        <p class="text">
          Для постоянных клиентов доступна накопительная скидка и приоритетная сборка заказа. Уточните условия у менеджера.
        </p>
        <p class="text">
          Если возникли вопросы по платежу, напишите в поддержку — мы подскажем статус и пришлём подтверждение.
        </p>
      </section>

      <section
        id="delivery"
        v-show="activeSection === 'delivery'"
        class="bg-white rounded-lg shadow border border-jupiter-light p-6 space-y-3"
      >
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
        <p class="text">
          Доставляем заказы по Пензе и области собственным транспортом и через партнёрские службы. Стоимость зависит от веса,
          объёма и расстояния до объекта.
        </p>
        <p class="text">
          Время доставки согласуется при подтверждении заказа. Если вам важно попасть «в окно», укажите предпочтительный интервал.
        </p>
        <p class="text">
          Для крупных партий возможна доставка несколькими рейсами. Мы заранее предупредим, если потребуется разделение.
        </p>
        <p class="text">
          Разгрузка в стоимость доставки не входит. По запросу организуем грузчиков, подъём на этаж и аккуратный занос материалов.
        </p>
        <p class="text">
          Перед приездом водитель связывается с вами по телефону. Просьба обеспечить подъезд и место для выгрузки.
        </p>
        <p class="text">
          На стройплощадках важно назначить ответственного за приёмку и подготовить документы. Это ускорит передачу заказа.
        </p>
        <p class="text">
          Если во время выгрузки вы обнаружили повреждения, зафиксируйте их на месте и сообщите менеджеру. Мы поможем решить вопрос.
        </p>
        <p class="text">
          Зоны доставки и условия по удалённым направлениям уточняются индивидуально. Мы подберём маршрут и транспорт под ваш заказ.
        </p>
        <p class="text">
          Самовывоз доступен в рабочие часы склада. Мы помогаем с погрузкой на рампе и проверкой комплектации.
        </p>
      </section>

      <section
        id="guarantee"
        v-show="activeSection === 'guarantee'"
        class="bg-white rounded-lg shadow border border-jupiter-light p-6 space-y-3"
      >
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
        <p class="text">
          На большинство материалов действует гарантия производителя. Условия и сроки отличаются в зависимости от категории товара.
        </p>
        <p class="text">
          Сохраняйте чек, накладную и упаковку до окончания монтажных работ. Это помогает быстро подтвердить происхождение товара.
        </p>
        <p class="text">
          При обнаружении брака важно прекратить использование товара и связаться с нами. Мы подскажем, как оформить обращение.
        </p>
        <p class="text">
          Обычно требуется фото/видео дефекта и номер партии (указан на упаковке). После проверки оформляется обмен или возврат.
        </p>
        <p class="text">
          Возврат товара надлежащего качества возможен при сохранении товарного вида и комплектации. Сроки возврата зависят от категории.
        </p>
        <p class="text">
          Если товар был куплен «впрок», рекомендуем заранее уточнить условия хранения — некоторые материалы чувствительны к температуре и влаге.
        </p>
        <p class="text">
          Мы стараемся решать вопросы без лишней бюрократии: предложим замену, аналог или возврат денежных средств, если это возможно.
        </p>
        <p class="text">
          Для юридических лиц возврат оформляется по документам. Менеджер поможет корректно подготовить пакет.
        </p>
        <p class="text">
          Если нужна консультация по применению материала, мы подскажем рекомендации производителя и типовые ошибки монтажа.
        </p>
      </section>

      <section
        id="return-restrictions"
        v-show="activeSection === 'return-restrictions'"
        class="bg-white rounded-lg shadow border border-jupiter-light p-6 space-y-3"
      >
        <div class="flex items-center gap-3">
          <svg class="w-7 h-7 text-jupiter-orange" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2 3 7v10l9 5 9-5V7l-9-5Z"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linejoin="round"
            />
            <path d="M12 8v5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
            <circle cx="12" cy="16.5" r="1" fill="currentColor" />
          </svg>
          <h2 class="text-xl font-bold text-jupiter-blue">Ограничения по возврату</h2>
        </div>
        <p class="text">
          К возврату не принимаются материалы с явными следами монтажа, раскроя, загрязнения, а также с повреждённой упаковкой,
          если это влияет на товарный вид и возможность дальнейшей продажи.
        </p>
        <p class="text">
          Индивидуальные заказы (нестандартные партии, раскрой под размер, специальные оттенки) обычно не подлежат возврату.
          Условия согласуются до оплаты.
        </p>
        <p class="text">
          Сыпучие материалы и смеси принимаются только при целой заводской упаковке. Если мешок вскрыт — вернуть его, как правило, нельзя.
        </p>
        <p class="text">
          Лакокрасочные материалы и герметики чувствительны к хранению. Мы проверяем целостность тары и срок годности при возврате.
        </p>
        <p class="text">
          Товары, входящие в комплект, возвращаются только комплектом. Отдельные элементы могут не приниматься.
        </p>
        <p class="text">
          Срок возврата и способ доставки возвращаемого товара обсуждаются с менеджером. Иногда проще заменить позицию на аналог.
        </p>
        <p class="text">
          Чтобы избежать лишних расходов, рекомендуем заранее сверять количество по проекту и уточнять нормы расхода у производителя.
        </p>
        <p class="text">
          Если вы сомневаетесь, что товар подойдёт, возьмите пробную партию — мы поможем подобрать совместимые материалы.
        </p>
        <p class="text">
          Подробные условия возврата и обмена вы всегда можете уточнить до оформления заказа — мы заранее подсветим ограничения.
        </p>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Клиентам — Юпитер' })

type SectionId = 'payment' | 'delivery' | 'guarantee' | 'return-restrictions'

const activeSection = ref<SectionId>('payment')

function normalizeSection(v: string): SectionId {
  const allowed: SectionId[] = ['payment', 'delivery', 'guarantee', 'return-restrictions']
  return (allowed.includes(v as SectionId) ? (v as SectionId) : 'payment')
}

function navigateTo(id: SectionId) {
  if (import.meta.client) {
    window.location.hash = `#${id}`
    activeSection.value = id
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }
}

onMounted(() => {
  const hash = (window.location.hash || '').replace('#', '')
  activeSection.value = normalizeSection(hash)
})

watch(
  () => (import.meta.client ? window.location.hash : ''),
  () => {
    if (!import.meta.client) return
    const hash = (window.location.hash || '').replace('#', '')
    activeSection.value = normalizeSection(hash)
  },
)
</script>

<style scoped>
.text {
  color: #6b7280;
  font-size: 0.875rem;
  line-height: 1.6;
  text-indent: 0.75rem;
}
</style>

