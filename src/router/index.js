import { createRouter, createWebHistory } from 'vue-router'
import Home from '../components/Home.vue'
import Travel from '../components/Travel.vue'
import Store from '../components/Store.vue'
import Login from '../components/Login.vue'
import Register from '../components/Register.vue'


const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/travel', name: 'travel', component: Travel },
  { path: '/store', name: 'store', component: Store },
  { path: '/login', name: 'login', component: Login },
  { path: '/register', name: 'register', component: Register },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
