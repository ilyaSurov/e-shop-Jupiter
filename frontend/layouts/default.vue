<template>
  <div class="min-h-screen flex flex-col bg-jupiter-light/30">
    <AppHeader />
    <main class="flex-1 container mx-auto px-4 py-6">
      <slot />
    </main>
    <!-- <FeedbackForm /> -->
    <FeedbackWidget />
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
onMounted(() => {
  const auth = useAuth()
  const cart = useCart()
  auth.initFromStorage()
  cart.initFromStorage()
})
</script>
