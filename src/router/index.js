import { createRouter, createWebHistory } from 'vue-router'

import Layout from '../components/Layout.vue'
import Login from '../components/Login.vue'
import Home from '../components/Home.vue'
import Travel from '../components/Travel.vue'
import Store from '../components/Store.vue'
import Register from '../components/Register.vue'

const isAuthenticated = () => !!localStorage.getItem('token')

const routes = [
  {
    path: '/login',
    component: Login,
  },
  { path: '/register', 
    component: Register },
  {
    path: '/',
    component: Layout,
    children: [
      { path: '', component: Home },
      { path: 'travel', component: Travel },
      { path: 'store', component: Store },
    ],
    // Bảo vệ route chính, nếu chưa login thì chuyển sang /login
    beforeEnter: (to, from, next) => {
      if (!isAuthenticated()) next('/login')
      else next()
    },
  },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
