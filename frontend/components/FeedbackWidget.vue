<template>
  <button
    class="feedback-fab"
    type="button"
    aria-label="Обратная связь"
    @click="goFeedback"
  >
    <svg viewBox="0 0 24 24" class="phone-icon" fill="none">
      <path
        d="M7.2 3.8 9.6 3c.6-.2 1.2.1 1.4.7l1 3c.2.6-.1 1.2-.6 1.5l-1.5.8c.8 1.7 2 3.2 3.5 4.4l.9-1.4c.3-.5 1-.7 1.5-.5l2.9 1c.6.2.9.8.7 1.4l-.8 2.4c-.2.6-.7 1-1.3 1.1-7 .8-12.7-4.9-11.9-11.9.1-.6.5-1.1 1.1-1.3Z"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  </button>
</template>

<script setup lang="ts">
const router = useRouter()

function goFeedback() {
  router.push('/feedback')
}
</script>

<style scoped>
.feedback-fab {
  position: fixed;
  bottom: 16px;
  right: 16px;
  width: 56px;
  height: 56px;
  background: #1e3a8a;
  color: #fff;
  border-radius: 9999px;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  animation: pulse 2s infinite;
  z-index: 60;
}

.feedback-fab:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.22);
  animation: none;
}

.phone-icon {
  width: 24px;
  height: 24px;
}

@keyframes pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
  }
}
</style>

