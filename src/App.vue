<script setup lang="ts">
import { ref } from 'vue';
import Login from './components/Login.vue'
import Register from './components/Register.vue';
import Home from './components/Home.vue';
import './assets/header_footer.css';
import Travel from './components/Travel.vue';

const isLoggedIn = ref(false);

function logout() {
  isLoggedIn.value = false;
}

function login() {
  isLoggedIn.value = true;
}
</script>

<template>
  <div class="container-fluid p-0">
    <div class="row g-0">
      <!-- Sidebar (20%) -->
      <div class="col-md-2 bg-light p-3 d-flex flex-column align-items-center">
        <div class="sidebar-logo mb-4">
          <img src="#" alt="Sidebar Logo" class="img-fluid" style="height: 80px; width: 100px;" />
        </div>

        <!-- Main Menu -->
        <div class="w-100">
          <h5 class="text-center fw-bold">Main</h5>
          <ul class="nav flex-column text-start">
            <li class="nav-item"><a href="#" class="nav-link text-dark">🏠 Home</a></li>
            <li class="nav-item"><a href="#" class="nav-link text-dark">🗺️ Map</a></li>
            <li class="nav-item"><a href="#" class="nav-link text-dark">⚡ Ennertry</a></li>
            <li class="nav-item"><a href="#" class="nav-link text-dark">⚔️ Battle</a></li>
            <li class="nav-item"><a href="#" class="nav-link text-dark">📝 Quest</a></li>
          </ul>
        </div>

        <!-- Optional: Other Section -->
        <div class="w-100 mt-4">
          <h6 class="text-center fw-bold">Others</h6>
          <ul class="nav flex-column text-start">
            <li class="nav-item"><a href="#" class="nav-link text-dark">Settings</a></li>
            <li class="nav-item"><a href="#" class="nav-link text-dark" @click="logout">Logout</a></li>
          </ul>
        </div>
      </div>

      <!-- Nội dung chính + navbar (80%) -->
      <div class="col-md-10">
        <!-- Navbar -->
        <nav class="navbar navbar-expand-lg bg-dark shadow border-bottom border-primary px-3">
          <div class="container-fluid">
            <!-- Logo -->
            <a class="navbar-brand text-white fw-bold" href="#">EchoMMO</a>

            <!-- Nút toggle cho mobile -->
            <button class="navbar-toggler bg-light" type="button" data-bs-toggle="collapse"
              data-bs-target="#navbarContent">
              <span class="navbar-toggler-icon"></span>
            </button>

            <!-- Nội dung navbar -->
            <div class="collapse navbar-collapse" id="navbarContent">
              <!-- Menu trái -->
              <ul class="navbar-nav me-auto mb-2 mb-lg-0 d-flex gap-3">
                <li class="nav-item"><a class="nav-link text-white fw-bold" href="#">Travel</a></li>
                <li class="nav-item"><a class="nav-link text-white fw-bold" href="#">Store</a></li>
                <li class="nav-item"><a class="nav-link text-white fw-bold" href="#">Support</a></li>
                <li class="nav-item"><a class="nav-link text-white fw-bold" href="#">Community</a></li>
              </ul>

              <!-- Thanh tìm kiếm và biểu tượng bên phải -->
              <div class="d-flex align-items-center gap-2">
                <input class="form-control form-control-sm me-2" type="search" placeholder="Search"
                  style="max-width: 200px;" />
                <button class="btn btn-sm btn-outline-light">👥</button>
                <button class="btn btn-sm btn-outline-light">💬</button>
                <button class="btn btn-sm btn-outline-light">🔔</button>
                <img src="/img/avatasimplemmo.jpg" class="rounded-circle" style="height: 32px;" alt="Avatar" />
              </div>
            </div>
          </div>
        </nav>


        <!-- Main Content -->
        <main class="p-3">
          <Travel/>
          <!-- <Login /> -->
          <!-- <Home /> -->
          <!-- <Register /> -->
        </main>

        <footer class="text-center py-2 bg-light">
          <p>© 2025 My 2D Game. All rights reserved.</p>
        </footer>
      </div>
    </div>
  </div>
</template>

<style></style>
