<template>
      <router-view />
  </template>
  
  <script>
  import Home from './views/home.vue';
  import CreateWallet from './views/createWallet.vue'
  import Router from './router'
  
  export default {
    name: 'App',
    components: {
      Home,
      CreateWallet, 
    }
  }
  </script>