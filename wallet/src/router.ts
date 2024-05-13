import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/home.vue'

const CreateWallet = () => import('@/views/createWallet.vue');
const Wallets = () => import('@/views/wallets.vue');
const WalletDetails = () => import('@/views/walletDetails.vue');

export default createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: Home,
    },
    {
      path: '/createWallet',
      component: CreateWallet,
    },
    {
      path: '/wallets',
      component: Wallets,
    },
    {
      path: '/wallet/:walletName',
      name: 'WalletDetails',
      component: WalletDetails, 
    }
  ]
})