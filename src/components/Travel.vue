<template>
  <div class="home-wrapper">
    <!-- TOP HUD (nổi) -->
    <div class="top-bar d-flex justify-content-between align-items-center px-3">
      <!-- Left: Avatar + Level + Gold -->
      <div class="d-flex align-items-center gap-3">
        <img src="#" alt="Avatar" class="avatar-img" />
        <div class="info">
          <div class="level">Lv. 12</div>
          <div class="gold-bar">💰 <span>950</span></div>
        </div>
      </div>

      <!-- Right: Settings + Menu -->
      <div class="d-flex align-items-center gap-3">
        <button class="btn btn-sm btn-outline-light">⚙️</button>
        <button class="btn btn-sm btn-outline-light">⋮</button>
      </div>
    </div>

    <!-- Main Content -->
    <div class="home-background">
      <img src="/img/home.png" alt="Home Character" class="character-img" />
    </div>
  </div>
</template>


<script>
export default {
  name: "travel"
}
</script>

<style scoped>
.home-wrapper {
  height: 100vh;
  position: relative;
}

/* Top bar (15% chiều cao, cố định, nổi riêng) */
.top-bar {
  height: 10%;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 10;
  background-color: rgba(0, 0, 0, 0.5);
  color: white;
}

/* Avatar */
.avatar-img {
  height: 48px;
  width: 48px;
  border-radius: 50%;
  border: 2px solid gold;
}

/* Info */
.info .level {
  font-weight: bold;
  font-size: 14px;
}
.gold-bar {
  font-size: 13px;
  color: gold;
}

/* Background + character (phía dưới top-bar) */
.home-background {
  height: calc(100% - 10%); /* Phần còn lại sau top-bar */
  width: 100%;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(270deg, #ff6ec4, #7873f5, #4ade80, #facc15);
  background-size: 800% 800%;
  animation: backgroundAnimation 20s ease infinite;
}


.character-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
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

