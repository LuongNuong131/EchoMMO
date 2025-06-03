<template>
  <div class="home-background">
    <img src="/img/home.png" alt="Home Character" class="character-img" />
  </div>
</template>

<script setup>
// Không cần JS cho phần này
</script>

<style scoped>
.home-background {
  width: 100%;
  height: calc(100vh - 56px); /* trừ navbar */
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(270deg, #ff6ec4, #7873f5, #4ade80, #facc15);
  background-size: 800% 800%;
  animation: backgroundAnimation 20s ease infinite;
}

.character-img {
  width: 100%;       /* phủ hết chiều ngang */
  height: 100%;      /* đầy container */
  object-fit: cover; /* giữ tỉ lệ, phủ kín */
}

@keyframes backgroundAnimation {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}
</style>
