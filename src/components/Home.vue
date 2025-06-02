<template>
  <div class="home-background">
    <div class="content-left">
      <h1>Welcome to the Home Page</h1>
      <p>Enjoy the smooth moving background!</p>
    </div>
    <div class="character-right">
      <!-- Chỗ này bạn sẽ chèn nhân vật 3D, ví dụ canvas hoặc hình ảnh -->
      <!-- Ví dụ dùng hình tĩnh tạm -->
      <img src="#" alt="Game Character" />
    </div>
  </div>
</template>

<script setup>
// Không cần code JS ở ví dụ đơn giản này
</script>

<style scoped>
.home-background {
  height: 100vh;
  display: flex;
  color: white;
  font-family: Arial, sans-serif;

  /* Nền gradient chuyển động */
  background: linear-gradient(270deg, #ff6ec4, #7873f5, #4ade80, #facc15);
  background-size: 800% 800%;
  animation: backgroundAnimation 20s ease infinite;
}

/* Animation nền */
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

/* Layout 2 cột */
.content-left, .character-right {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 2rem;
}

.content-left {
  /* căn chỉnh nội dung bên trái */
  max-width: 600px;
}

.character-right {
  /* căn chỉnh hình bên phải */
  justify-content: center;
  align-items: center;
}

/* Hình nhân vật 3D tạm */
.character-right img {
  max-width: 100%;
  max-height: 80vh;
  object-fit: contain;
  border-radius: 12px;
  box-shadow: 0 0 20px rgba(255,255,255,0.3);
}
</style>
