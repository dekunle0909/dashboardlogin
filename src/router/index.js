import { createRouter, createWebHistory } from 'vue-router'
import login from '@/components/login.vue'
import register from '@/components/register.vue'
import dashboard from '@/components/dashboard.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/login'
    },
    {
      path: '/login',
      name: 'login',
      component: login
    },
    {
      path: '/register',
      name: 'register',
      component: register
    },
    {
        path: '/dashboard',
        name: 'dashboard',
        component: dashboard
    }
  ]
})

export default router