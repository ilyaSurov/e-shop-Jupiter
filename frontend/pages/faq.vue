<template>
  <div class="space-y-10">
    <div class="text-center space-y-3">
      <h1 class="text-3xl font-bold text-jupiter-blue">Часто задаваемые вопросы</h1>
      <p class="text-sm text-jupiter-gray max-w-xl mx-auto">
        Здесь собраны ответы на наиболее популярные вопросы наших покупателей. Если вы не нашли нужного ответа — свяжитесь с нами через раздел «Обратная связь».
      </p>
    </div>

    <div class="max-w-3xl mx-auto space-y-3">
      <div
        v-for="(item, index) in faqs"
        :key="index"
        class="faq-item rounded-xl border overflow-hidden"
        :class="openIndex === index ? 'border-jupiter-orange shadow-md' : 'border-gray-200 shadow-sm'"
      >
        <button
          class="w-full flex items-center justify-between px-6 py-4 text-left transition-colors duration-200 focus:outline-none"
          :class="openIndex === index ? 'bg-jupiter-orange/10' : 'bg-white hover:bg-gray-50'"
          @click="toggle(index)"
        >
          <span class="font-semibold text-jupiter-blue pr-4 text-sm md:text-base leading-snug">
            {{ item.question }}
          </span>
          <span
            class="faq-icon flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300"
            :class="openIndex === index ? 'bg-jupiter-orange text-white rotate-45' : 'bg-gray-100 text-jupiter-gray'"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
            </svg>
          </span>
        </button>

        <div
          class="faq-body overflow-hidden transition-all duration-400 ease-in-out"
          :style="openIndex === index ? { maxHeight: maxHeights[index] + 'px', opacity: 1 } : { maxHeight: '0px', opacity: 0 }"
        >
          <div :ref="el => setBodyRef(el, index)" class="px-6 pb-5 pt-2 bg-white">
            <p class="text-sm text-jupiter-gray leading-relaxed">{{ item.answer }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-3xl mx-auto rounded-xl bg-jupiter-blue/5 border border-jupiter-blue/20 px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
      <div class="flex-shrink-0 w-10 h-10 rounded-full bg-jupiter-blue/10 flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-jupiter-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <div class="space-y-1">
        <p class="text-sm font-semibold text-jupiter-blue">Не нашли ответ на свой вопрос?</p>
        <p class="text-sm text-jupiter-gray">Напишите нам — мы ответим в течение рабочего дня.</p>
      </div>
      <NuxtLink
        to="/feedback"
        class="sm:ml-auto flex-shrink-0 inline-block bg-jupiter-orange text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-amber-500 transition-colors duration-200"
      >
        Написать нам
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Часто задаваемые вопросы — Юпитер' })

const faqs = [
  {
    question: 'Как оформить заказ на сайте?',
    answer: 'Добавьте нужные товары в корзину, перейдите в раздел «Корзина» и нажмите «Оформить заказ». Заполните форму с контактными данными и адресом доставки, выберите удобный способ оплаты и подтвердите заказ. После этого вы получите письмо с подтверждением на указанный e-mail.'
  },
  {
    question: 'Какие способы оплаты доступны?',
    answer: 'Мы принимаем оплату банковскими картами (Visa, Mastercard, МИР) через защищённый платёжный шлюз, а также по безналичному расчёту для юридических лиц. Возможна оплата наличными курьеру при получении заказа.'
  },
  {
    question: 'Какие сроки доставки?',
    answer: 'Доставка по городу осуществляется в течение 1–2 рабочих дней с момента подтверждения заказа. Доставка в другие регионы занимает 3–7 рабочих дней в зависимости от удалённости. Крупногабаритные товары (листовые материалы, трубы) доставляются согласно отдельному графику — менеджер уточняет время при подтверждении заказа.'
  },
  {
    question: 'Как рассчитывается стоимость доставки?',
    answer: 'Доставка рассчитывается исходя из веса, объёма товара и адреса доставки. При заказе на сумму от 10 000 ₽ доставка по городу бесплатна. Точную стоимость вы увидите на этапе оформления заказа, до его подтверждения.'
  },
  {
    question: 'Могу ли я забрать заказ самовывозом?',
    answer: 'Да, самовывоз доступен со склада по адресу: Пенза, ул. Примерная, д. 1. Склад работает в будни с 8:00 до 18:00, в субботу с 9:00 до 14:00. После оформления заказа менеджер свяжется с вами для согласования времени получения.'
  },
  {
    question: 'Можно ли вернуть или обменять товар?',
    answer: 'Товар надлежащего качества можно вернуть в течение 14 дней с момента получения, при условии сохранения товарного вида, упаковки и наличия чека. Товары, отрезанные по размеру (например, погонаж, кабель), и смеси, приготовленные по индивидуальному заказу, возврату не подлежат. При обнаружении брака — замена или возврат осуществляется за наш счёт.'
  },
  {
    question: 'Как узнать наличие товара на складе?',
    answer: 'Актуальные остатки отображаются на странице каждого товара в режиме реального времени. Если товар отмечен как «Под заказ» — уточните сроки у менеджера через форму обратной связи или по телефону. Мы стараемся поддерживать актуальность остатков и обновляем их ежедневно.'
  },
  {
    question: 'Предоставляете ли вы документы для юридических лиц?',
    answer: 'Да, мы работаем с юридическими лицами и ИП. По каждому заказу предоставляем полный пакет документов: счёт, товарную накладную, счёт-фактуру (при необходимости). Для заключения договора поставки свяжитесь с нами по телефону или e-mail — наш менеджер подготовит индивидуальные условия.'
  },
  {
    question: 'Есть ли скидки для постоянных покупателей или оптовиков?',
    answer: 'Для постоянных покупателей действует накопительная система лояльности: с каждой покупки начисляются баллы, которые можно потратить на следующие заказы. Для оптовых клиентов предусмотрены специальные прайс-листы и индивидуальные условия — обратитесь к нашему менеджеру для получения подробной информации.'
  },
  {
    question: 'Как связаться с поддержкой, если возникла проблема с заказом?',
    answer: 'Вы можете позвонить нам по телефону +7 (8412) 123-45-67 (будни с 9:00 до 18:00), написать через форму обратной связи на сайте или отправить e-mail. Мы стараемся отвечать на все обращения в течение 2 часов в рабочее время.'
  }
]

const openIndex = ref<number | null>(null)
const bodyRefs = ref<(HTMLElement | null)[]>([])
const maxHeights = ref<number[]>(faqs.map(() => 0))

function setBodyRef(el: unknown, index: number) {
  if (el instanceof HTMLElement) {
    bodyRefs.value[index] = el
  }
}

function toggle(index: number) {
  if (openIndex.value === index) {
    openIndex.value = null
  } else {
    if (bodyRefs.value[index]) {
      maxHeights.value[index] = bodyRefs.value[index]!.scrollHeight
    }
    openIndex.value = index
  }
}
</script>

<style scoped>
.faq-body {
  transition: max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.25s ease;
}

.faq-icon {
  transform-origin: center;
}

.faq-item {
  transition: box-shadow 0.2s ease, border-color 0.2s ease;
}
</style>
