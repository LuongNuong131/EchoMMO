<script setup lang="ts">
import { ref } from 'vue';
import './assets/header_footer.css';

const isLoggedIn = ref(false);

function logout() {
  isLoggedIn.value = false;
}

function login() {
  isLoggedIn.value = true;
}
</script>

<template>
  <div class="container-fluid p-0 bg-dark text-light min-vh-100">
    <div class="row g-0">
      <!-- Sidebar -->
      <aside
        class="col-md-2 bg-black border-end border-secondary p-3 shadow-sm d-flex flex-column align-items-center vh-100">
        <div class="mb-4">
          <img src="#" alt="Logo" class="img-fluid rounded shadow-sm bg-white" style="height: 80px; width: 100px;" />
        </div>

        <h5 class="fw-bold text-light mb-3">Main</h5>
        <ul class="nav flex-column w-100">
          <!-- Dùng router-link thay cho href -->
          <li class="nav-item">
            <router-link to="/" class="nav-link text-light fw-semibold">🏠 Home</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/travel" class="nav-link text-light fw-semibold">🗺️ Travel</router-link>
          </li>
          <li class="nav-item">
            <router-link to="/store" class="nav-link text-light fw-semibold">🏪 Store</router-link>
          </li>
          <li class="nav-item">
            <a href="#" class="nav-link text-light fw-semibold">⚡ Energy</a>
          </li>
          <li class="nav-item">
            <a href="#" class="nav-link text-light fw-semibold">⚔️ Battle</a>
          </li>
        </ul>

        <hr class="w-100 border-secondary my-3" />

        <!-- Others -->
        <h6 class="fw-bold text-secondary">Others</h6>
        <ul class="nav flex-column w-100">
          <!-- Nếu CHƯA đăng nhập -->
          <template v-if="!isLoggedIn">
            <li class="nav-item">
              <router-link to="/login" class="nav-link text-light">🔑 Login</router-link>
            </li>
            <li class="nav-item">
              <router-link to="/register" class="nav-link text-light">📝 Register</router-link>
            </li>
          </template>

          <!-- Nếu ĐÃ đăng nhập -->
          <template v-else>
            <li class="nav-item">
              <a href="#" class="nav-link text-danger" @click="logout">🚪 Logout</a>
            </li>
          </template>
        </ul>

      </aside>

      <!-- Main Content -->
      <div class="col-md-10 d-flex flex-column min-vh-100 bg-dark">
        <!-- Navbar -->
        <nav class="navbar navbar-expand-lg bg-secondary text-white shadow px-3">
          <div class="container-fluid">
            <a class="navbar-brand fw-bold text-white" href="#">EchoMMO</a>
            <button class="navbar-toggler bg-light" type="button" data-bs-toggle="collapse"
              data-bs-target="#navbarContent">
              <span class="navbar-toggler-icon"></span>
            </button>

            <div class="collapse navbar-collapse" id="navbarContent">
              <ul class="navbar-nav me-auto mb-2 mb-lg-0 d-flex gap-3">
                <li class="nav-item"><router-link to="/travel" class="nav-link text-white fw-bold">Travel</router-link>
                </li>
                <li class="nav-item"><router-link to="/store" class="nav-link text-white fw-bold">Store</router-link>
                </li>
                <li class="nav-item"><a class="nav-link text-white fw-bold" href="#">Support</a></li>
                <li class="nav-item"><a class="nav-link text-white fw-bold" href="#">Community</a></li>
              </ul>

              <div class="d-flex align-items-center gap-2">
                <input class="form-control form-control-sm bg-dark text-light border-light" type="search"
                  placeholder="Search" style="max-width: 200px;" />
                <button class="btn btn-outline-light btn-sm">👥</button>
                <button class="btn btn-outline-light btn-sm">💬</button>
                <button class="btn btn-outline-light btn-sm">🔔</button>
                <img src="/img/avatasimplemmo.jpg" class="rounded-circle border" style="height: 36px;" alt="Avatar" />
              </div>
            </div>
          </div>
        </nav>

        <!-- Nội dung chính -->
        <main class="p-3 flex-grow-1 text-light">
          <!-- 👇 Đây là nơi các trang (Home, Travel, Store...) sẽ hiển thị -->
          <router-view />
        </main>

        <!-- Footer -->
        <footer class="text-center py-3 bg-black border-top border-secondary">
          <small class="text-muted">© 2025 My 2D Game. All rights reserved.</small>
        </footer>
      </div>
    </div>
  </div>
</template>

<style scoped>
.nav-link:hover {
  background-color: #1a1a1a;
  border-radius: 6px;
}
</style>
