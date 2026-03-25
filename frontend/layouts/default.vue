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
onMounted(async () => {
  const auth = useAuth()
  const cart = useCart()
  const wishlist = useWishlist()

  auth.initFromStorage()
  cart.initFromStorage()
  wishlist.initGuestFromStorage()

  if (auth.isLoggedIn.value) {
    // Validate the stored token first — clears it if expired/invalid
    const validUser = await auth.fetchUser()
    if (validUser) {
      await wishlist.loadWishlist()
    }
  }
})
</script>
