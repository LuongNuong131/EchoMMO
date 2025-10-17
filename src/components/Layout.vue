<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const showAccountMenu = ref(false)

onMounted(() => {
  const token = localStorage.getItem('token')
  if (!token) router.push('/login')
})

// Đăng xuất
function logout() {
  localStorage.removeItem('token')
  router.push('/login')
}

// Chuyển hướng nhanh
function goToProfile() {
  router.push('/profile')
  showAccountMenu.value = false
}

function goToHistory() {
  router.push('/transactions')
  showAccountMenu.value = false
}
</script>

<template>
  <div class="home-container">
    <!-- Header -->
    <header class="header">
      <div class="logo">
        <span class="highlight">Echo</span>MMO
      </div>

      <!-- Account + Notification + Messages -->
      <div class="nav-actions">
        <!-- Tin nhắn -->
        <div class="icon-btn">
          💬
        </div>

        <!-- Thông báo -->
        <div class="icon-btn">
          🔔
        </div>

        <!-- Tài khoản -->
        <div class="icon-btn account-btn" @click="showAccountMenu = !showAccountMenu">
          👤
          <div v-if="showAccountMenu" class="account-menu">
            <button @click="goToProfile">👤 Thông tin cá nhân</button>
            <button @click="goToHistory">💳 Lịch sử giao dịch</button>
            <button @click="logout">🚪 Logout</button>
          </div>
        </div>
      </div>
    </header>

    <!-- Layout -->
    <div class="layout">
      <!-- Sidebar -->
      <aside class="sidebar">
        <h3>Main Menu</h3>
        <ul>
          <li><router-link to="/">🏠 Home</router-link></li>
          <li><router-link to="/travel">🗺️ Travel</router-link></li>
          <li><router-link to="/store">🏪 Store</router-link></li>
        </ul>
      </aside>

      <!-- Content -->
      <main class="main-content">
        <router-view />
      </main>
    </div>

    <!-- Footer -->
    <footer class="footer">
      © 2025 EchoMMO. All rights reserved.
    </footer>
  </div>
</template>

<style scoped>
/* 🌌 Tổng thể */
.home-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: radial-gradient(circle at top left, #0f0f0f, #000);
  color: #fff;
  font-family: 'Poppins', sans-serif;
  overflow: hidden;
}

/* 🌈 Header */
.header {
  background: rgba(20, 20, 20, 0.8);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid #333;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
  position: sticky;
  top: 0;
  z-index: 10;
  box-shadow: 0 0 10px rgba(0, 255, 150, 0.1);
}

.logo {
  font-weight: 800;
  font-size: 1.6rem;
  text-transform: uppercase;
  letter-spacing: 2px;
}
.highlight {
  color: #10b981;
  text-shadow: 0 0 8px #10b981;
}

/* ⚙️ Nhóm bên phải header */
.nav-right {
  display: flex;
  align-items: center;
  gap: 1rem;
}

/* 🟢 Các nút icon tròn */
.icon-group {
  display: flex;
  gap: 0.8rem;
}

.icon-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: rgba(30, 30, 30, 0.9);
  border: 1px solid #222;
  color: #ccc;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}
.icon-btn:hover {
  color: #10b981;
  border-color: #10b981;
  box-shadow: 0 0 10px #10b981, inset 0 0 10px #10b981;
  transform: scale(1.1);
}

/* 🔘 Nút Logout */
.logout-btn {
  background: linear-gradient(90deg, #ff4d4d, #ff8a8a);
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 50%;
  font-weight: 600;
  transition: all 0.3s;
  cursor: pointer;
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.logout-btn:hover {
  box-shadow: 0 0 10px #ff4d4d, 0 0 20px #ff4d4d;
  transform: scale(1.1);
}

/* 🧭 Layout */
.layout {
  display: flex;
  flex-grow: 1;
  background: linear-gradient(145deg, #0a0a0a, #141414);
}

/* 📂 Sidebar */
.sidebar {
  width: 230px;
  background: rgba(15, 15, 15, 0.95);
  border-right: 1px solid #222;
  padding: 1.5rem;
  transition: all 0.3s ease;
  box-shadow: inset -4px 0 8px rgba(0, 255, 150, 0.1);
}
.sidebar h3 {
  font-size: 1rem;
  color: #10b981;
  text-transform: uppercase;
  margin-bottom: 1rem;
  letter-spacing: 1px;
}
.sidebar ul {
  list-style: none;
  padding: 0;
  margin: 0;
}
.sidebar li {
  margin-bottom: 0.75rem;
}
.sidebar a {
  color: #ccc;
  text-decoration: none;
  padding: 8px 12px;
  border-radius: 6px;
  display: block;
  transition: 0.3s;
}
.sidebar a:hover {
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
  text-shadow: 0 0 6px #10b981;
}

/* 🪄 Nội dung chính */
.main-content {
  flex: 1;
  padding: 2rem;
  animation: fadeIn 0.6s ease;
}

/* 🦶 Footer */
.footer {
  background: rgba(20, 20, 20, 0.9);
  border-top: 1px solid #333;
  padding: 1rem;
  text-align: center;
  color: #aaa;
  font-size: 0.9rem;
}

/* ✨ Hiệu ứng xuất hiện */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.nav-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
  position: relative;
}

.icon-btn {
  width: 38px;
  height: 38px;
  background: rgba(40, 40, 40, 0.9);
  border: 1px solid #333;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
  font-size: 1.1rem;
}
.icon-btn:hover {
  background: rgba(16, 185, 129, 0.2);
  box-shadow: 0 0 8px #10b981;
}

/* 📂 Menu tài khoản */
.account-menu {
  position: absolute;
  top: 50px;
  right: 0;
  background: rgba(20, 20, 20, 0.95);
  border: 1px solid #333;
  border-radius: 10px;
  box-shadow: 0 0 15px rgba(0, 255, 150, 0.1);
  display: flex;
  flex-direction: column;
  min-width: 180px;
  z-index: 20;
  overflow: hidden;
}

.account-menu button {
  background: none;
  border: none;
  color: #ccc;
  padding: 10px 14px;
  text-align: left;
  font-size: 0.95rem;
  cursor: pointer;
  transition: 0.3s;
}
.account-menu button:hover {
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
  text-shadow: 0 0 6px #10b981;
}
</style>
