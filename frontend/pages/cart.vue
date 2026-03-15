<template>
  <div>
    <h1 class="text-2xl font-bold text-jupiter-blue mb-6">Корзина</h1>
    <div v-if="items.length === 0" class="bg-white rounded-lg p-8 text-center text-jupiter-gray">
      Корзина пуста. <NuxtLink to="/catalog" class="text-jupiter-orange hover:underline">Перейти в каталог</NuxtLink>
    </div>
    <template v-else>
      <ul class="space-y-4 mb-6">
        <li
          v-for="it in items"
          :key="it.productId"
          class="bg-white rounded-lg p-4 border border-jupiter-light flex flex-wrap items-center justify-between gap-4"
        >
          <span class="font-medium text-jupiter-gray">ID: {{ it.productId }}</span>
          <span class="text-jupiter-orange font-bold">{{ formatPrice(it.price) }} × {{ it.quantity }}</span>
          <div class="flex items-center gap-2">
            <button
              type="button"
              class="w-8 h-8 rounded border border-jupiter-light hover:bg-jupiter-light"
              @click="setQty(it.productId, it.quantity - 1)"
            >−</button>
            <span class="w-8 text-center">{{ it.quantity }}</span>
            <button
              type="button"
              class="w-8 h-8 rounded border border-jupiter-light hover:bg-jupiter-light"
              @click="setQty(it.productId, it.quantity + 1)"
            >+</button>
            <button
              type="button"
              class="text-red-600 text-sm ml-2"
              @click="removeItem(it.productId)"
            >
              Удалить
            </button>
          </div>
        </li>
      </ul>
      <p class="text-xl font-bold text-jupiter-blue">Итого: {{ formatPrice(totalAmount) }}</p>
      <NuxtLink
        to="/checkout"
        class="inline-block mt-4 px-6 py-3 bg-jupiter-orange text-white rounded-lg font-medium hover:bg-amber-600"
      >
        Оформить заказ
      </NuxtLink>
    </template>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Корзина — Юпитер' })

const { items, totalAmount, setQuantity, removeItem } = useCart()

function formatPrice(n: number) {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(n)
}

function setQty(productId: string, q: number) {
  setQuantity(productId, Math.max(0, q))
}
</script>
