<template>
  <div class="login-container">
    <form class="login-form" @submit.prevent="handleLogin">
      <h2>🎮 Game Login</h2>

      <div class="form-group">
        <label for="username">👤 Tên đăng nhập</label>
        <input v-model="username" type="text" id="username" placeholder="Nhập tên" required />
      </div>

      <div class="form-group">
        <label for="password">🔒 Mật khẩu</label>
        <input v-model="password" type="password" id="password" placeholder="Mật khẩu" required />
      </div>

      <button type="submit">🚪 Vào Game</button>

      <div class="extra-links">
        <a href="/forgot-password">❓ Quên mật khẩu</a>
        <a href="/register">🆕 Tạo tài khoản</a>
      </div>
      <div class="social-login">
  <button type="button" class="fb-btn" @click="loginWithFacebook">
    🔵 Đăng nhập bằng Facebook
  </button>
  <button type="button" class="google-btn" @click="loginWithGoogle">
    🔴 Đăng nhập bằng Google
  </button>
</div>

    </form>
  </div>
</template>

<script>
import { ref } from 'vue'

export default {
  setup () {
    const username = ref('')
    const password = ref('')

    const handleLogin = () => {
      console.log('Đăng nhập với:', username.value, password.value)
      // TODO: Gọi API xác thực
    }

    const loginWithFacebook = () => {
      console.log('Đăng nhập bằng Facebook')
      // TODO: Gọi OAuth2 hoặc Firebase
    }

    const loginWithGoogle = () => {
      console.log('Đăng nhập bằng Google')
      // TODO: Gọi OAuth2 hoặc Firebase
    }

    return {
      username,
      password,
      handleLogin,
      loginWithFacebook,
      loginWithGoogle
    }
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');

.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: repeating-linear-gradient(45deg, #1a1a1a, #1a1a1a 10px, #2c2c2c 10px, #2c2c2c 20px);
  font-family: 'Press Start 2P', cursive;
}

.login-form {
  background: #222;
  border: 4px solid #f39c12;
  box-shadow: 0 0 0 4px #fff, 0 0 15px #f39c12;
  padding: 2rem;
  width: 360px;
  border-radius: 0;
  color: #fff;
  text-align: center;
}

.login-form h2 {
  font-size: 1rem;
  color: #f1c40f;
  margin-bottom: 1.5rem;
}

.form-group {
  margin-bottom: 1rem;
  text-align: left;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.75rem;
  color: #ecf0f1;
}

.form-group input {
  width: 100%;
  padding: 0.6rem;
  background: #000;
  border: 2px solid #f39c12;
  color: #f1c40f;
  font-size: 0.75rem;
  font-family: inherit;
  outline: none;
}

button {
  width: 100%;
  margin-top: 1rem;
  background: #27ae60;
  color: #fff;
  border: 2px solid #2ecc71;
  padding: 0.75rem;
  cursor: pointer;
  font-family: inherit;
  font-size: 0.8rem;
  transition: background 0.2s ease;
}

button:hover {
  background: #2ecc71;
}

.extra-links {
  display: flex;
  justify-content: space-between;
  margin-top: 1rem;
  font-size: 0.6rem;
}

.extra-links a {
  color: #1abc9c;
  text-decoration: none;
}

.extra-links a:hover {
  text-decoration: underline;
}
.social-login {
  margin-top: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.fb-btn,
.google-btn {
  font-family: inherit;
  font-size: 0.7rem;
  padding: 0.6rem;
  border: 2px solid;
  color: #fff;
  cursor: pointer;
  transition: background 0.3s ease;
}

.fb-btn {
  background-color: #3b5998;
  border-color: #3b5998;
}

.fb-btn:hover {
  background-color: #2d4373;
}

.google-btn {
  background-color: #db4437;
  border-color: #db4437;
}

.google-btn:hover {
  background-color: #b23121;
}

</style>
