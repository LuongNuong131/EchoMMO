<script setup lang="ts">
import Login from './components/Login.vue'
import Register from './components/Register.vue';
import Home from './components/Home.vue';
</script>

<template>
  <div class="game-wrapper">

    <header class="game-header">
      <div class="logo">
        <img src="#" alt="Game Logo" />
        <h1>My 2D Game</h1>
      </div>
      <nav class="game-nav">
        <ul>
          <li><a href="#">Home</a></li>
          <li><a href="#">Play</a></li>
          <li><a href="#">Leaderboard</a></li>
          <li><a href="#">Settings</a></li>
          <li><a href="/duan/src/components/Login.vue">Login</a></li>
        </ul>
      </nav>
    </header>

    <main class="game-main">
      <!-- <Login/> -->
      <Home/>
      <!-- <Register /> -->
    </main>

    <footer class="game-footer">
      <p>© 2025 My 2D Game. All rights reserved.</p>
    </footer>

  </div>
</template>

<style scoped>
.game-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: #222; /* màu nền tối cho game */
  color: white;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

/* Header */
.game-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: #111;
  border-bottom: 2px solid #4caf50; /* viền xanh lá */
}

.logo {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.logo img {
  height: 50px;
  width: auto;
}

.game-nav ul {
  list-style: none;
  display: flex;
  gap: 1.5rem;
  margin: 0;
  padding: 0;
}

.game-nav a {
  color: #4caf50;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s ease;
}

.game-nav a:hover {
  color: #81c784;
}

/* Main content - chiếm hết phần giữa */
.game-main {
  flex: 1;
  padding: 2rem;
  background: #333;
}

/* Footer */
.game-footer {
  background: #111;
  text-align: center;
  padding: 1rem;
  border-top: 2px solid #4caf50;
  font-size: 0.9rem;
  color: #aaa;
}
</style>
