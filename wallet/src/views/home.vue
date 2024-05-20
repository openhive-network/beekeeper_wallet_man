<template>
      <Header></Header>
      <HomeMain>
      </HomeMain>
  </template>
  
  <script>
  import Header from '../components/header.vue'
  import HomeMain from '../components/homeMain.vue' 

  export default {
    name: 'Home',
    components: {
      Header,
      HomeMain
    }
  }
  </script>
  <style>
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap');
  * {
    font-family: "Montserrat", sans-serif;
    box-sizing: border-box;
    margin: 0;
  }
</style>