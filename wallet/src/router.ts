import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/home.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: Home,
    },
    {
      path: '/createWallet',
      component: () => import('@/views/createWallet.vue'),
    },
    {
      path: '/wallets',
      component: () => import('@/views/wallets.vue'),
    },
  ],
})