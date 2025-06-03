<script setup lang="ts">
import { ref } from 'vue';
import Login from './components/Login.vue'
import Register from './components/Register.vue';
import Home from './components/Home.vue';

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
        <p>Sidebar content</p>
      </div>

      <!-- Nội dung chính + navbar (80%) -->
      <div class="col-md-10">
        <!-- Navbar -->
        <nav class="navbar navbar-expand-lg bg-dark px-4 shadow border-bottom border-primary">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0 d-flex flex-row gap-4">
            <li class="nav-item">
              <a class="nav-link text-white fw-bold" href="#">Home</a>
            </li>
            <li class="nav-item">
              <a class="nav-link text-white fw-bold" href="#">Setting</a>
            </li>

            <!-- Account -->
            <li class="nav-item dropdown" v-if="isLoggedIn">
              <a
                class="nav-link dropdown-toggle text-white fw-bold"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Account
              </a>
              <ul class="dropdown-menu">
                <li><a class="dropdown-item" href="#">Profile</a></li>
                <li><a class="dropdown-item" href="#" @click.prevent="logout">Logout</a></li>
              </ul>
            </li>

            <li class="nav-item dropdown" v-else>
              <a
                class="nav-link dropdown-toggle text-white fw-bold"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Account
              </a>
              <ul class="dropdown-menu">
                <li><a class="dropdown-item" href="#" @click.prevent="login">Login</a></li>
                <li><a class="dropdown-item" href="#">Register</a></li>
                <li><a class="dropdown-item" href="#">Forgot Password</a></li>
              </ul>
            </li>
          </ul>

          <div class="logo">
            <img src="#" alt="Logo" class="img-fluid" style="height: 40px; filter: drop-shadow(2px 2px 0 black);" />
          </div>
        </nav>

        <!-- Main Content -->
        <main class="p-3">
          <!-- <Login /> -->
          <Home />
          <!-- <Register /> -->
        </main>

        <footer class="text-center py-2 bg-light">
          <p>© 2025 My 2D Game. All rights reserved.</p>
        </footer>
      </div>
    </div>
  </div>
</template>

<style>
.sidebar {
  width: 100%;
  height: 100%;
}
</style>
