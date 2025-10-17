<template>
  <div class="auth-page">
    <div class="ring">
      <i style="--clr:#00ff0a;"></i>
      <i style="--clr:#ff0057;"></i>
      <i style="--clr:#fffd44;"></i>

      <div class="register">
        <h2>Đăng Ký</h2>

        <div class="inputBx">
          <input v-model="user.username" type="text" placeholder="Tên đăng nhập" />
        </div>

        <div class="inputBx">
          <input v-model="user.email" type="email" placeholder="Email" />
        </div>

        <div class="inputBx">
          <input v-model="user.password" type="password" placeholder="Mật khẩu" />
        </div>

        <div class="inputBx">
          <input v-model="user.confirm" type="password" placeholder="Xác nhận mật khẩu" />
        </div>

        <div class="inputBx">
          <button class="btn-submit" @click="dangKy">Đăng Ký</button>
        </div>

        <div class="links">
          <router-link to="/login">Đã có tài khoản? Đăng nhập</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()

const user = ref({
  username: '',
  email: '',
  password: '',
  confirm: ''
})

function dangKy() {
  if (!user.value.username || !user.value.email || !user.value.password || !user.value.confirm) {
    alert('Vui lòng điền đầy đủ thông tin!')
    return
  }
  if (user.value.password !== user.value.confirm) {
    alert('Mật khẩu xác nhận không khớp!')
    return
  }

  const users = JSON.parse(localStorage.getItem('users')) || []
  if (users.some(u => u.username === user.value.username)) {
    alert('Tên đăng nhập đã tồn tại!')
    return
  }
  if (users.some(u => u.email === user.value.email)) {
    alert('Email đã được sử dụng!')
    return
  }

  users.push({
    username: user.value.username,
    email: user.value.email,
    password: user.value.password
  })

  localStorage.setItem('users', JSON.stringify(users))

  // nếu trước đây bạn có key 'user' gây nhầm lẫn, xóa luôn
  localStorage.removeItem('user') 

  alert('Đăng ký thành công! Hãy đăng nhập.')
  router.push('/login')
}
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Quicksand:wght@300&display=swap");

.auth-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  width: 100%;
  background: #111;
  overflow: hidden;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "Quicksand", sans-serif;
}

.ring {
  position: relative;
  width: 500px;
  height: 500px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.ring i {
  position: absolute;
  inset: 0;
  border: 2px solid #fff;
  transition: 0.5s;
}
.ring i:nth-child(1) {
  border-radius: 38% 62% 63% 37% / 41% 44% 56% 59%;
  animation: animate 6s linear infinite;
}
.ring i:nth-child(2) {
  border-radius: 41% 44% 56% 59%/38% 62% 63% 37%;
  animation: animate 4s linear infinite;
}
.ring i:nth-child(3) {
  border-radius: 41% 44% 56% 59%/38% 62% 63% 37%;
  animation: animate2 10s linear infinite;
}
.ring:hover i {
  border: 6px solid var(--clr);
  filter: drop-shadow(0 0 20px var(--clr));
}
@keyframes animate {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes animate2 {
  0% {
    transform: rotate(360deg);
  }
  100% {
    transform: rotate(0deg);
  }
}

.register {
  position: absolute;
  width: 320px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 15px;
}

.register h2 {
  font-size: 2em;
  color: #fff;
}

.register .inputBx {
  position: relative;
  width: 100%;
}

.register .inputBx input {
  position: relative;
  width: 100%;
  padding: 10px 20px;
  background: transparent;
  border: 2px solid #fff;
  border-radius: 40px;
  font-size: 1.1em;
  color: #fff;
  outline: none;
  transition: 0.3s;
}

.register .inputBx input[type="submit"] {
  background: linear-gradient(45deg, #ff357a, #fff172);
  border: none;
  color: #111;
  font-weight: bold;
  cursor: pointer;
}

.register .inputBx input::placeholder {
  color: rgba(255, 255, 255, 0.7);
}

.links {
  width: 100%;
  text-align: center;
}

.links a {
  color: #fff;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s;
}

.links a:hover {
  color: #ff357a;
}
</style>
